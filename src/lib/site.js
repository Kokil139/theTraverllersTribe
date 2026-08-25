/**
 * Every word and photograph reference on the page, in one place.
 *
 * Sections import from here rather than hardcoding copy, so the site can be
 * re-pointed at real trips without touching a component.
 *
 * PLACEHOLDER: the figures in `STATS`, the names in `VOICES` and the trip
 * durations in `JOURNEYS` are invented. They are the kind of claim a reader
 * acts on, and `STATS` is also quoted to search engines through the
 * structured data in index.html. Replace both, or remove them.
 */

export const BRAND = {
    name: 'The Travellers Tribe',
    short: 'Travellers Tribe',
    tagline: 'Small-group journeys to the places that change you.',
    email: 'hello@travellerstribe.com',
    instagram: 'https://www.instagram.com/',
};

export const NAV = [
    { label: 'Destinations', href: '#destinations' },
    { label: 'Journeys', href: '#journeys' },
    { label: 'The Tribe', href: '#tribe' },
    { label: 'Questions', href: '#questions' },
];

/**
 * The eight cards in the destination grid.
 *
 * `span` drives the masonry: `tall` cards run two rows, so the grid breaks
 * its own rhythm rather than reading as a spreadsheet of photographs.
 */
export const DESTINATIONS = [
    {
        name: 'Lago di Braies',
        region: 'Dolomites, Italy',
        image: 'lake-05',
        note: 'Rowboats on meltwater, before the first coach arrives.',
        span: 'tall',
    },
    {
        name: 'Cappadocia',
        region: 'Anatolia, Türkiye',
        image: 'abstract-05',
        note: 'A hundred envelopes of hot air, lifting at once.',
    },
    {
        name: 'Erg Chigaga',
        region: 'Sahara, Morocco',
        image: 'sand-dunes-01',
        note: 'Two days from the last tarmac road.',
    },
    {
        name: 'Alpstein',
        region: 'Appenzell, Switzerland',
        image: 'mountain-02',
        note: 'A ridge path that stays green all the way up.',
        span: 'tall',
    },
    {
        name: 'Annapurna',
        region: 'Gandaki, Nepal',
        image: 'snowy-mountains-01',
        note: 'Eight thousand metres, and a teahouse at the bottom.',
    },
    {
        name: 'Hallstatt',
        region: 'Salzkammergut, Austria',
        image: 'village-06',
        note: 'Lake fog that burns off at about ten.',
    },
    {
        name: 'Ari Atoll',
        region: 'Maldives',
        image: 'ocean-03',
        note: 'Warm enough to stay in until the light goes.',
    },
    {
        name: 'Canyonlands',
        region: 'Utah, United States',
        image: 'canyon-02',
        note: 'Mesa Arch at sunrise is worth the 4am alarm.',
    },
];

/** The numbered journey list. `image` previews on hover. */
export const JOURNEYS = [
    {
        title: 'The High Passes',
        place: 'Nepal',
        days: '11 days',
        months: 'Mar — May',
        image: 'snowy-mountains-03',
        summary:
            'Teahouse to teahouse through the Annapurna foothills, with two nights above four thousand metres and a rest day nobody regrets taking.',
    },
    {
        title: 'Slow Amalfi',
        place: 'Italy',
        days: '8 days',
        months: 'Apr — Jun',
        image: 'village-04',
        summary:
            'Cliff paths, lemon terraces and a boat out to Capri. Deliberately unhurried — three towns in eight days, not eight in three.',
    },
    {
        title: 'Sand & Silence',
        place: 'Morocco',
        days: '6 days',
        months: 'Oct — Mar',
        image: 'sand-dunes-02',
        summary:
            'Marrakech to the deep erg by 4x4, two nights under canvas, and the quietest morning most people will ever wake up to.',
    },
    {
        title: 'The Northern Line',
        place: 'Switzerland',
        days: '9 days',
        months: 'Jun — Sep',
        image: 'view-05',
        summary:
            'A rail traverse of the Alps with the walking built in — viaducts, ridge days, and a different valley every evening.',
    },
    {
        title: 'Wild Atlantic',
        place: 'Portugal',
        days: '7 days',
        months: 'May — Sep',
        image: 'ocean-02',
        summary:
            'Headlands, empty beaches and small fishing towns down the western edge, ending where the cliffs run out.',
    },
    {
        title: 'Lakes & Larch',
        place: 'Canada',
        days: '10 days',
        months: 'Sep — Oct',
        image: 'lake-03',
        summary:
            'The Rockies in the fortnight the larches turn gold, when the summer crowds have gone and the lakes have not yet frozen.',
    },
];

/** PLACEHOLDER figures — see the note at the top of this file. */
export const STATS = [
    { value: 48, suffix: '', label: 'Journeys led' },
    { value: 26, suffix: '', label: 'Countries walked' },
    { value: 1400, suffix: '+', label: 'Travellers hosted' },
    { value: 16, suffix: '', label: 'People, maximum' },
];

/** PLACEHOLDER testimonials — real names and photographs, or none. */
export const VOICES = [
    {
        quote:
            'I booked alone and spent eleven days with people I now plan holidays around. That is the whole thing, really — the route was just an excuse.',
        name: 'Ana Ferreira',
        trip: 'The High Passes, 2025',
        image: 'people-02',
    },
    {
        quote:
            'Nobody rushed us. There was a morning in Ravello where the plan was openly nothing, and it is the part I still think about.',
        name: 'Marcus Vogel',
        trip: 'Slow Amalfi, 2025',
        image: 'people-01',
    },
];

export const FAQS = [
    {
        q: 'How big is a group?',
        a: 'Sixteen travellers at the absolute most, and usually twelve. Past that a group stops eating at one table, stops fitting in one boat, and stops being a group — it becomes a tour. The limit is the product, not a constraint on it.',
    },
    {
        q: 'Can I come on my own?',
        a: 'About half of every group does, which means solo travellers are the norm rather than the exception you have to be brave about. There is no single supplement on shared rooms; if you would rather have your own, that is a straightforward add-on.',
    },
    {
        q: 'How fit do I need to be?',
        a: 'Every journey carries a plainly stated daily distance and ascent, and we would rather talk you out of one than have you dread day four. Walking journeys average five to seven hours on foot; the slow routes rarely pass three.',
    },
    {
        q: 'What is actually included?',
        a: 'Accommodation, ground transport, your guide, permits and entry fees, and the meals listed on the journey page. Flights are not — you book those yourself so you keep the airline, the routing and the miles.',
    },
    {
        q: 'What happens if a journey is cancelled?',
        a: 'If we cancel — too few travellers, or conditions that make the route unsafe — you choose between a full refund and a transfer to any other departure. If you cancel, the sliding scale is set out in the booking terms before you pay anything.',
    },
    {
        q: 'Who leads the trips?',
        a: 'One of our own guides, plus a local specialist in each region who lives there year-round. The second half of that pairing is why the days rarely go the way the itinerary predicted, and why they are usually better.',
    },
];

/** The manifesto, split so each paragraph can reveal on its own scroll range. */
export const MANIFESTO = [
    'We are not in the business of showing you a country in a week.',
    'A tribe is sixteen people at most, a guide who lives where you are walking, and enough unscheduled hours that something unplanned can happen to you.',
    'Everything else — the route, the beds, the permits, the difficult morning bus — is our problem, not yours.',
];
