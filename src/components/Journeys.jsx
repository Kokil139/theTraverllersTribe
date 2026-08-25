import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import Photo from '@/components/motion/Photo';
import { srcAtLeast } from '@/lib/media-manifest';
import Reveal from '@/components/motion/Reveal';
import { useMediaQuery, COARSE_POINTER } from '@/lib/use-media-query';
import { JOURNEYS } from '@/lib/site';

const PREVIEW_W = 320;
const PREVIEW_H = 400;

/**
 * The journey index: a list of rows, with the photograph following the
 * cursor rather than sitting in a column.
 *
 * The preview is a single element owned by the section, not one per row.
 * Sixteen absolutely-positioned photographs each on their own compositor
 * layer is a real cost for something only one of which is ever visible — and
 * a single element also means the image can *travel* between rows instead of
 * cross-fading in place, which is the whole effect.
 *
 * Pointer position lives in MotionValues and is read by a spring, so moving
 * the cursor across the list never re-renders React. Only `active` — which
 * row, and therefore which photograph — is state, and that changes once per
 * row rather than once per frame.
 *
 * On a touch screen none of this can fire, so the rows carry their own inline
 * thumbnail instead and the floating preview is never mounted.
 */
export default function Journeys() {
    const [active, setActive] = useState(null);
    const coarse = useMediaQuery(COARSE_POINTER);
    const reduced = useReducedMotion();
    const floating = !coarse && !reduced;

    const x = useMotionValue(0);
    const y = useMotionValue(0);
    /* Loose enough to trail the cursor visibly — the lag is what makes it
       feel like an object being dragged along rather than a tooltip. */
    const sx = useSpring(x, { stiffness: 190, damping: 24, mass: 0.7 });
    const sy = useSpring(y, { stiffness: 190, damping: 24, mass: 0.7 });

    const handleMove = useCallback(
        (event) => {
            x.set(event.clientX);
            y.set(event.clientY);
        },
        [x, y],
    );

    /* Jump the preview to the cursor before it fades in, so the first frame
       is not a spring travelling in from wherever the last row left it. */
    const handleEnter = useCallback(
        (index, event) => {
            if (active === null) {
                x.jump(event.clientX);
                y.jump(event.clientY);
            }
            setActive(index);
        },
        [active, x, y],
    );

    return (
        <section id="journeys" className="relative bg-sand py-24 sm:py-32">
            <div className="mx-auto max-w-[100rem] px-6 sm:px-10 lg:px-14">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <Reveal>
                            <p className="label">(03) — The journeys</p>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.5rem,6vw,5.5rem)] text-ink">
                                Six routes, run <em className="italic text-clay-500">slowly</em>.
                            </h2>
                        </Reveal>
                    </div>
                    <Reveal delay={0.16}>
                        <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
                            Each one runs a handful of times a year, in the weeks the place is
                            at its best rather than the weeks it is easiest to sell.
                        </p>
                    </Reveal>
                </div>

                <ul
                    className="mt-14 border-t border-border"
                    onPointerMove={floating ? handleMove : undefined}
                    onPointerLeave={floating ? () => setActive(null) : undefined}
                >
                    {JOURNEYS.map((journey, i) => (
                        <Reveal as="li" key={journey.title} delay={Math.min(i, 4) * 0.05}>
                            <a
                                href="#contact"
                                className="group grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-3 border-b border-border py-7 sm:gap-x-8 sm:py-9 lg:grid-cols-[auto_1fr_auto] lg:items-center"
                                onPointerEnter={floating ? (e) => handleEnter(i, e) : undefined}
                                onFocus={() => setActive(i)}
                                onBlur={() => setActive(null)}
                            >
                                <span className="label pt-2 transition-colors duration-300 group-hover:text-clay-500 lg:pt-0">
                                    {String(i + 1).padStart(2, '0')}
                                </span>

                                <span className="min-w-0">
                                    <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                                        {/* The same cutout treatment the
                                            <Cutout> section gives WANDER: the
                                            journey's own photograph shows
                                            through its name. `--cutout-veil`
                                            is layered over the picture in the
                                            background stack so the letterforms
                                            hold their contrast whatever that
                                            particular photograph is doing —
                                            a bright sky behind thin serif
                                            strokes is otherwise unreadable.
                                            A 640px file, not the 1600: the
                                            box is a few hundred pixels wide
                                            and CSS has no srcSet to choose
                                            from. */}
                                        <span
                                            className="cutout-word font-display text-[clamp(2.1rem,5vw,4.25rem)] leading-[0.95] tracking-[-0.01em] transition-transform duration-500 ease-[var(--ease-drift)] group-hover:translate-x-2"
                                            style={{
                                                backgroundImage:
                                                    `linear-gradient(var(--cutout-veil), var(--cutout-veil)), ` +
                                                    `url(${srcAtLeast(journey.image, 640)})`,
                                                /* Low in the frame on purpose.
                                                   These are landscapes: the top
                                                   third is sky, which is both
                                                   the palest part and the least
                                                   interesting thing to see
                                                   inside a letterform. */
                                                backgroundPosition: 'center 72%',
                                            }}
                                        >
                                            {journey.title}
                                        </span>
                                        <span className="text-sm font-medium text-ink-faint">
                                            {journey.place}
                                        </span>
                                    </span>
                                    <span className="mt-2 block max-w-xl text-sm leading-relaxed text-ink-soft">
                                        {journey.summary}
                                    </span>

                                    {/* Touch screens get the photograph in the
                                        row, since there is no cursor for it to
                                        follow. */}
                                    {!floating && (
                                        <Photo
                                            name={journey.image}
                                            alt=""
                                            sizes="(min-width: 640px) 40vw, 90vw"
                                            ratio="16 / 9"
                                            className="mt-4 w-full rounded-xl lg:hidden"
                                        />
                                    )}
                                </span>

                                <span className="col-start-2 flex items-center gap-4 lg:col-start-3 lg:justify-end">
                                    <span className="rounded-full bg-elevate px-3 py-1 text-xs font-medium text-ink-soft">
                                        {journey.days}
                                    </span>
                                    <span className="label">{journey.months}</span>
                                    <ArrowUpRight className="size-5 text-ink-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-clay-500" />
                                </span>
                            </a>
                        </Reveal>
                    ))}
                </ul>
            </div>

            {floating && (
                <motion.div
                    aria-hidden="true"
                    /* No rounding, shadow or background here. This wrapper is
                       mounted for the whole section so the spring keeps its
                       position between rows, and anything visual on it paints
                       an empty card in the top-left corner of the viewport
                       whenever no row is hovered. The look belongs to the
                       child, which only exists while there is a photograph. */
                    className="pointer-events-none fixed left-0 top-0 z-40"
                    style={{
                        x: sx,
                        y: sy,
                        width: PREVIEW_W,
                        height: PREVIEW_H,
                        /* Offset in the transform rather than with negative
                           margins, so the spring drives a single composited
                           transform. */
                        translateX: '-50%',
                        translateY: '-50%',
                        willChange: 'transform',
                    }}
                >
                    <AnimatePresence>
                        {active !== null && (
                            <motion.div
                                key={JOURNEYS[active].image}
                                className="absolute inset-0 overflow-hidden rounded-2xl lift"
                                initial={{ opacity: 0, scale: 1.06 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <Photo
                                    name={JOURNEYS[active].image}
                                    alt=""
                                    /* Not `320px`. The frame is portrait and
                                       every source here is landscape, so
                                       `object-cover` scales to *height* — a
                                       480w file lands at 270 tall and is
                                       upscaled by 1.5 to fill 400. Asking for
                                       the 960 keeps it sharp. */
                                    sizes="720px"
                                    ratio="auto"
                                    className="h-full w-full"
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            )}
        </section>
    );
}
