import React from 'react';
import { Hero } from './hero';
import { Icon } from './art';
import { art, ArtName } from './drawings';

const url = Object.fromEntries(Object.entries(art).map(([k, v]) => [k, 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(v)])) as Record<ArtName, string>;
const delay = (i: number) => ({ transitionDelay: i * 90 + 'ms' });

export const Pic = ({ k, className, alt = '' }: { k: ArtName, className?: string, alt?: string }) =>
    <img className={className} src={url[k]} alt={alt} />;

/* drawings with handwritten labels are inlined so the label font applies */
const Scene = ({ k, label, className = '' }: { k: ArtName, label: string, className?: string }) =>
    <figure className={'kid-drawing ' + className} role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: art[k] }} />;

const Btn = ({ to, children }: { to: string, children: React.ReactNode }) =>
    <a className="kid-btn" href={'#/' + to}>{children}</a>;

export const Round = ({ k, white }: { k: ArtName, white?: boolean }) =>
    <span className={'kid-circle' + (white ? ' kid-circle-white' : '')}><Pic k={k} /></span>;

/* top of every inner page: big serif headline, one line, pink button, then the page's drawing */
function PageTop({ eyebrow, title, sub, btn, link, art: k }: { eyebrow?: string, title: string, sub?: string, btn: [string, string], link?: [string, string], art: ArtName }) {
    return <header className="kid-top">
        <div className="kid-top-copy">
            {eyebrow && <p className="kid-label">{eyebrow}</p>}
            <h1>{title}</h1>
            {sub && <p className="kid-top-sub">{sub}</p>}
            <Btn to={btn[1]}>{btn[0]}</Btn>
            {link && <a className="kid-textlink" href={'#/' + link[1]}>{link[0]}</a>}
        </div>
        {k.startsWith('scene-') ? <Scene k={k} className="kid-top-scene" label="Drawing: a stack of old seforim and a candle, grounded in heritage, beside a laptop and a phone, built for today." /> : <Pic className="kid-top-art" k={k} />}
    </header>;
}

/* drawings in soft circles with a short title and line */
const Circles = ({ items }: { items: [ArtName, string, string][] }) =>
    <div className="kid-circles">
        {items.map(([k, title, text], i) => <div key={text} className="kx-reveal" style={delay(i)}>
            <Round k={k} />{title && <h3>{title}</h3>}<p>{text}</p>
        </div>)}
    </div>;

const RIBBON: [string, string][] = [['challah', 'Soulful meals'], ['talk', 'Deep intellectual dialogue'], ['path', 'Guided self-discovery sessions'], ['candles', 'Authentic Chasidic warmth'], ['note', 'Niggunim'], ['deck', 'The Kiddush Deck']];

