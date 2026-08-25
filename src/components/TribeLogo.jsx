import { useId } from 'react';
import { motion, useTransform } from 'motion/react';

/**
 * The brand medallion, drawn as vector so the storyboard can actually run.
 *
 * The whole mark is driven by one MotionValue in the range 0-100 — the same
 * number the intro counter prints — so the climb, the sunset and the digits
 * can never disagree about how far through the sequence they are.
 *
 * Storyboard (from assets-source/images/TTTlogo.png):
 *
 *   0-50    hiker walks from the base of the mountain to the summit
 *   50-68   sun rises from behind the range
 *   68-100  sun sets again, the glow builds, birds cross
 *
 * Nothing here fades the sun in or out. It is occluded by opaque geometry —
 * the range in front of it, the ground below the horizon — so "appears behind
 * the mountains" is literally what happens, and there is no frame where a
 * half-transparent sun sits on top of a peak.
 *
 * Coordinates live in a 240x240 box: disc centred at (120, 120) with r=112,
 * horizon at y=143.
 */

/** Three overlapping peaks, back to front. Apexes at x=205, 152 and 84. */
const PEAK_BACK = 'M 168,143 L 205,84 L 242,143 Z';
const PEAK_MID = 'M 112,143 L 152,66 L 200,143 Z';
const PEAK_FRONT = 'M -2,143 L 84,42 L 140,143 Z';

/* The hiker's ridge is the front peak's left slope, y = 143 - 1.202x, so the
   two endpoints below are read off that line rather than eyeballed — if the
   peak moves, these have to move with it. */
const BASE = { x: 16, y: 123.8 };
const SUMMIT = { x: 78, y: 49.2 };

/* The notch between the mid and back peaks, where the sun rises. Below this
   the range hides it completely. */
const SUN_X = 184;

function Hiker() {
    /* Stroked rather than filled: at this scale a filled figure turns to mush,
       while round-capped strokes keep the limbs legible. */
    const stroke = { stroke: 'var(--logo-ink)', strokeLinecap: 'round', fill: 'none' };

    return (
        <g transform="scale(1.35)">
            {/* Backpack, behind the torso. */}
            <path
                d="M-1.8,-12.6 a3.3,3.3 0 0 0 -2.5,3.2 l0.5,3.2 a2.5,2.5 0 0 0 2.9,1.7 z"
                fill="var(--logo-ink)"
            />
            <circle cx="0.6" cy="-13.4" r="2.4" fill="var(--logo-ink)" />
            <path d="M0.6,-11.1 L0.6,-5.4" strokeWidth="2.6" {...stroke} />
            <path d="M0.6,-5.4 L-2.5,0.2" strokeWidth="2.2" {...stroke} />
            <path d="M0.6,-5.4 L3.5,0.2" strokeWidth="2.2" {...stroke} />
            <path d="M0.6,-9.8 L4.5,-6.3" strokeWidth="2" {...stroke} />
            {/* Trekking pole. */}
            <path d="M4.5,-7.6 L6,0.8" strokeWidth="1.1" {...stroke} />
        </g>
    );
}

