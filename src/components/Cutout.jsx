import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import CountUp from '@/components/motion/CountUp';
import Reveal from '@/components/motion/Reveal';
import { src as srcFor } from '@/lib/media-manifest';
import { STATS } from '@/lib/site';

const WORD = 'WANDER';
const FILL = 'lake-05';

/**
 * The type cutout: one enormous word with a photograph showing through it.
 *
 * Three things this gets right that the effect usually gets wrong:
 *
 * - **The background belongs to the text's own box.** `background-clip: text`
 *   paints the background of the element it is set on, so the element has to
 *   hug the letterforms. On a block-level parent the photograph is scaled to
 *   the full content width and the letters sample a nearly flat patch of it.
 *
 * - **There is a fallback.** Without `background-clip: text` the transparent
 *   fill would leave an invisible headline, so the transparency is applied
 *   only inside `@supports`.
 *
 * - **The parallax is a transform.** Animating `background-position` would
 *   repaint a viewport-wide text element on every scroll frame; moving the
 *   whole word with `y` stays on the compositor and reads the same.
 */
export default function Cutout() {
    const ref = useRef(null);
    const reduced = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });
    const wordY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['14%', '-14%']);

    return (
        <section ref={ref} className="relative overflow-hidden bg-paper py-24 grain sm:py-32">
            <div className="mx-auto max-w-[100rem] px-6 sm:px-10 lg:px-14">
                <Reveal className="mx-auto max-w-2xl text-center">
                    <p className="label">(04) — Why we do it</p>
                    <p className="mt-6 text-lg leading-relaxed text-ink-soft sm:text-xl">
                        Nobody comes home talking about the itinerary. They talk about the
                        evening it rained and the whole group ended up in one kitchen.
                    </p>
                </Reveal>

                <motion.p
                    style={{ y: wordY, willChange: reduced ? undefined : 'transform' }}
                    className="mt-14 flex justify-center"
                    aria-label={WORD}
                >
                    <span
                        aria-hidden="true"
                        className="cutout-word font-display text-[clamp(4rem,20vw,18rem)] leading-[0.8] tracking-[-0.02em]"
                        style={{ backgroundImage: `url(${srcFor(FILL)})` }}
                    >
                        {WORD}
                    </span>
                </motion.p>

                <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-border pt-12 lg:grid-cols-4">
                    {STATS.map((stat, i) => (
                        <Reveal key={stat.label} delay={i * 0.07} className="text-center lg:text-left">
                            <dt className="label">{stat.label}</dt>
                            <dd className="mt-3 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-none text-ink">
                                <CountUp value={stat.value} suffix={stat.suffix} />
                            </dd>
                        </Reveal>
                    ))}
                </dl>
            </div>
        </section>
    );
}
