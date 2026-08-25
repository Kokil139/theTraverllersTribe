import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import {
    AnimatePresence,
    animate,
    motion,
    useMotionValue,
    useReducedMotion,
    useTransform,
} from 'motion/react';
import TribeLogo from '@/components/TribeLogo';
import { BRAND } from '@/lib/site';

/** Long enough to walk the ridge and set the sun, short enough not to be a
    toll booth. */
const DURATION = 3.2;

/** The two halves parting. Slow in, fast out — a shutter, not a slide. */
const SPLIT = { duration: 1, ease: [0.83, 0, 0.17, 1] };

/**
 * The loading line's palette: unlit, the travelling edge, and lit.
 *
 * Not `#fff` for the unlit end — the site has no pure white in it, and paper
 * against pure black is the difference between a title card and a system
 * dialog. The lit end is the amber the mark's own sun is drawn in.
 */
const UNLIT = '#fbf8f3';
const EDGE = '#ffcf8a';
const LIT = '#e8913c';

/**
 * The opening curtain.
 *
 * Everything hangs off one 0-100 MotionValue, so no two beats can drift
 * apart: the mark's dolly-in, its own climb-and-sunset storyboard, and the
 * line of text beneath it that fills with light from left to right as the
 * page loads. The text *is* the progress indicator — there is no bar and no
 * number, just a word lighting up.
 *
 * The fill is a gradient clipped to the glyphs, twice the width of the text
 * box, slid from right to left. That is what makes the lit edge sweep across
 * the letters rather than the whole line simply changing colour, and a
 * lighter stop at the boundary gives the edge something to glow with.
 *
 * Mark and text are a flex column, not a stack. The dolly ends at scale 1 —
 * exactly the mark's layout box — so it can never grow into the line below
 * it, and the two are separated by layout rather than by timing.
 *
 * Three rules it obeys, because an intro screen is the easiest thing on a
 * site to get wrong:
 *
 * - **It is shown once per session.** A curtain you sit through on every
 *   navigation is a tax, not a flourish. `sessionStorage` remembers, and the
 *   blocking script in index.html reads the same key so the document is
 *   already black before React mounts.
 * - **Reduced motion skips it entirely** — not a faster version of it.
 * - **It never blocks input.** The page underneath is fully built the whole
 *   time; this covers the paint, it does not gate the content.
 */