export function Home({ paused, onPause }: { paused: boolean, onPause: () => void }) {
    const label = paused ? 'Play animation' : 'Pause animation';
    return <>
        <Hero />
        <section className="kid-band" aria-label="Moments of Shabbat">
            <div className="kid-loop" aria-hidden="true"><div className="kid-loop-track">
                {[0, 1].map(i => <div key={i} className="kid-loop-group">{RIBBON.map(([icon, text]) => <span key={text}><Icon name={icon} />{text}</span>)}</div>)}
            </div></div>
            <button type="button" className="kid-motion" onClick={onPause} aria-label={label} title={label}>
                {paused ? <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 9 6-9 6Z" fill="currentColor" /></svg> : <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5v10m6-10v10" fill="none" stroke="currentColor" strokeWidth="2" /></svg>}
            </button>
        </section>

        <section className="kid-sec">
            <p className="kid-label">Soulful Depth. Intellectual Clarity.</p>
            <h2>Real Questions. Unfiltered Wisdom.</h2>
            <p className="kid-lead">Young adults today aren't looking for clichés or superficial answers. Rooted in the spiritual legacy of Ribnitz, Kiddush brings together two distinct worlds: the raw, authentic Chasidic depth of Rabbi Sholom Landau and the cutting-edge intersection of AI, psychology, and Torah led by Mordechai Wachtfogel.</p>
            <p className="kid-lead">Whether you are a student searching for genuine meaning or an organization looking to inspire your community, Kiddush creates spaces where ancient Kabbalistic truth meets modern human psychology.</p>
            <Scene k="scene-worlds" className="kx-reveal" label="Drawing: an open sefer, ancient Kabbalistic truth, with Rabbi Sholom Landau, joined to a laptop showing a mind, modern human psychology, with Mordechai Wachtfogel." />
        </section>

        <section className="kid-sec kid-gray">
            <p className="kid-label">Happening Now in Brooklyn</p>
            <h2>Step Into the Experience.</h2>
            <p className="kid-lead">Join us in Williamsburg for our upcoming launch events—spaces are intentionally kept intimate for deeper connection.</p>
            <div className="kid-products kid-cols3">
                {([
                    ['card-shabbat', 'Launching in 2 Weeks • Limited Spots', 'Inaugural Williamsburg Shabbaton', 'An immersive, boutique Shabbat experience in the heart of Williamsburg, Brooklyn with Rabbi Sholom Landau. Expect soulful meals, deep intellectual dialogue, guided self-discovery sessions, and authentic Chasidic warmth—powered by The Kiddush Deck.', 'Reserve Your Spot for Shabbat', 'register/shabbaton'],
                    ['card-landau', 'Twice Weekly • Williamsburg', 'Bi-Weekly Classes with Rabbi Sholom Landau', 'Go beyond the viral clips. Sit down twice a week with Rabbi Sholom Landau for unfiltered lessons in Chasidic thought, Kabbalah, relationships, and uncovering your soul’s true mission (Shlichus).', 'RSVP for Rabbi Landau\'s Classes', 'register/landau'],
                    ['card-ai', 'Weekly Session • Williamsburg', 'AI, Psychology & Torah with Mordechai Wachtfogel', 'What can modern artificial intelligence and behavioral psychology teach us about the Jewish soul? Join Mordechai Wachtfogel for a weekly deep dive into human potential, inner mental blocks, and timeless Torah wisdom.', 'Join the Weekly Session', 'register/ai'],
                ] as [ArtName, string, string, string, string, string][]).map(([k, badge, title, text, btn, to], i) =>
                    <article key={title} className="kid-product kx-reveal" style={delay(i)}>
                        <div className="kid-product-art"><Pic k={k} /></div>
                        <h3>{title}</h3>
                        <p className="kid-price">{badge}</p>
                        <p>{text}</p>
                        <Btn to={to}>{btn}</Btn>
                    </article>)}
            </div>
        </section>

        <section className="kid-sec">
            <h2>A Voice Resonating Across Generations.</h2>
            <div className="kid-circles kid-stats">
                {([['ic-phone', '400K+', 'Followers', 'Rabbi Sholom Landau’s unfiltered Chasidic teachings reach hundreds of thousands daily across social media.'],
                  ['ic-paper', 'Featured in', 'The New York Times', 'Recognized for bridging traditional Williamsburg Chasidic life with modern seekers, creators, and thinkers.'],
                  ['ic-roots', 'Rooted in', 'Ribnitz', 'Built on a heritage of unconditional love, spiritual intensity, and care for every individual.']] as [ArtName, string, string, string][]).map(([k, big, small, text], i) =>
                    <div key={small} className="kx-reveal" style={delay(i)}>
                        <Round k={k} />
                        <h3><b>{big}</b> {small}</h3><p>{text}</p>
                    </div>)}
            </div>
        </section>

        <section className="kid-sec kid-gray">
            <h2>Leading a Campus, Youth Movement, or Outreach Organization?</h2>
            <p className="kid-lead">Partner with Kiddush to bring Rabbi Sholom Landau, Mordechai Wachtfogel, and our signature self-discovery workshops to your community—or bring your group to Brooklyn for a custom-curated Shabbaton.</p>
            <div className="kid-actions"><Btn to="organizations">Explore Organizational Partnerships</Btn></div>
            <Scene k="scene-partner" className="kx-reveal" label="Drawing: a podium and a workshop easel for talks and workshops on your campus, or a Shabbat table set for your group in Brooklyn." />
        </section>
    </>;
}

