import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import Photo from '@/components/motion/Photo';
import Reveal from '@/components/motion/Reveal';
import WordReveal from '@/components/motion/WordReveal';
import { MANIFESTO } from '@/lib/site';
import { cn } from '@/lib/utils';

/**
 * A photograph that uncovers itself as it rises into the viewport.
 *
 * The `clipPath` inset is the pattern from Motion's scroll image reveal: the
 * curtain opens from the centre out, and the image is scaled slightly past
 * one so the frame never shows through at the edge of the travel.
 */
function CurtainPhoto({ name, alt, className, sizes, ratio, parallax = 0 }) {
    const ref = useRef(null);
    const reduced = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start 0.9', 'center 0.6'],
    });

    const clipPath = useTransform(
        scrollYProgress,
        [0, 1],
        ['inset(12% 22% 12% 22% round 1rem)', 'inset(0% 0% 0% 0% round 1rem)'],
    );

    return (
        <motion.div
            ref={ref}
            style={reduced ? undefined : { clipPath }}
            /* The rounding is on the element, not only in the clip path's
               `round`, so a finished or skipped reveal is still rounded. */
            className={cn('overflow-hidden rounded-2xl', className)}
        >
            <Photo name={name} alt={alt} sizes={sizes} ratio={ratio} parallax={parallax} />
        </motion.div>
    );
}

export default function Manifesto() {
    return (
        <section id="tribe" className="relative bg-paper py-24 sm:py-32 lg:py-40">
            <div className="mx-auto max-w-[100rem] px-6 sm:px-10 lg:px-14">
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-3">
                        <Reveal>
                            <p className="label">(01) — The tribe</p>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-soft">
                                We started with six friends and a rented van in the Picos de
                                Europa. The group has grown; the size of the group has not.
                            </p>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-9">
                        {MANIFESTO.map((line, i) => (
                            <WordReveal
                                key={line}
                                text={line}
                                className={
                                    i === 0
                                        ? 'font-display text-[clamp(2rem,5.5vw,4.75rem)] text-ink'
                                        : 'mt-8 max-w-3xl text-lg leading-relaxed text-ink-soft sm:text-xl'
                                }
                            />
                        ))}
                    </div>
                </div>

                {/* Three plates at three different heights and three different
                    parallax rates, so the row reads as a composition rather
                    than a filmstrip. */}
                <div className="mt-20 grid grid-cols-2 gap-4 sm:gap-6 lg:mt-28 lg:grid-cols-12">
                    <CurtainPhoto
                        name="people-02"
                        alt="A traveller standing alone in a wide field of grass"
                        sizes="(min-width: 1024px) 33vw, 50vw"
                        ratio="4 / 5"
                        parallax={6}
                        className="lg:col-span-4"
                    />
                    <CurtainPhoto
                        name="mountain-03"
                        alt="A road winding through fog into green highlands"
                        sizes="(min-width: 1024px) 42vw, 50vw"
                        ratio="4 / 5"
                        parallax={10}
                        className="lg:col-span-5 lg:mt-20"
                    />
                    {/* The third column is the narrowest, so its photograph
                        finishes well short of the other two. The caption is
                        what makes that a composition rather than a hole. */}
                    <div className="col-span-2 flex flex-col gap-5 lg:col-span-3 lg:mt-8">
                        <CurtainPhoto
                            name="lake-02"
                            alt="Palm trees mirrored in still water"
                            sizes="(min-width: 1024px) 25vw, 100vw"
                            ratio="3 / 4"
                            parallax={4}
                        />
                        <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
                            One guide, one local specialist, and a group small
                            enough that the plan can change at breakfast.
                            <span className="mt-3 block label">Twelve people, on average</span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