export default function Preloader({ onDone }) {
    const reduced = useReducedMotion();

    /**
     * Two separate questions, and collapsing them into one is a trap.
     *
     * `wanted` is decided once at mount and never changes. `visible` is the
     * panel's current state and flips to false when the sequence finishes.
     * They were previously a single flag, which meant the component returned
     * `null` on the very render that was supposed to start the exit —
     * unmounting AnimatePresence along with it, so the split never played at
     * all and the curtain simply vanished.
     */
    const [wanted] = useState(() => {
        if (typeof window === 'undefined') return false;
        try {
            return sessionStorage.getItem('tribe-intro') !== 'seen';
        } catch {
            /* Storage blocked — show it, once, and move on. */
            return true;
        }
    });
    const enabled = wanted && !reduced;
    const [visible, setVisible] = useState(true);

    const progress = useMotionValue(0);

    /* The dolly. Driven from progress rather than run as its own tween, so it
       shares the counter's clock exactly. It lands at 1 — the push past the
       viewer belongs to the exit, below. */
    const zoom = useTransform(progress, [0, 100], [0.5, 1]);
    const fadeIn = useTransform(progress, [0, 12], [0, 1]);

    /**
     * The fill: a background twice the text's width, slid one full width
     * leftwards, so the lit edge crosses the glyphs from left to right.
     *
     * The transition stop has to sit at exactly 50% of the gradient for that
     * to be a true progress read-out. The boundary lands at
     * `(stop - position/2) / 50` of the text, so a stop at 47% left the last
     * 6% of the line still pale at the end of the run — the loading bar never
     * quite filled. At 50% it maps 0-100 onto 0-100 exactly.
     *
     * It finishes a little before the sequence does, so the line is visibly
     * complete for a beat rather than completing as the screen splits.
     */
    const wipe = useTransform(progress, [0, 92], ['100% 50%', '0% 50%']);

    /** Hand the document back its own background before the panel leaves. */
    const clearCurtain = useCallback(() => {
        document.documentElement.classList.remove('intro');
    }, []);

    /* Announce immediately when there is no curtain to wait for, so the hero
       does not sit at its initial state waiting for a callback that is never
       coming. */
    useLayoutEffect(() => {
        if (!enabled) {
            clearCurtain();
            onDone?.();
        }
    }, [enabled, onDone, clearCurtain]);

    /* `visible` is deliberately not a dependency: this starts the run once,
       and must not restart when the panel begins leaving. */
    useEffect(() => {
        if (!enabled) return undefined;

        const controls = animate(progress, 100, {
            duration: DURATION,
            /* Near-linear, deliberately. The usual loader easing — fast start,
               long tail — would sprint the hiker up the mountain and then
               leave the sun crawling for two thirds of the run. */
            ease: [0.4, 0, 0.35, 1],
            onComplete: () => {
                try {
                    sessionStorage.setItem('tribe-intro', 'seen');
                } catch { /* nothing to do */ }
                clearCurtain();
                onDone?.();
                setVisible(false);
            },
        });

        return () => {
            controls.stop();
            /* However this unmounts, the document must not be left black. */
            clearCurtain();
        };
    }, [enabled, progress, onDone, clearCurtain]);

    if (!enabled) return null;

    return (
        <AnimatePresence>
            {visible && (
                /* No background on the parent — the halves carry it, so there
                   is nothing left between them once they part. Variants rather
                   than object literals, because that is what propagates an
                   exit down to children. */
                <motion.div
                    key="curtain"
                    /* `pointer-events-none` because this genuinely never gates
                       the page: the Hero is mounted and interactive underneath
                       from the first frame. */
                    className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
                    initial="in"
                    animate="in"
                    exit="out"
                    aria-hidden="true"
                >
                    <motion.div
                        className="absolute inset-y-0 left-0 right-[calc(50%-1px)] bg-curtain"
                        variants={{ in: { x: '0%' }, out: { x: '-100%' } }}
                        transition={SPLIT}
                    />
                    <motion.div
                        className="absolute inset-y-0 left-[calc(50%-1px)] right-0 bg-curtain"
                        variants={{ in: { x: '0%' }, out: { x: '100%' } }}
                        transition={SPLIT}
                    />

                    <h1 className="sr-only">{BRAND.name}</h1>

                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-9 px-6 sm:gap-11">
                        {/* Outer element owns the exit push; the inner one owns
                            the progress-driven dolly. Two elements, because a
                            variant and a MotionValue fighting over the same
                            `scale` is undefined behaviour. */}
                        <motion.div
                            className="relative grid place-items-center"
                            variants={{
                                in: { opacity: 1, scale: 1 },
                                out: { opacity: 0, scale: 1.7 },
                            }}
                            transition={{ duration: 0.75, ease: [0.7, 0, 0.84, 0] }}
                        >
                            {/* Warm bloom. The mark's disc is all but black by
                                design, so against a black screen it needs
                                something behind it or only the peaks and the
                                rim read as a logo at all. */}
                            <motion.div
                                style={{ opacity: fadeIn }}
                                className="pointer-events-none absolute size-[min(90vw,40rem)] rounded-full blur-3xl"
                            >
                                <div
                                    className="size-full rounded-full opacity-70"
                                    style={{
                                        background:
                                            'radial-gradient(circle, oklch(0.55 0.14 48 / 0.5), transparent 62%)',
                                    }}
                                />
                            </motion.div>

                            <motion.div
                                style={{ scale: zoom, opacity: fadeIn }}
                                className="relative w-[clamp(13rem,40vw,22rem)]"
                            >
                                <TribeLogo
                                    progress={progress}
                                    /* Lifted off pure black so the disc has an
                                       edge at all — the default sits within a
                                       couple of levels of the curtain. */
                                    style={{ '--logo-disc': '#1d1409' }}
                                    className="w-full"
                                />
                            </motion.div>
                        </motion.div>

                        {/* The loading line. `cutout-word` carries the clip
                            mechanics, the `@supports` guard and the
                            forced-colours fallback already; only the gradient
                            and its travel are specific to this use. */}
                        <motion.p
                            className="cutout-word font-display text-[clamp(1.05rem,2.6vw,1.7rem)] leading-none tracking-[0.08em]"
                            style={{
                                '--cutout-fallback': UNLIT,
                                backgroundImage:
                                    `linear-gradient(90deg, ${LIT} 0%, ${LIT} 42%, ` +
                                    `${EDGE} 50%, ${UNLIT} 58%, ${UNLIT} 100%)`,
                                backgroundSize: '200% 100%',
                                backgroundPosition: wipe,
                                opacity: fadeIn,
                            }}
                            variants={{ in: {}, out: { opacity: 0 } }}
                            transition={{ duration: 0.3, ease: 'linear' }}
                        >
                            Finding the light
                        </motion.p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
