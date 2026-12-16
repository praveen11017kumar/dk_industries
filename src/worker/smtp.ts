import { connect } from 'cloudflare:sockets'

export type SmtpSettings = {
  host: string
  port: 465 | 587
  username: string
  password: string
  from: string
  to: string
}

export type ContactMessage = {
  name: string
  email: string
  topic: string
  message: string
}

const encoder = new TextEncoder()

function base64(value: string) {
  const bytes = encoder.encode(value)
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary)
}

function wrapBase64(value: string) {
  return value.match(/.{1,76}/g)?.join('\r\n') ?? ''
}

class SmtpClient {
  private socket: ReturnType<typeof connect>
  private reader: ReadableStreamDefaultReader<Uint8Array>
  private writer: WritableStreamDefaultWriter<Uint8Array>
  private decoder = new TextDecoder()
  private buffer = ''

  constructor(socket: ReturnType<typeof connect>) {
    this.socket = socket
    this.reader = socket.readable.getReader()
    this.writer = socket.writable.getWriter()
  }

  async readLine() {
    while (true) {
      const newline = this.buffer.indexOf('\n')
      if (newline >= 0) {
        const line = this.buffer.slice(0, newline).replace(/\r$/, '')
        this.buffer = this.buffer.slice(newline + 1)
        return line
      }

      const { value, done } = await this.reader.read()
      if (done || !value) throw new Error('SMTP connection closed before the response was complete.')
      this.buffer += this.decoder.decode(value, { stream: true })
      if (this.buffer.length > 8192) throw new Error('SMTP response line exceeded the supported length.')
    }
  }

  async expect(accepted: readonly number[]) {
    let responseCode: number | undefined

    while (true) {
      const line = await this.readLine()
      const match = /^(\d{3})([- ])/.exec(line)
      if (!match) throw new Error('SMTP server returned an invalid response.')

      const code = Number(match[1])
      if (responseCode !== undefined && code !== responseCode) {
        throw new Error('SMTP server returned an inconsistent response.')
      }
      responseCode = code
      if (match[2] === ' ') break
    }

    if (responseCode === undefined || !accepted.includes(responseCode)) {
      throw new Error(`SMTP server rejected a command with status ${responseCode ?? 'unknown'}.`)
    }
  }

  async command(command: string, accepted: readonly number[]) {
    await this.writer.write(encoder.encode(`${command}\r\n`))
    await this.expect(accepted)
  }

  async startTls() {
    if (this.buffer.length > 0) throw new Error('Unexpected SMTP data before TLS negotiation.')
    this.reader.releaseLock()
    this.writer.releaseLock()
    this.socket = this.socket.startTls()
    this.reader = this.socket.readable.getReader()
    this.writer = this.socket.writable.getWriter()
    this.decoder = new TextDecoder()
  }

  async writeMessage(message: string) {
    const stuffed = message.replace(/(^|\r\n)\./g, '$1..')
    await this.writer.write(encoder.encode(`${stuffed}\r\n.\r\n`))
    await this.expect([250])
  }

  async close() {
    await this.socket.close()
  }
}

export async function sendContactEmail(settings: SmtpSettings, submission: ContactMessage) {
  const socket = connect(
    { hostname: settings.host, port: settings.port },
    { secureTransport: settings.port === 465 ? 'on' : 'starttls', allowHalfOpen: false },
  )
  const client = new SmtpClient(socket)

  try {
    await socket.opened
    await client.expect([220])
    await client.command('EHLO contact.local', [250])

    if (settings.port === 587) {
      await client.command('STARTTLS', [220])
      await client.startTls()
      await client.command('EHLO contact.local', [250])
    }

    await client.command('AUTH LOGIN', [334])
    await client.command(base64(settings.username), [334])
    await client.command(base64(settings.password), [235])
    await client.command(`MAIL FROM:<${settings.from}>`, [250])
    await client.command(`RCPT TO:<${settings.to}>`, [250, 251])
    await client.command('DATA', [354])

    const text = [
      `Product: ${submission.topic}`,
      `Name: ${submission.name}`,
      `Email: ${submission.email}`,
      '',
      'Message:',
      submission.message,
    ].join('\r\n')
    const subject = wrapBase64(base64(`Product inquiry: ${submission.topic}`))
    const body = wrapBase64(base64(text))
    const email = [
      `From: Kalyani Industries <${settings.from}>`,
      `To: <${settings.to}>`,
      `Reply-To: ${submission.email}`,
      `Subject: =?UTF-8?B?${subject.replace(/\r\n/g, '')}?=`,
      `Date: ${new Date().toUTCString()}`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: base64',
      '',
      body,
    ].join('\r\n')
    await client.writeMessage(email)
  } finally {
    await client.close().catch((error: unknown) => {
      console.warn('Could not close the SMTP connection cleanly.', error)
    })
  }
}
