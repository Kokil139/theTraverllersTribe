import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Photo from '@/components/motion/Photo';
import Magnetic from '@/components/motion/Magnetic';
import { DESTINATIONS } from '@/lib/site';

const POSTER = '/media/hero-poster-1600.webp';

/**
 * Full-bleed video, with the poster doing the work until it arrives.
 *
 * Two things this deliberately does not do:
 *
 * - **It never renders `<video>` under reduced motion.** An eight-second
 *   aerial push is exactly the kind of ambient movement that setting exists
 *   to stop, and a paused video is not the same as no video — it still costs
 *   the 2MB download.
 * - **It does not decode off-screen.** An IntersectionObserver pauses it once
 *   the hero has left, so scrolling the rest of the page is not competing
 *   with a video decoder for frames.
 */
function HeroVideo() {
    const ref = useRef(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    /* Autoplay can still be refused (a data-saver setting, an
                       iOS low-power mode); the poster stays, so there is
                       nothing to recover from. */
                    el.play().catch(() => {});
                } else {
                    el.pause();
                }
            },
            { threshold: 0.05 },
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    if (reduced) {
        return (
            <Photo
                /* Not the video's poster frame: with no video to hand over
                   to, this still is the hero, so it uses the strongest frame
                   in the clip rather than the one at t=0 — which is shot from
                   inside the haze and reads as an out-of-focus image. */
                name="hero-still"
                alt="Sunrise seen from above a sea of cloud"
                priority
                sizes="100vw"
                className="absolute inset-0 h-full w-full"
                ratio="auto"
            />
        );
    }

    return (
        <video
            ref={ref}
            className="absolute inset-0 h-full w-full object-cover"
            src="/video/hero.mp4"
            poster={POSTER}
            /* iOS refuses inline autoplay without both of these, and the clip
               carries no audio track for `muted` to throw away. */
            muted
            playsInline
            loop
            autoPlay
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
        />
    );
}

/**
 * The two cards pinned into the bottom-right corner of the frame, borrowed
 * from CoMinVi: the hero doubles as the entrance to the section below it
 * instead of pushing the reader at an undifferentiated "scroll" cue.
 */
function TeaserCard({ destination, delay, ready }) {
    return (
        <motion.a
            href="#destinations"
            className="group relative block w-36 overflow-hidden rounded-xl frost sm:w-44"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
        >
            <Photo
                name={destination.image}
                alt=""
                sizes="176px"
                ratio="4 / 3"
                className="w-full"
                imgClassName="transition-transform duration-700 ease-[var(--ease-drift)] group-hover:scale-[1.08]"
            />
            <span className="flex items-center justify-between gap-2 px-3 py-2 text-xs font-medium text-ink">
                {destination.name}
                <ArrowUpRight className="size-3.5 shrink-0 text-ink-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
        </motion.a>
    );
}

export default function Hero({ ready = true }) {
    const ref = useRef(null);
    const reduced = useReducedMotion();

    /* The hero is pinned and the page slides over it. `end start` rather than
       `end end`, so the travel is measured across the section leaving the
       viewport, which is the only part the reader sees. */
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start start', 'end start'],
    });

    const contentY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '38%']);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, reduced ? 1 : 0]);
    const frameScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.14]);

    /* Entrance timings, shared so the stagger reads as one gesture. */
    const rise = (delay) => ({
        initial: { opacity: 0, y: 26 },
        animate: ready ? { opacity: 1, y: 0 } : undefined,
        transition: { duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] },
    });

    return (
        <section
            ref={ref}
            className="relative h-[100svh] min-h-[36rem] w-full overflow-hidden bg-shell"
        >
            <motion.div style={{ scale: frameScale }} className="absolute inset-0">
                <HeroVideo />
            </motion.div>

            {/* Scrim. Warm rather than neutral, and heaviest at the bottom
                where the type sits — a flat overlay would grey out the sky
                that is the reason for using this footage at all. */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent"
            />
            {/* A second, shallow one at the top. The header and the eyebrow
                are paper-white and the sky behind them is at its brightest
                exactly there, so without this they sit at roughly 1.6:1. */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-ink/45 to-transparent"
            />
            {/* The hand-off into the page: the cloud dissolves into paper, so
                the section boundary is never a visible seam. */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-paper to-transparent"
            />

            <motion.div
                style={{ y: contentY, opacity: contentOpacity }}
                className="relative flex h-full flex-col justify-between px-6 pb-10 pt-24 sm:px-10 sm:pb-14 lg:px-14"
            >
                <motion.p
                    {...rise(0.1)}
                    className="label text-paper/85!"
                >
                    Est. 2019 — Small group journeys
                </motion.p>

                <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-3xl">
                        <motion.h1
                            {...rise(0.2)}
                            className="font-display text-paper text-[clamp(3rem,10vw,8.5rem)]"
                        >
                            Chase the <em className="italic text-sun-300">light</em>,
                            <br />
                            not the checklist.
                        </motion.h1>

                        <motion.p
                            {...rise(0.35)}
                            className="mt-6 max-w-lg text-base text-paper/85 sm:text-lg"
                        >
                            Sixteen travellers, a guide who lives where you are walking,
                            and enough unscheduled hours that something unplanned can
                            happen to you.
                        </motion.p>

                        <motion.div {...rise(0.45)} className="mt-8 flex flex-wrap items-center gap-3">
                            <Magnetic>
                                <a
                                    href="#journeys"
                                    className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-sun-200"
                                >
                                    See the journeys
                                    <ArrowUpRight className="size-4" />
                                </a>
                            </Magnetic>
                            <a
                                href="#tribe"
                                className="inline-flex items-center gap-2 rounded-full border border-paper/40 px-6 py-3 text-sm font-semibold text-paper transition-colors duration-300 hover:bg-paper/10"
                            >
                                How a tribe works
                            </a>
                        </motion.div>
                    </div>

                    <div className="flex items-end gap-3">
                        <TeaserCard destination={DESTINATIONS[0]} delay={0.55} ready={ready} />
                        <TeaserCard destination={DESTINATIONS[1]} delay={0.65} ready={ready} />
                    </div>
                </div>
            </motion.div>

            <motion.a
                href="#tribe"
                {...rise(0.8)}
                className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-paper/70 transition-colors hover:text-paper lg:block"
                aria-label="Scroll to the next section"
            >
                <ArrowDown className="size-5 animate-sink" />
            </motion.a>
        </section>
    );
}
