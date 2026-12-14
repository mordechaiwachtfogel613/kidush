import React from 'react';

/* line icons in the same stroke style as the original drawings; .kid-accent is the pink detail */
const paths: Record<string, [React.ReactNode, React.ReactNode]> = {
    candles: [<path d="M13 51h15M36 51h15M20 51V31m24 20V31m-27 0h6V20h-6zm24 0h6V20h-6z" />, <path d="M20 15c-5-3-1-8 0-10 1 3 5 7 0 10Zm24 0c-5-3-1-8 0-10 1 3 5 7 0 10Z" />],
    challah: [<path d="M6 44q26 13 52 0M8 41q-1-8 9-9 3-9 11-7 5-9 13-5 9-4 14 4 6 9 0 17-24 7-47 0ZM17 32q8-1 12 9m-1-16q7 0 12 14m1-19q4 5 9 15" />, <path d="M28 13l-3-5m10 4 1-5m8 8 4-4" />],
    cup: [<path d="M18 14h28q-1 18-14 24-13-6-14-24Zm14 24v12m-10 0h20M20 21h24" />, <path d="M10 15H6m52 0h-4M11 23l-4 2m46-2 4 2M31 7l1-4 1 4" />],
    deck: [<path d="M22 14l24-4 7 40-24 4zM22 16L11 19l8 37 13-3" />, <path d="M33 26q5-8 10-2 1 5-5 8v4m1 7v1" />],
    talk: [<path d="M8 12h34v24H24l-9 9v-9H8zM46 24h10v22h-6v8l-9-8H30v-6" />, <path d="M17 24h1m7 0h1m7 0h1" />],
    spark: [<path d="M24 46q-10-7-10-18a18 18 0 0 1 36 0q0 11-10 18v6H24zm2 12h12" />, <path d="M32 22v10m-5-5h10M8 26H4m56 0h-4M13 9l-3-3m41 3 3-3" />],
    note: [<path d="M22 46V14l26-6v32M22 24l26-6" />, <path d="M22 46a7 6 0 1 1-1-1m27-5a7 6 0 1 1-1-1" />],
    paper: [<path d="M8 14h40v32a6 6 0 0 0 6 6H14a6 6 0 0 1-6-6zM48 24h8v22a6 6 0 0 1-12 0M32 33h9m-9 7h9M15 45h26" />, <path d="M15 22h26M15 30h11v10H15z" />],
    path: [<path d="M32 8a24 24 0 1 1 0 48 24 24 0 0 1 0-48ZM32 8v5m0 38v5M8 32h5m38 0h5M28 28 22 42l14-6" />, <path d="M28 28l14-6-6 14Z" />],
};

export function Icon({ name, className = '' }: { name: string, className?: string }) {
    const [ink, pink] = paths[name];
    return <svg className={'kid-icon ' + className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {ink}<g className="kid-accent">{pink}</g>
    </svg>;
}