export function Experiences() {
    return <>
        <PageTop title="Designed for Discovery." sub="Intellectual rigor, spiritual depth, and honest conversation—no prior background required."
            btn={['Apply for the Next Shabbaton', 'register/shabbaton']} link={['Weekly Classes in Williamsburg', 'experiences/classes']} art="top-experiences" />

        <section className="kid-sec kid-gray" id="shabbatons">
            <p className="kid-label">The Williamsburg Shabbatons</p>
            <h2>More Than a Shabbat Meal. A Turning Point.</h2>
            <p className="kid-lead">Our signature Shabbatons in Williamsburg, Brooklyn are crafted for young Jewish adults (ages 18–25) from secular, traditional, and Modern Orthodox backgrounds who crave substance. Hosted alongside Rabbi Sholom Landau, each Shabbat blends traditional Chasidic melodies (Niggunim) and world-class hospitality with structured, facilitated conversations around identity, purpose, and inner growth.</p>
            <Scene k="scene-shabbat" className="kx-reveal" label="Drawing of a Shabbat table: Niggunim above it, world-class hospitality on it, and cards for facilitated conversations." />
            <h3 className="kid-subhead">What to Expect:</h3>
            <Circles items={[['ic-meal', '', 'Intimate Friday night and Shabbat day meals with Rabbi Sholom Landau.'],
                ['ic-deck', '', 'Guided self-discovery discussions using The Kiddush Deck.'],
                ['ic-brownstone', '', 'Authentic Williamsburg atmosphere and welcoming community.']]} />
            <div className="kid-actions"><Btn to="register/shabbaton">Apply for the Next Shabbaton</Btn></div>
        </section>

        <section className="kid-sec" id="classes">
            <h2>Weekly Classes in Williamsburg</h2>
            <div className="kid-products kid-cols2">
                <article className="kid-product kx-reveal">
                    <div className="kid-product-art"><Pic k="card-landau" /></div>
                    <h3>Rabbi Sholom Landau — Chasidic Wisdom &amp; Soul Purpose (2x Weekly)</h3>
                    <p>Direct, heartfelt teachings rooted in the Baal Shem Tov, Kabbalah, and the Ribnitzer tradition. Learn how to navigate modern life, build meaningful relationships, and connect with your inner spiritual compass.</p>
                </article>
                <article className="kid-product kx-reveal" style={delay(1)}>
                    <div className="kid-product-art"><Pic k="card-ai" /></div>
                    <h3>Mordechai Wachtfogel — AI, Psychology &amp; Torah (Weekly)</h3>
                    <p>An interactive exploration of how emerging technology and psychological science illuminate ancient Jewish wisdom—helping you recognize subconscious patterns and unlock your full potential.</p>
                </article>
            </div>
            <div className="kid-actions"><Btn to="register/classes">Register for Weekly Classes</Btn></div>
        </section>

        <section className="kid-sec kid-gray" id="deck">
            <div className="kid-split">
                <div>
                    <p className="kid-label">Coming Soon • Signature Tool</p>
                    <h2>The Kiddush Deck: Conversations That Actually Matter.</h2>
                    <p>Inspired by the timeless teachings of Ribnitz, The Kiddush Deck is a curated card deck of profound, thought-provoking questions designed for Shabbat tables and personal growth workshops. Built to replace surface-level small talk with real connection, each card guides participants through honest reflection on purpose, values, emotional blocks, and spiritual identity.</p>
                    <Btn to="register/deck">Inquire About Decks for Your Group</Btn>
                </div>
                <Scene k="scene-deck" className="kx-reveal" label="Drawing of four cards: purpose, values, emotional blocks and spiritual identity." />
            </div>
        </section>
    </>;
}

