// Isometric circuit board in local coordinates. The two axes project at ±26.6°.
const pins = Array.from({ length: 21 }, (_, i) => (i - 10) * 8);
const sides = [0, 90, 180, 270];

export function Processor() {
    return (
        <svg aria-hidden="true" viewBox="-280 -210 560 420" className="w-full">
            <defs>
                <pattern id="grid" width="48" height="24" patternUnits="userSpaceOnUse">
                    <path d="M0 12 24 0 48 12 24 24Z" fill="none" stroke="currentColor" strokeOpacity=".16" strokeWidth=".7" />
                </pattern>
                <radialGradient id="fade">
                    <stop offset=".55" stopColor="white" />
                    <stop offset="1" stopColor="white" stopOpacity="0" />
                </radialGradient>
                <mask id="edges"><ellipse rx="280" ry="210" fill="url(#fade)" /></mask>
                <linearGradient id="silicon" x2=".8" y2="1">
                    <stop stopColor="#284843" />
                    <stop offset="1" stopColor="#081517" />
                </linearGradient>
                <filter id="bloom" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="9" />
                </filter>
            </defs>
            <g mask="url(#edges)">
                <path fill="url(#grid)" d="M-280-210H280V210H-280Z" />
                <g transform="matrix(1 .5 -1 .5 0 48)" fill="none" stroke="currentColor">
                    {sides.map(angle => (
                        <g key={angle} transform={`rotate(${angle})`}>
                            {pins.map((x, i) => (
                                <g key={x} opacity={i % 4 === 1 ? .95 : .38}>
                                    <path d={`M${x} 86v${18 + i % 3 * 7}l${x / 2} ${Math.abs(x / 2)}v${28 + i % 4 * 19}`} />
                                    <circle cx={x * 1.5} cy={132 + i % 3 * 7 + Math.abs(x / 2) + i % 4 * 19} r="2" fill="currentColor" />
                                </g>
                            ))}
                        </g>
                    ))}
                </g>
            </g>
            <g stroke="#68ebc2" strokeLinejoin="round">
                { [48, 4, -40].map((y, layer) => (
                    <g key={y} transform={`translate(0 ${y})`}>
                        <path d="M-176 0 0 88 176 0 0-88Z" fill="#34efb1" filter="url(#bloom)" opacity=".44" />
                        <path d="M-176 0v12L0 100 176 12V0L0 88Z" fill="#102624" />
                        <path d="M-176 7 0 95 176 7" fill="none" opacity=".6" />
                        <g transform="matrix(1 .5 -1 .5 0 0)">
                            <rect x="-88" y="-88" width="176" height="176" fill="url(#silicon)" />
                            {sides.map(angle => (
                                <g key={angle} transform={`rotate(${angle})`}>
                                    {pins.map(x => <path key={x} d={`M${x} 76v17`} strokeWidth="3" opacity=".8" />)}
                                </g>
                            ))}
                            <rect x="-72" y="-72" width="144" height="144" fill="#0e2324" />
                            {layer === 2 && <>
                                <rect x="-61" y="-61" width="122" height="122" fill="url(#silicon)" strokeOpacity=".6" />
                                <circle cx="-51" cy="-51" r="3" fill="#87ffcd" />
                                <path d="M-36-16 -16 4 -36 24M-3 24H34" fill="none" stroke="#82ffcf" strokeWidth="8" />
                            </>}
                        </g>
                    </g>
                ))}
            </g>
        </svg>
    );
}
