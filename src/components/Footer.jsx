import { useEffect, useRef } from 'react';
import { animate, useInView, useMotionValue, useReducedMotion } from 'motion/react';
import { Instagram, Mail } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';
import TribeLogo from '@/components/TribeLogo';
import { BRAND, NAV } from '@/lib/site';

/**
 * The mark sits *inside* the footer as a watermark rather than under it as a
 * sign-off: centred on the whole block, so it reads through the gap between
 * the tagline and the links on desktop and behind the stack on mobile.
 *
 * Two things keep it a watermark rather than an obstruction:
 *
 * - Opacity is low enough that the near-white peaks are the only part that
 *   really surfaces against the ink; the disc all but disappears, which is
 *   exactly what a watermark should do.
 * - It is `aria-hidden` and `pointer-events-none`, and every content layer
 *   above it is explicitly stacked, so nothing it sits under can lose a click
 *   or be read out twice — the footer already carries the brand name in text.
 *
 * The climb and the sunset still run once, on scroll-in. It is the same
 * sequence the intro plays, so the page opens and closes on the same gesture
 * — but it is not left looping: an infinite animation parked at the bottom of
 * a long page keeps a compositor layer alive for as long as the tab is open,
 * in exchange for motion nobody is watching.
 */
export default function Footer() {
    const year = new Date().getFullYear();
    const markRef = useRef(null);
    const reduced = useReducedMotion();
    /* A low `amount`: the watermark is taller than the footer and bleeds past
       both edges, so it is never 60% on screen and a stricter threshold would
       simply never fire. */
    const inView = useInView(markRef, { once: true, amount: 0.25 });
    /* Reduced motion gets the finished mark — the summit, the set sun — not a
       slower walk up the hill. */
    const progress = useMotionValue(reduced ? 100 : 0);

    useEffect(() => {
        if (!inView || reduced) return undefined;
        const controls = animate(progress, 100, { duration: 2.8, ease: [0.4, 0, 0.35, 1] });
        return () => controls.stop();
    }, [inView, reduced, progress]);

    return (
        <footer ref={markRef} className="relative overflow-hidden bg-ink text-paper">
            {/* The watermark. Centred on the footer as a whole so it falls in
                the empty middle columns of the grid above and behind the rule
                below — between the content, not under it. */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
            >
                <TribeLogo
                    progress={progress}
                    className="w-[clamp(20rem,52vw,34rem)] opacity-[0.10] sm:opacity-[0.09]"
                />
            </div>

            <div className="relative z-10 mx-auto max-w-[100rem] px-6 pt-20 sm:px-10 sm:pt-24 lg:px-14">
                <div className="grid gap-10 border-b border-paper/15 pb-14 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <Reveal>
                            <p className="font-display text-3xl sm:text-4xl">
                                {BRAND.tagline}
                            </p>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <div className="mt-8 flex flex-wrap items-center gap-3">
                                <a
                                    href={`mailto:${BRAND.email}`}
                                    className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-sun-200"
                                >
                                    <Mail className="size-4" />
                                    {BRAND.email}
                                </a>
                                <a
                                    href={BRAND.instagram}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    aria-label="Instagram"
                                    className="grid size-10 place-items-center rounded-full border border-paper/25 transition-colors duration-300 hover:bg-paper/10"
                                >
                                    <Instagram className="size-4" />
                                </a>
                            </div>
                        </Reveal>
                    </div>

                    <nav className="lg:col-span-4 lg:col-start-9">
                        <p className="label text-paper/45!">Sections</p>
                        <ul className="mt-5 grid grid-cols-2 gap-y-3">
                            {NAV.concat({ label: 'Join the tribe', href: '#contact' }).map((item) => (
                                <li key={item.href}>
                                    <a
                                        href={item.href}
                                        className="text-sm text-paper/70 transition-colors duration-300 hover:text-paper"
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pb-14 pt-8 sm:pb-20">
                    <p className="label text-paper/45!">
                        © {year} {BRAND.name}
                    </p>
                    <p className="label text-paper/45!">Sixteen travellers, maximum</p>
                </div>
            </div>
        </footer>
    );
}