export function Organizations() {
    const menu: [ArtName, string, string, string][] = [
        ['ic-mic', 'Keynote & Farbrengen with Rabbi Sholom Landau', 'Live talk, Q&A, or intimate Farbrengen at your campus, retreat, or annual event.', 'Finding your soul’s mission, faith in a noisy world, and timeless Chasidic stories that leave a lasting mark.'],
        ['ic-candles', 'Co-Hosted Williamsburg Shabbaton', 'Full weekend hosting in Williamsburg, Brooklyn for your student group or cohort.', 'Immerse your participants in an unforgettable Shabbat with Rabbi Sholom Landau, featuring gourmet Shabbat meals, spiritual atmosphere, and facilitated self-discovery sessions.'],
        ['ic-laptop', 'Interactive Seminar: AI, Psychology & Torah (Led by Mordechai Wachtfogel)', '60–90 minute campus lecture or breakout workshop.', 'How artificial intelligence and modern behavioral science decode human behavior—and how Torah wisdom has mapped the human psyche for millennia.'],
        ['ic-deck', 'Workshop: Jewish Personal Growth & The Kiddush Deck (Led by Mordechai Wachtfogel)', 'Facilitated small-to-medium group workshop.', 'Using The Kiddush Deck and structured Jewish personal development frameworks to help young adults clarify their values, overcome inner blocks, and build deeper peer connections.'],
    ];
    return <>
        <PageTop eyebrow="FOR KIRUV DIRECTORS, CAMPUS LEADERS & COMMUNITY ORGANIZERS" title="Partner With Kiddush to Inspire the Next Generation." sub="Give your students and young professionals access to one of today’s most compelling Chasidic voices alongside cutting-edge personal growth workshops."
            btn={['Schedule a Partnership Call', 'register/org']} link={['Collaboration Menu (4 Ways to Partner)', 'organizations/menu']} art="top-organizations" />

        <section className="kid-sec kid-gray">
            <h2>Why Organizations Work With Us</h2>
            <Circles items={[['ic-magnet', 'Proven Magnetism', 'Rabbi Sholom Landau’s authenticity effortlessly draws young adults from every background—turning passive attendees into engaged participants.'],
                ['ic-cap', 'Intellectually Credible', 'We speak the language of today’s 18–25-year-olds, integrating behavioral psychology, AI, and deep Kabbalistic philosophy without preaching.'],
                ['ic-check', 'Seamless Execution', 'Whether we travel to your campus or host your cohort in Brooklyn, we deliver high-impact, turnkey programming tailored to your group.']]} />
        </section>

        <section className="kid-sec" id="menu">
            <h2>Collaboration Menu (4 Ways to Partner)</h2>
            <ol className="kid-menu-cards">
                {menu.map(([k, title, format, focus], i) => <li key={title} className="kx-reveal" style={delay(i % 2)}>
                    <Round k={k} />
                    <div>
                        <h3><span>{i + 1}.</span> {title}</h3>
                        <p><b>Format:</b> {format}</p>
                        <p><b>Focus:</b> {focus}</p>
                    </div>
                </li>)}
            </ol>
        </section>

        <section className="kid-sec kid-gray">
            <Round k="ic-clock" white />
            <h2>Let’s Build Something Meaningful Together.</h2>
            <p className="kid-lead">Tell us about your community, upcoming semester, or retreat dates, and our team will reach out within 24 hours.</p>
            <div className="kid-actions"><Btn to="register/org">Schedule a Partnership Call</Btn></div>
        </section>
    </>;
}

