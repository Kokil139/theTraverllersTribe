import Manifesto from '@/components/Manifesto';
import Destinations from '@/components/Destinations';
import Journeys from '@/components/Journeys';
import Cutout from '@/components/Cutout';
import Voices from '@/components/Voices';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

/**
 * Everything below the first screen, in one lazily-loaded chunk.
 *
 * Why this is split out at all: the page is a single route, so every section
 * would otherwise mount in the same commit as the Hero. The Hero is the only
 * section that animates on *mount* — everything else waits for a scroll that
 * cannot happen until the main thread is already idle — so it is the only one
 * whose entrance a long commit can visibly starve. That asymmetry is why the
 * home screen is the part that stutters on refresh while the rest of the page
 * feels fine.
 *
 * Ordering follows the argument a reader makes to themselves: who we are ->
 * where we go -> what a trip actually is -> why it is worth it -> who else
 * went -> the objections -> get in touch.
 *
 * The velocity-driven ticker used to sit here, directly under the Hero. It
 * now lives inside <Destinations>, where the words it scrolls are the place
 * names on the cards underneath it rather than a detached slogan reel.
 */
export default function BelowTheFold() {
    return (
        <>
            <Manifesto />
            <Destinations />
            <Journeys />
            <Cutout />
            <Voices />
            <Faq />
            <Contact />
        </>
    );
}

/* Same chunk, so pulling this in costs no extra request. */
export { Footer as SiteFooter };
