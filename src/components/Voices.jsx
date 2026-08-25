import Photo from '@/components/motion/Photo';
import Reveal from '@/components/motion/Reveal';
import { VOICES } from '@/lib/site';

/**
 * Two testimonials, set as pull quotes rather than cards.
 *
 * A quote in a bordered box with a five-star row reads as marketing furniture;
 * the same words at display size, attributed underneath, read as something a
 * person said. The portraits are small on purpose — they are attribution, not
 * the subject.
 */
export default function Voices() {
    return (
        <section className="relative bg-shell py-24 sm:py-32">
            <div className="mx-auto max-w-[100rem] px-6 sm:px-10 lg:px-14">
                <Reveal>
                    <p className="label">(05) — In their words</p>
                </Reveal>

                <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-20">
                    {VOICES.map((voice, i) => (
                        <Reveal key={voice.name} delay={i * 0.1}>
                            <figure className="flex h-full flex-col justify-between gap-8">
                                <blockquote className="font-display text-[clamp(1.6rem,3.2vw,2.75rem)] text-ink">
                                    <span aria-hidden="true" className="italic text-clay-500">“</span>
                                    {voice.quote}
                                    <span aria-hidden="true" className="italic text-clay-500">”</span>
                                </blockquote>

                                <figcaption className="flex items-center gap-4">
                                    <Photo
                                        name={voice.image}
                                        alt=""
                                        sizes="56px"
                                        ratio="1 / 1"
                                        className="size-14 shrink-0 rounded-full"
                                    />
                                    <span className="flex flex-col gap-1">
                                        <span className="text-sm font-semibold text-ink">{voice.name}</span>
                                        <span className="label">{voice.trip}</span>
                                    </span>
                                </figcaption>
                            </figure>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
