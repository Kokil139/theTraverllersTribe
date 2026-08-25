import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Menu, X } from 'lucide-react';
import Magnetic from '@/components/motion/Magnetic';
import { BRAND, NAV } from '@/lib/site';
import { cn } from '@/lib/utils';

/** Past this the header sits over paper rather than over the hero video. */
const FROST_AT = 80;

export default function Navbar() {
    const [frosted, setFrosted] = useState(false);
    const [open, setOpen] = useState(false);
    const { scrollY } = useScroll();

    /* Read scroll from the MotionValue rather than a scroll listener, and set
       state only when the boolean actually flips — this must not re-render
       the header on every frame of every scroll. */
    useMotionValueEvent(scrollY, 'change', (v) => {
        const next = v > FROST_AT;
        setFrosted((prev) => (prev === next ? prev : next));
    });

    useEffect(() => {
        if (!open) return undefined;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    /**
     * The drawer locks the body, and React only restores `overflow` on its
     * next commit — which is after this handler returns. Letting the anchor's
     * default navigation run would therefore issue the scroll against a still
     * locked body and it would be silently dropped: every link in the mobile
     * menu would do nothing, while the same links worked on desktop.
     *
     * So: release the lock here, synchronously, and scroll on the next frame.
     */
    const handleNavigate = useCallback((event, href) => {
        event.preventDefault();
        setOpen(false);
        document.body.style.overflow = '';

        requestAnimationFrame(() => {
            document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            /* Keep the address bar honest without a second scroll. */
            window.history.replaceState(null, '', href);
        });
    }, []);

    return (
        <>
            <header
                className={cn(
                    'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
                    frosted ? 'frost' : 'border-b border-transparent',
                )}
            >
                <nav className="mx-auto flex h-16 max-w-[100rem] items-center justify-between gap-6 px-6 sm:h-20 sm:px-10 lg:px-14">
                    <a
                        href="#top"
                        onClick={(e) => handleNavigate(e, '#top')}
                        className={cn(
                            'font-display text-lg leading-none transition-colors duration-500 sm:text-xl',
                            frosted ? 'text-ink' : 'text-paper',
                        )}
                    >
                        The Travellers <em className="italic">Tribe</em>
                    </a>

                    <ul className="hidden items-center gap-8 lg:flex">
                        {NAV.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    onClick={(e) => handleNavigate(e, item.href)}
                                    className={cn(
                                        'group relative text-sm font-medium transition-colors duration-500',
                                        frosted ? 'text-ink-soft hover:text-ink' : 'text-paper/80 hover:text-paper',
                                    )}
                                >
                                    {item.label}
                                    {/* Underline grows from the left rather than
                                        fading in — it reads as a pointer, not a
                                        state change. */}
                                    <span
                                        aria-hidden="true"
                                        className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-[var(--ease-drift)] group-hover:scale-x-100"
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-2">
                        <Magnetic className="hidden sm:inline-flex">
                            <a
                                href="#contact"
                                onClick={(e) => handleNavigate(e, '#contact')}
                                className={cn(
                                    'rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-500',
                                    frosted
                                        ? 'bg-ink text-paper hover:bg-clay-600'
                                        : 'bg-paper text-ink hover:bg-sun-200',
                                )}
                            >
                                Join the tribe
                            </a>
                        </Magnetic>

                        <button
                            type="button"
                            onClick={() => setOpen(true)}
                            aria-label="Open menu"
                            aria-expanded={open}
                            className={cn(
                                'grid size-10 place-items-center rounded-full transition-colors duration-500 lg:hidden',
                                frosted ? 'text-ink hover:bg-elevate' : 'text-paper hover:bg-paper/15',
                            )}
                        >
                            <Menu className="size-5" />
                        </button>
                    </div>
                </nav>
            </header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-[60] bg-paper lg:hidden"
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="flex h-16 items-center justify-between px-6 sm:h-20 sm:px-10">
                            <span className="font-display text-lg text-ink">
                                The Travellers <em className="italic">Tribe</em>
                            </span>
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                aria-label="Close menu"
                                className="grid size-10 place-items-center rounded-full text-ink hover:bg-elevate"
                            >
                                <X className="size-5" />
                            </button>
                        </div>

                        <ul className="flex flex-col px-6 pt-6 sm:px-10">
                            {[...NAV, { label: 'Join the tribe', href: '#contact' }].map((item, i) => (
                                <motion.li
                                    key={item.href}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.06 + i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                    className="border-b border-border"
                                >
                                    <a
                                        href={item.href}
                                        onClick={(e) => handleNavigate(e, item.href)}
                                        className="block py-5 font-display text-4xl text-ink"
                                    >
                                        {item.label}
                                    </a>
                                </motion.li>
                            ))}
                        </ul>

                        <p className="px-6 pt-10 label sm:px-10">{BRAND.email}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
