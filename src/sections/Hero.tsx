import { motion } from 'motion/react'

import { Seascape } from '../components/Seascape'
import { hero } from '../content'

const ease = [0.22, 1, 0.36, 1] as const
const line = (i: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay: 0.15 + i * 0.12, ease },
})

function Line({ text, i }: { text: string; i: number }) {
  return (
    <motion.span {...line(i)} className="block">
      <span className="text-sheen">{text}</span>
    </motion.span>
  )
}

export function Hero() {
  return (
    <section aria-label="India's Leading Lime Manufacturer & Exporter" className="on-sea relative isolate flex min-h-[720px] flex-col overflow-hidden text-foam md:h-svh md:max-h-[1000px] md:min-h-[780px]">
      <Seascape />

      <div className="relative flex flex-1 flex-col items-center justify-center px-5 pt-[120px] md:pt-[96px]">
        <h1 className="text-center text-[clamp(2.9rem,0.9rem+5.9vw,6rem)] leading-[1.02] font-medium tracking-[-0.018em]">
          {hero.lines.map((text, i) => (
            <Line key={text} text={text} i={i} />
          ))}
        </h1>
      </div>
    </section>
  )
}