export default function TribeLogo({ progress, className, wordmark = true, style, ...rest }) {
    /**
     * Unique per instance.
     *
     * SVG `url(#id)` references resolve document-wide, so two medallions on
     * one page — the intro and the footer — would both point at whichever
     * `<defs>` came first. When the intro then unmounts, the footer's
     * gradients and clip path go with it and the mark renders as flat grey.
     */
    const uid = useId().replace(/:/g, '');
    const id = (name) => `${name}-${uid}`;

    /* --- The climb. Holds at the summit for the whole second half. --- */
    const hikerX = useTransform(progress, [0, 50, 100], [BASE.x, SUMMIT.x, SUMMIT.x]);
    const hikerY = useTransform(progress, [0, 50, 100], [BASE.y, SUMMIT.y, SUMMIT.y]);

    /**
     * The step bob, driven by progress rather than by a CSS loop.
     *
     * A sawtooth built from range stops, which buys three things a
     * `0.4s infinite` keyframe cannot: it is in phase with the climb by
     * construction, it speeds up and slows down with the counter, and it
     * stops dead at the summit with no second figure to cross-fade to.
     */
    const bob = useTransform(
        progress,
        [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 100],
        [0, -1.8, 0, -1.8, 0, -1.8, 0, -1.8, 0, -1.8, 0, 0],
    );

    /**
     * The sun. Purely geometric: y is the entire performance.
     *
     * It does not set all the way. 100 has to land on the *logo* — the real
     * mark has a half-sun sitting in the notch — so the sequence ends where
     * the printed badge does rather than on an empty sky. Anything past this
     * would mean the footer, which holds at 100, had no sun in it at all.
     */
    const sunY = useTransform(progress, [0, 50, 68, 100], [152, 150, 98, 116]);
    const glow = useTransform(progress, [50, 70, 88, 100], [0, 0.6, 1, 0.92]);
    /* The sky warms as the sun drops — steps 7 and 8 of the storyboard. */
    const dusk = useTransform(progress, [48, 74, 100], [0, 0.8, 1]);

    const birds = useTransform(progress, [70, 82], [0, 1]);
    const birdsX = useTransform(progress, [70, 100], [-10, 6]);
    const clouds = useTransform(progress, [8, 26], [0, 1]);

    return (
        <svg
            viewBox="0 0 240 240"
            role="img"
            aria-label="The Travellers Tribe"
            className={className}
            style={{
                /* One place to retint the whole mark. Spread last, so a caller
                   can lift just the disc — which the intro does, because the
                   default is close enough to pure black to vanish into the
                   curtain. */
                '--logo-ink': '#fbf8f3',
                '--logo-disc': '#150f08',
                ...style,
            }}
            {...rest}
        >
            <defs>
                <clipPath id={id('disc')}>
                    <circle cx="120" cy="120" r="112" />
                </clipPath>

                <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1a1208" />
                    <stop offset="55%" stopColor="#33190a" />
                    <stop offset="100%" stopColor="#5c280c" />
                </linearGradient>

                <linearGradient id={id('dusk')} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2b1408" />
                    <stop offset="48%" stopColor="#7d340f" />
                    <stop offset="100%" stopColor="#d4661a" />
                </linearGradient>

                <radialGradient id={id('sun')}>
                    <stop offset="0%" stopColor="#fff2c8" />
                    <stop offset="42%" stopColor="#ffc247" />
                    <stop offset="100%" stopColor="#f5891f" />
                </radialGradient>

                <radialGradient id={id('glow')}>
                    <stop offset="0%" stopColor="#ff9d2e" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#e85f14" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#e85f14" stopOpacity="0" />
                </radialGradient>

                <linearGradient id={id('rim')} x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="#f2b544" />
                    <stop offset="45%" stopColor="#b5622f" />
                    <stop offset="100%" stopColor="#b5622f" stopOpacity="0.15" />
                </linearGradient>
            </defs>

            <g clipPath={`url(#${id('disc')})`}>
                <circle cx="120" cy="120" r="112" fill="var(--logo-disc)" />
                <rect x="0" y="0" width="240" height="143" fill={`url(#${id('sky')})`} />
                {/* The dusk sky is a second full-height fill cross-faded over
                    the first, rather than animated gradient stops — stops are
                    not interpolable on the compositor and would repaint. */}
                <motion.rect
                    x="0" y="0" width="240" height="143"
                    fill={`url(#${id('dusk')})`}
                    style={{ opacity: dusk }}
                />

                <motion.g style={{ opacity: clouds }} fill="#8a4517">
                    <rect x="30" y="46" width="30" height="3.6" rx="1.8" />
                    <rect x="42" y="55" width="17" height="2.8" rx="1.4" />
                    <rect x="176" y="36" width="34" height="3.6" rx="1.8" />
                    <rect x="190" y="45" width="18" height="2.8" rx="1.4" />
                </motion.g>

                {/* Sun and halo travel together. */}
                <motion.g style={{ y: sunY }}>
                    <motion.circle
                        cx={SUN_X} cy="0" r="66"
                        fill={`url(#${id('glow')})`}
                        style={{ opacity: glow }}
                    />
                    <circle cx={SUN_X} cy="0" r="27" fill={`url(#${id('sun')})`} />
                </motion.g>

                {/* Ground. Opaque, so the setting sun is swallowed rather than
                    sliding across the bottom of the disc. */}
                <rect x="0" y="143" width="240" height="97" fill="var(--logo-disc)" />

                {/* The range, back to front. Each peak is outlined in the disc
                    colour so the overlaps read as three separate mountains
                    rather than one white mass. */}
                <g fill="var(--logo-ink)" stroke="var(--logo-disc)" strokeWidth="2.6" strokeLinejoin="round">
                    <path d={PEAK_BACK} />
                    <path d={PEAK_MID} />
                    <path d={PEAK_FRONT} />
                </g>

                <rect x="10" y="142" width="220" height="1.8" fill="var(--logo-ink)" />

                <motion.g style={{ x: hikerX, y: hikerY }}>
                    <motion.g style={{ y: bob }}>
                        <Hiker />
                    </motion.g>
                </motion.g>

                <motion.g
                    style={{ opacity: birds, x: birdsX }}
                    stroke="var(--logo-ink)"
                    strokeWidth="1.4"
                    fill="none"
                    strokeLinecap="round"
                >
                    <path d="M112,54 q4.5,-4.5 9,0" />
                    <path d="M128,44 q5,-5 10,0" />
                    <path d="M144,58 q4,-4 8,0" />
                </motion.g>

                {wordmark && (
                    <g fill="var(--logo-ink)" className="font-sans">
                        <text
                            x="120" y="171" textAnchor="middle"
                            fontSize="14" fontWeight="700" letterSpacing="3.4"
                        >
                            THE
                        </text>
                        {/* `textLength` pins each half to an exact width, so the
                            plane stays the T of TRIBE whatever the font does —
                            including before Plus Jakarta Sans has loaded. */}
                        <text
                            x="38" y="196" fontSize="20" fontWeight="700"
                            textLength="106" lengthAdjust="spacingAndGlyphs"
                        >
                            TRAVELLERS
                        </text>
                        <path
                            transform="translate(153 190) scale(1.02)"
                            d="M0,-8 L1.4,-3.6 L8,0.6 L8,2.4 L1.4,0.8 L1.4,4.6 L3.6,6.2 L3.6,7.4 L0,6.6 L-3.6,7.4 L-3.6,6.2 L-1.4,4.6 L-1.4,0.8 L-8,2.4 L-8,0.6 L-1.4,-3.6 Z"
                        />
                        <text
                            x="163" y="196" fontSize="20" fontWeight="700"
                            textLength="40" lengthAdjust="spacingAndGlyphs"
                        >
                            RIBE
                        </text>
                    </g>
                )}
            </g>

            <circle
                cx="120" cy="120" r="112"
                fill="none" stroke={`url(#${id('rim')})`} strokeWidth="1.8"
            />
        </svg>
    );
}
