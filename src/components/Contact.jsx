import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Photo from '@/components/motion/Photo';
import Reveal from '@/components/motion/Reveal';
import Magnetic from '@/components/motion/Magnetic';
import { BRAND, JOURNEYS } from '@/lib/site';

const FIELD =
    'w-full rounded-xl border border-border bg-field px-4 py-3.5 text-base text-ink ' +
    'placeholder:text-ink-faint transition-colors duration-300 ' +
    'focus:border-clay-400 focus:outline-none focus:ring-2 focus:ring-clay-400/25';

/**
 * The enquiry form.
 *
 * There is no backend behind this site, so rather than a form that appears to
 * send and silently does not, submitting composes the message in the reader's
 * own mail client. It is honest about where the message goes, it works with
 * no server, and the address is visible next to the button either way — the
 * common failure mode of a `mailto:` form is being the *only* route.
 *
 * Swap `handleSubmit` for a real endpoint when there is one; nothing else
 * here needs to change.
 */
export default function Contact() {
    const [sent, setSent] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const name = data.get('name')?.toString().trim() ?? '';
        const journey = data.get('journey')?.toString() ?? '';
        const message = data.get('message')?.toString().trim() ?? '';

        const subject = journey && journey !== 'Not sure yet'
            ? `Journey enquiry — ${journey}`
            : 'Journey enquiry';
        const body = [
            name && `Hello, I'm ${name}.`,
            journey && `I'm interested in: ${journey}`,
            message,
        ].filter(Boolean).join('\n\n');

        window.location.href =
            `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(body)}`;
        setSent(true);
    };

    return (
        <section id="contact" className="relative bg-sand py-24 sm:py-32">
            <div className="mx-auto max-w-[100rem] px-6 sm:px-10 lg:px-14">
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-5">
                        <Reveal>
                            <p className="label">(07) — Come with us</p>
                        </Reveal>
                        <Reveal delay={0.08}>
                            <h2 className="mt-5 font-display text-[clamp(2.5rem,6vw,5rem)] text-ink">
                                Join the <em className="italic text-clay-500">tribe</em>.
                            </h2>
                        </Reveal>
                        <Reveal delay={0.14}>
                            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-soft">
                                Tell us roughly when you are free and what you are drawn to.
                                We will write back with the departures that fit — and say so
                                plainly if none of them do.
                            </p>
                        </Reveal>

                        <Reveal delay={0.2} className="mt-10 overflow-hidden rounded-2xl lift">
                            <Photo
                                name="village-05"
                                alt="A narrow village street with flowers on the balconies"
                                sizes="(min-width: 1024px) 40vw, 92vw"
                                ratio="16 / 10"
                                parallax={6}
                            />
                        </Reveal>
                    </div>

                    <div className="lg:col-span-7">
                        <Reveal delay={0.1}>
                            <form
                                onSubmit={handleSubmit}
                                className="rounded-2xl bg-card p-6 lift sm:p-10"
                            >
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <label className="flex flex-col gap-2">
                                        <span className="label">Your name</span>
                                        <input name="name" type="text" required autoComplete="name" placeholder="Ana Ferreira" className={FIELD} />
                                    </label>

                                    <label className="flex flex-col gap-2">
                                        <span className="label">Email</span>
                                        <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={FIELD} />
                                    </label>

                                    <label className="flex flex-col gap-2 sm:col-span-2">
                                        <span className="label">Which journey</span>
                                        <select name="journey" defaultValue="Not sure yet" className={FIELD}>
                                            <option>Not sure yet</option>
                                            {JOURNEYS.map((journey) => (
                                                <option key={journey.title}>
                                                    {journey.title} — {journey.place}
                                                </option>
                                            ))}
                                        </select>
                                    </label>

                                    <label className="flex flex-col gap-2 sm:col-span-2">
                                        <span className="label">Anything we should know</span>
                                        <textarea
                                            name="message"
                                            rows={4}
                                            placeholder="Dates you have in mind, who you are travelling with, how far you like to walk."
                                            className={`${FIELD} resize-y`}
                                        />
                                    </label>
                                </div>

                                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                                    <p className="max-w-xs text-xs leading-relaxed text-ink-faint">
                                        {sent
                                            ? `Your mail app should be open. If it is not, write to ${BRAND.email}.`
                                            : 'This opens a draft in your own email app — nothing is sent from this page.'}
                                    </p>
                                    <Magnetic>
                                        <button
                                            type="submit"
                                            className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-colors duration-300 hover:bg-clay-600"
                                        >
                                            Start the conversation
                                            <ArrowUpRight className="size-4" />
                                        </button>
                                    </Magnetic>
                                </div>
                            </form>
                        </Reveal>

                        <Reveal delay={0.18} className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
                            <a
                                href={`mailto:${BRAND.email}`}
                                className="text-sm font-medium text-ink underline-offset-4 hover:underline"
                            >
                                {BRAND.email}
                            </a>
                            <span className="label">Replies within a day, by a person</span>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