export function Leadership() {
    return <>
        <PageTop title="Grounded in Heritage. Built for Today." btn={['Register / Partner', 'register']} link={['Leadership Profiles', 'leadership/profiles']} art="scene-heritage" />

        <section className="kid-sec kid-gray">
            <Round k="ic-anchor" white />
            <p className="kid-label">The Ribnitz Heritage</p>
            <h2>Under the Spiritual Legacy of Ribnitz</h2>
            <p className="kid-lead">Kiddush operates under the umbrella of Ribnitz in Williamsburg, Brooklyn. Inspired by a tradition defined by boundless love for every Jew, unwavering faith, and deep spiritual devotion, Ribnitz serves as our anchor—ensuring that every class, Shabbaton, and workshop carries genuine warmth and authenticity.</p>
        </section>

        <section className="kid-sec" id="profiles">
            <h2>Leadership Profiles</h2>
            <div className="kid-people">
                <article className="kid-person kx-reveal">
                    <div className="kid-who"><Round k="ic-shtender" />
                        <h3>Rabbi Sholom Landau <small>Spiritual Leader &amp; Mentor</small></h3></div>
                    <p>Raised in a traditional Chasidic family and serving as a Rosh Yeshiva and Dayan in Williamsburg, Rabbi Sholom Landau has become an extraordinary bridge between worlds. What began as candid reflections shared online has grown into a global community of over 400,000 followers on Instagram—attracting entrepreneurs, students, and young seekers from every walk of life, and earning a feature profile in The New York Times. Through Kiddush, Rabbi Landau opens his doors in Brooklyn and travels to communities nationwide to share practical, soul-awakening Chasidic wisdom.</p>
                </article>
                <article className="kid-person kx-reveal" style={delay(1)}>
                    <div className="kid-who"><Round k="ic-laptop" />
                        <h3>Mordechai Wachtfogel <small>Founder &amp; Director</small></h3></div>
                    <p>Mordechai Wachtfogel is the CEO of Binat HaLev, an AI-driven personality diagnostics company, and a seasoned speaker on the intersection of technology, psychology, and human potential. At Kiddush, Mordechai directs organizational partnerships, strategic programming, and experiential workshops—translating deep Torah and Kabbalistic concepts into clear, actionable frameworks for personal growth in the age of AI.</p>
                </article>
            </div>
        </section>
    </>;
}

export function Support() {
    return <>
        <PageTop title="Fuel a Movement of Meaning." sub="Kiddush is a grassroots initiative powered by visionary partners who believe young Jewish adults deserve depth, authenticity, and real connection."
            btn={['Partner Financially With Kiddush', 'register/sponsor']} link={['Where Your Support Goes', 'support/goes']} art="top-support" />

        <section className="kid-sec kid-gray" id="goes">
            <h2>Where Your Support Goes</h2>
            <p className="kid-lead"><b>100% Impact-Driven:</b> Your contribution directly subsidizes Shabbaton spots for students, funds weekly classes in Williamsburg, enables campus outreach across the U.S., and supports the printing and distribution of The Kiddush Deck.</p>
            <ul className="kid-flow">
                {([['ic-seat', 'Shabbaton spots for students'], ['ic-shtender', 'Weekly classes in Williamsburg'], ['ic-map', 'Campus outreach across the U.S.'], ['ic-printer', 'Printing The Kiddush Deck']] as [ArtName, string][]).map(([k, text], i) =>
                    <li key={text} className="kx-reveal" style={delay(i)}><Round k={k} white /><b>{text}</b></li>)}
            </ul>
        </section>

        <section className="kid-sec">
            <h2>Sponsorship Opportunities</h2>
            <div className="kid-products kid-cols4 kid-small">
                {([['ic-candles', 'Shabbaton Table Sponsor', 'Help host young adults for an unforgettable Shabbat experience in Williamsburg.'],
                  ['ic-calendar', 'Weekly Class Sponsor', 'Dedicate a week of Torah, Chasidic wisdom, and AI & Psychology classes in Brooklyn.'],
                  ['ic-map', 'Campus Outreach & Deck Sponsor', 'Sponsor a visiting workshop or a print run of The Kiddush Deck for campus organizations.'],
                  ['ic-pillar', 'Founding Pillar', 'Partner with us at the ground level to scale Kiddush’s reach across North America.']] as [ArtName, string, string][]).map(([k, title, text], i) =>
                    <article key={title} className="kid-product kx-reveal" style={delay(i)}>
                        <Round k={k} /><h3>{title}</h3><p>{text}</p>
                    </article>)}
            </div>
            <div className="kid-actions"><Btn to="register/sponsor">Partner Financially With Kiddush</Btn></div>
        </section>
    </>;
}
