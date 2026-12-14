import { CalendarDays, MapPin } from 'lucide-react'
import { motion } from 'motion/react'

import { ButtonLink } from '../components/Button'
import { CourseArc } from '../components/CourseArc'
import { InfoChip } from '../components/InfoChip'
import { Seascape } from '../components/Seascape'
import { hero, images } from '../content'

const ease = [0.22, 1, 0.36, 1] as const
const line = (i: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay: 0.15 + i * 0.12, ease },
})

function Line({ i }: { i: number }) {
  const l = hero.lines[i]
  return (
    <motion.span {...line(i)} className="block">
      {l.sans && <span className="text-sheen">{l.sans}</span>}
      {l.sans && 'serif' in l && l.serif && ' '}
      {'serif' in l && l.serif && <span className="text-sheen-serif font-serif font-normal tracking-[-0.025em] italic">{l.serif}</span>}
    </motion.span>
  )
}

export function Hero() {
  return (
    <section aria-label="Spring regatta" className="on-sea relative isolate flex min-h-[720px] flex-col overflow-hidden text-foam md:h-svh md:max-h-[1000px] md:min-h-[780px]">
      <Seascape />
      <h1>test</h1>
      {/* The course: dashed line from the start (left) round to the finish (right). */}
      <CourseArc className="absolute top-[53%] left-[11%] hidden h-[33%] w-[78%] text-foam/45 md:block" />

      <div className="relative flex flex-1 flex-col items-center justify-center px-5 pt-[120px] pb-10 md:pt-[96px] md:pb-[88px]">
        <h1 className="text-center text-[clamp(2.9rem,0.9rem+5.9vw,6rem)] leading-[1.02] font-medium tracking-[-0.018em]">
          <Line i={0} />
          <Line i={1} />
          {/* The yacht crosses between the second and third lines, over the type. */}
          <span aria-hidden className="relative z-10 block h-[0.92em]">
            <motion.span
              className="absolute top-[-0.27em] left-1/2 block w-[min(86vw,4.6em)] -translate-x-[52%]"
              initial={{ opacity: 0, x: '18%' }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.8, delay: 0.35, ease }}
            >
              <img src={images.yacht} alt="" className="block w-full animate-bob drop-shadow-[0_22px_18px_rgb(28_0_6/0.55)]" />
            </motion.span>
          </span>
          <Line i={2} />
          <Line i={3} />
        </h1>

        <motion.div
          className="mt-10 flex flex-col items-center gap-3 md:absolute md:inset-x-[5%] md:top-1/2 md:mt-0 md:flex-row md:justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <InfoChip icon={MapPin}>{hero.location}</InfoChip>
          <InfoChip icon={CalendarDays}>{hero.dates}</InfoChip>
        </motion.div>
      </div>

      <motion.div className="relative flex justify-center pb-10 md:absolute md:inset-x-0 md:bottom-[38px] md:pb-0" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.1, ease }}>
        <ButtonLink to={hero.cta.to} variant="solid" size="md" className="h-[44px] px-6">
          {hero.cta.label}
        </ButtonLink>
      </motion.div>
    </section>
  )
}
