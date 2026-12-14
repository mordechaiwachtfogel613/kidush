import React from 'react';
import block from './photos/block.svg';
import rav from './photos/rav-base.png';
import ravHead from './photos/head.png';
import ravHand from './photos/hand-full.png';
import ravTree from './photos/tree.png';
import stuBody from './photos/stu-body.png';
import stuA from './photos/stu-a.png';
import stuB from './photos/stu-b.png';
import stuC from './photos/stu-c.png';

/* closed-eye overlay drawn in the patch's own pixel space; shown only for a blink */
function Lids({ w, h, eyes, cls }: { w: number, h: number, eyes: [number, number][], cls: string }) {
    return <svg viewBox={`0 0 ${w} ${h}`} className={'kid-patch kid-lids ' + cls} aria-hidden="true">
        <g className="kid-blink">{eyes.map(([x, y]) => <g key={x}>
            <ellipse cx={x} cy={y} rx="5" ry="6.6" fill="#fff" />
            <path d={`M${x - 4.5},${y + .5}q4.5,3.4 9,0`} fill="none" stroke="#3d3d3d" strokeWidth="2" strokeLinecap="round" />
        </g>)}</g>
    </svg>;
}

export function Hero() {
    return <section className="kid-hero" aria-labelledby="kid-title">
        <div className="kid-sky" aria-hidden="true"><div className="kid-sky-track">
            {[0, 1].map(i => <svg key={i} viewBox="0 0 1100 320" preserveAspectRatio="none" className="kid-cloud" fill="#f1f1f1">
                <path d="M28 85q5-22 29-22 17 0 27 12 11-20 37-20 25 0 36 19 7-5 16-5 16 0 24 16Z" />
                <path d="M355 133q9-20 32-20 16 0 24 10 10-13 29-13 24 0 36 23Z" />
                <path d="M734 65q6-18 24-18 14 0 24 12 9-16 29-16 19 0 32 10 7-5 17-5 20 0 28 17Z" />
                <path d="M918 185q4-17 23-17 17 0 22 9 16-10 26 8Z" /><path d="M610 239q5-13 21-13 11 0 17 7 14-10 24 6Z" />
            </svg>)}
        </div></div>
        <div className="kid-hero-copy">
            <p className="kid-label">WILLIAMSBURG, BROOKLYN</p>
            <h1 id="kid-title">Where Ancient Hasidic Wisdom Meets Modern Self-Discovery.</h1>
            <p className="kid-hero-sub">Soulful, intellectually driven Shabbatons, weekly classes, and personal growth experiences in Brooklyn for young Jewish adults (ages 18–25)—and turnkey programming for partner organizations nationwide.</p>
            <div className="kid-actions">
                <a className="kid-btn" href="#/register/shabbaton">Join the Inaugural Shabbaton</a>
                <a className="kid-btn kid-btn-ghost" href="#/organizations">Partner With Us (For Organizations)</a>
            </div>
        </div>
        <div className="kid-scene"><img src={block} alt="" className="kid-art kid-art-block" />
            <div className="kid-art kid-art-rav kid-ravwrap" role="img" aria-label="Illustration of a rabbi speaking from an open book while young men listen around the Shabbat table.">
                <img src={rav} alt="" className="kid-rav-base" />
                <img src={stuBody} alt="" className="kid-patch kid-stu" />
                <img src={stuA} alt="" className="kid-patch kid-sa" /><Lids w={165} h={149} eyes={[[133.4, 84.6]]} cls="kid-sa" />
                <img src={stuB} alt="" className="kid-patch kid-sb" /><Lids w={166} h={148} eyes={[[116.3, 87], [140.5, 77.5]]} cls="kid-sb" />
                <img src={stuC} alt="" className="kid-patch kid-sc" /><Lids w={148} h={156} eyes={[[96, 98], [123.4, 88.5]]} cls="kid-sc" />
                <img src={ravHand} alt="" className="kid-patch kid-hand" />
                <img src={ravTree} alt="" className="kid-patch kid-tree" />
                <img src={ravHead} alt="" className="kid-patch kid-head" /><Lids w={226} h={258} eyes={[[50.5, 123], [75.6, 131.1]]} cls="kid-head" />
                <svg className="kid-fx" viewBox="0 0 1250 614" aria-hidden="true" fill="none" stroke="#4a4a4a" strokeWidth="3" strokeLinecap="round">
                    <g stroke="#ff0083" strokeWidth="3.4">
                        <g className="kid-spark kid-spark-rav"><path pathLength={1} d="M664,318 l-15,-9" /><path pathLength={1} d="M678,302 l-5,-16" /><path pathLength={1} d="M699,298 l3,-16" /></g>
                        <g className="kid-spark kid-spark-stu"><path pathLength={1} d="M594,232 l10,-12" /><path pathLength={1} d="M608,250 l15,-5" /><path pathLength={1} d="M574,218 l1,-16" /></g>
                    </g>
                    <g className="kid-bird"><g transform="translate(1071 148) scale(2) translate(-1071 -148)" strokeWidth="1.5"><path d="M1058 138q1-7 8-8 4-5 9-3 4 1 4 5l5 1q3 2 2 5-2 3-7 3h-13q-7 0-8-3Zm14-8 3-3m-8 18v4m6-4v4" /></g></g>
                </svg>
            </div>
        </div>
    </section>;
}
