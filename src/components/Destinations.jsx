import { ArrowUpRight } from 'lucide-react';
import Marquee from '@/components/Marquee';
import Photo from '@/components/motion/Photo';
import Reveal from '@/components/motion/Reveal';
import TiltCard from '@/components/motion/TiltCard';
import { DESTINATIONS } from '@/lib/site';
import { cn } from '@/lib/utils';

/**
 * The destination grid.
 *
 * Rows are a fixed height and cards span two or three of them, which is what
 * keeps the grid from reading as a spreadsheet of photographs while still
 * letting every card share one column track. The alternative — CSS columns —
 * gives real masonry but flows top-to-bottom down each column, so the reading
 * order stops matching the visual order.
 *
 * Every link in the chain carries `h-full`: Reveal, the tilt wrapper, the
 * tilt's inner div, the card. Miss one and the perspective wrapper collapses
 * to its content and the row stops filling its track.
 */
function DestinationCard({ destination, index }) {
    const tall = destination.span === 'tall';

    return (
        <Reveal
            delay={Math.min(index, 4) * 0.06}
            className={cn('h-full', tall ? 'row-span-3' : 'row-span-2')}
        >
            <TiltCard
                intensity={5}
                lift={10}
                wrapperClassName="h-full"
                className="h-full"
            >
                <a
                    href="#contact"
                    className="group relative block h-full overflow-hidden rounded-2xl bg-shell lift"
                >
                    <Photo
                        name={destination.image}
                        alt={`${destination.name}, ${destination.region}`}
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 50vw"
                        ratio="auto"
                        className="h-full w-full"
                        imgClassName="transition-transform duration-[900ms] ease-[var(--ease-drift)] group-hover:scale-[1.06]"
                    />

                    {/* Ink from the bottom only. A full overlay would flatten
                        the sky in every one of these frames. */}
                    <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent"
                    />

                    <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5">
                        <span className="label text-paper/70!">{destination.region}</span>
                        <span className="flex items-center justify-between gap-2">
                            <span className="font-display text-2xl text-paper sm:text-3xl">
                                {destination.name}
                            </span>
                            <ArrowUpRight className="size-5 shrink-0 text-paper/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>

                        {/* The note is the reward for hovering: it takes its
                            own height from a grid row so nothing below it
                            jumps when it opens. */}
                        <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[var(--ease-drift)] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
                            <span className="overflow-hidden">
                                <span className="block pt-2 text-sm text-paper/80">
                                    {destination.note}
                                </span>
                            </span>
                        </span>
                    </span>
                </a>
            </TiltCard>
        </Reveal>
    );
}

export default function Destinations() {
    return (
        <section id="destinations" className="relative bg-paper py-24 sm:py-32">
            <div className="mx-auto max-w-[100rem] px-6 sm:px-10 lg:px-14">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <Reveal>
                            <p className="label">(02) — Where we go</p>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.5rem,6vw,5.5rem)] text-ink">
                                Eight places worth the <em className="italic text-clay-500">detour</em>.
                            </h2>
                        </Reveal>
                    </div>
                    <Reveal delay={0.16}>
                        <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
                            We return to the same handful of regions year after year, because
                            knowing a place beats collecting it.
                        </p>
                    </Reveal>
                </div>

            </div>

            {/* The velocity ticker. Full-bleed, so it sits outside the
                container rather than inside it — and it scrolls the same eight
                photographs the grid below holds, which is what makes it a
                heading for the section instead of decoration. */}
            <Marquee
                images={DESTINATIONS.map((destination) => destination.image)}
                className="my-14 sm:my-16"
            />

            <div className="mx-auto max-w-[100rem] px-6 sm:px-10 lg:px-14">
                <div className="grid auto-rows-[7rem] grid-cols-2 gap-4 sm:auto-rows-[8rem] sm:gap-5 lg:grid-cols-4">
                    {DESTINATIONS.map((destination, i) => (
                        <DestinationCard key={destination.name} destination={destination} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
