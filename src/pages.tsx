import React from 'react';
import { Hero } from './hero';
import { Icon } from './art';
import table from './photos/art-table.svg';
import study from './photos/art-class.svg';
import bench from './photos/art-ai.svg';
import deck from './photos/art-deck.svg';
import house from './photos/art-house.svg';

const delay = (i: number) => ({ transitionDelay: i * 90 + 'ms' });
const Btn = ({ to, children, ghost }: { to: string, children: React.ReactNode, ghost?: boolean }) =>
    <a className={'kid-btn' + (ghost ? ' kid-btn-ghost' : '')} href={'#/' + to}>{children}</a>;

function PageHead({ eyebrow, title, sub }: { eyebrow?: string, title: string, sub?: string }) {
    return <header className="kid-pagehead">
        {eyebrow && <p className="kid-label">{eyebrow}</p>}
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
    </header>;
}

const RIBBON: [string, string][] = [['challah', 'Soulful meals'], ['talk', 'Deep intellectual dialogue'], ['path', 'Guided self-discovery sessions'], ['candles', 'Authentic Hasidic warmth'], ['note', 'Niggunim'], ['deck', 'The Kiddush Deck']];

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
            <p className="kid-lead">Young adults today aren't looking for clichés or superficial answers. Rooted in the spiritual legacy of Ribnitz, Kiddush brings together two distinct worlds: the raw, authentic Hasidic depth of Rabbi Sholom Landau and the cutting-edge intersection of AI, psychology, and Torah led by Mordechai Wachtfogel.</p>
            <p className="kid-lead">Whether you are a student searching for genuine meaning or an organization looking to inspire your community, Kiddush creates spaces where ancient Kabbalistic truth meets modern human psychology.</p>
        </section>

        <section className="kid-sec kid-gray">
            <p className="kid-label">Happening Now in Brooklyn</p>
            <h2>Step Into the Experience.</h2>
            <p className="kid-lead">Join us in Williamsburg for our upcoming launch events—spaces are intentionally kept intimate for deeper connection.</p>
            <div className="kid-cards kid-cols3">
                {[
                    { img: table, badge: 'Launching in 2 Weeks • Limited Spots', title: 'Inaugural Williamsburg Shabbaton', text: 'An immersive, boutique Shabbat experience in the heart of Williamsburg, Brooklyn with Rabbi Sholom Landau. Expect soulful meals, deep intellectual dialogue, guided self-discovery sessions, and authentic Hasidic warmth—powered by The Kiddush Deck.', btn: 'Reserve Your Spot for Shabbat', to: 'register/shabbaton' },
                    { img: study, badge: 'Twice Weekly • Williamsburg', title: 'Bi-Weekly Classes with Rabbi Sholom Landau', text: 'Go beyond the viral clips. Sit down twice a week with Rabbi Sholom Landau for unfiltered lessons in Hasidic thought, Kabbalah, relationships, and uncovering your soul’s true mission (Shlichus).', btn: 'RSVP for Rabbi Landau\'s Classes', to: 'register/landau' },
                    { img: bench, badge: 'Weekly Session • Williamsburg', title: 'AI, Psychology & Torah with Mordechai Wachtfogel', text: 'What can modern artificial intelligence and behavioral psychology teach us about the Jewish soul? Join Mordechai Wachtfogel for a weekly deep dive into human potential, inner mental blocks, and timeless Torah wisdom.', btn: 'Join the Weekly Session', to: 'register/ai' },
                ].map((c, i) => <article key={c.title} className="kid-card kx-reveal" style={delay(i)}>
                    <div className="kid-card-art"><img src={c.img} alt="" /></div>
                    <span className="kid-badge">{c.badge}</span>
                    <h3>{c.title}</h3><p>{c.text}</p>
                    <Btn to={c.to}>{c.btn}</Btn>
                </article>)}
            </div>
        </section>

        <section className="kid-sec">
            <h2>A Voice Resonating Across Generations.</h2>
            <div className="kid-stats">
                {[['400K+', 'Followers', 'Rabbi Sholom Landau’s unfiltered Hasidic teachings reach hundreds of thousands daily across social media.'],
                  ['Featured in', 'The New York Times', 'Recognized for bridging traditional Williamsburg Hasidic life with modern seekers, creators, and thinkers.'],
                  ['Rooted in', 'Ribnitz', 'Built on a heritage of unconditional love, spiritual intensity, and care for every individual.']].map(([big, small, text], i) =>
                    <div key={small} className="kx-reveal" style={delay(i)}>
                        <h3><b>{big}</b> <span>{small}</span></h3><p>{text}</p>
                    </div>)}
            </div>
        </section>

        <section className="kid-sec kid-gray">
            <img className="kid-scene-art kx-reveal" src={house} alt="" />
            <h2>Leading a Campus, Youth Movement, or Outreach Organization?</h2>
            <p className="kid-lead">Partner with Kiddush to bring Rabbi Sholom Landau, Mordechai Wachtfogel, and our signature self-discovery workshops to your community—or bring your group to Brooklyn for a custom-curated Shabbaton.</p>
            <div className="kid-actions"><Btn to="organizations">Explore Organizational Partnerships</Btn></div>
        </section>
    </>;
}

export function Experiences() {
    return <>
        <PageHead title="Designed for Discovery." sub="Intellectual rigor, spiritual depth, and honest conversation—no prior background required." />

        <section className="kid-sec kid-gray" id="shabbatons">
            <div className="kid-split">
                <div className="kid-split-art kx-reveal"><img src={table} alt="Illustration of a Shabbat table with candles, challah and a kiddush cup." /></div>
                <div>
                    <p className="kid-label">The Williamsburg Shabbatons</p>
                    <h2>More Than a Shabbat Meal. A Turning Point.</h2>
                    <p>Our signature Shabbatons in Williamsburg, Brooklyn are crafted for young Jewish adults (ages 18–25) from secular, traditional, and Modern Orthodox backgrounds who crave substance. Hosted alongside Rabbi Sholom Landau, each Shabbat blends traditional Hasidic melodies (Niggunim) and world-class hospitality with structured, facilitated conversations around identity, purpose, and inner growth.</p>
                    <h3>What to Expect:</h3>
                    <ul className="kid-list">
                        <li><Icon name="challah" />Intimate Friday night and Shabbat day meals with Rabbi Sholom Landau.</li>
                        <li><Icon name="deck" />Guided self-discovery discussions using The Kiddush Deck.</li>
                        <li><Icon name="candles" />Authentic Williamsburg atmosphere and welcoming community.</li>
                    </ul>
                    <Btn to="register/shabbaton">Apply for the Next Shabbaton</Btn>
                </div>
            </div>
        </section>

        <section className="kid-sec" id="classes">
            <h2>Weekly Classes in Williamsburg</h2>
            <div className="kid-cards kid-cols2">
                <article className="kid-card kx-reveal">
                    <div className="kid-card-art"><img src={study} alt="" /></div>
                    <h3>Rabbi Sholom Landau — Hasidic Wisdom &amp; Soul Purpose (2x Weekly)</h3>
                    <p>Direct, heartfelt teachings rooted in the Baal Shem Tov, Kabbalah, and the Ribnitzer tradition. Learn how to navigate modern life, build meaningful relationships, and connect with your inner spiritual compass.</p>
                </article>
                <article className="kid-card kx-reveal" style={delay(1)}>
                    <div className="kid-card-art"><img src={bench} alt="" /></div>
                    <h3>Mordechai Wachtfogel — AI, Psychology &amp; Torah (Weekly)</h3>
                    <p>An interactive exploration of how emerging technology and psychological science illuminate ancient Jewish wisdom—helping you recognize subconscious patterns and unlock your full potential.</p>
                </article>
            </div>
            <div className="kid-actions"><Btn to="register/classes">Register for Weekly Classes</Btn></div>
        </section>

        <section className="kid-sec kid-gray" id="deck">
            <div className="kid-split kid-split-flip">
                <div className="kid-split-art kx-reveal"><img src={deck} alt="Illustration of a fanned deck of conversation cards." /></div>
                <div>
                    <span className="kid-badge">Coming Soon • Signature Tool</span>
                    <h2>The Kiddush Deck: Conversations That Actually Matter.</h2>
                    <p>Inspired by the timeless teachings of Ribnitz, The Kiddush Deck is a curated card deck of profound, thought-provoking questions designed for Shabbat tables and personal growth workshops. Built to replace surface-level small talk with real connection, each card guides participants through honest reflection on purpose, values, emotional blocks, and spiritual identity.</p>
                    <Btn to="register/deck">Inquire About Decks for Your Group</Btn>
                </div>
            </div>
        </section>
    </>;
}

export function Organizations() {
    const menu = [
        ['talk', 'Keynote & Farbrengen with Rabbi Sholom Landau', 'Live talk, Q&A, or intimate Farbrengen at your campus, retreat, or annual event.', 'Finding your soul’s mission, faith in a noisy world, and timeless Hasidic stories that leave a lasting mark.'],
        ['candles', 'Co-Hosted Williamsburg Shabbaton', 'Full weekend hosting in Williamsburg, Brooklyn for your student group or cohort.', 'Immerse your participants in an unforgettable Shabbat with Rabbi Sholom Landau, featuring gourmet Shabbat meals, spiritual atmosphere, and facilitated self-discovery sessions.'],
        ['spark', 'Interactive Seminar: AI, Psychology & Torah (Led by Mordechai Wachtfogel)', '60–90 minute campus lecture or breakout workshop.', 'How artificial intelligence and modern behavioral science decode human behavior—and how Torah wisdom has mapped the human psyche for millennia.'],
        ['deck', 'Workshop: Jewish Personal Growth & The Kiddush Deck (Led by Mordechai Wachtfogel)', 'Facilitated small-to-medium group workshop.', 'Using The Kiddush Deck and structured Jewish personal development frameworks to help young adults clarify their values, overcome inner blocks, and build deeper peer connections.'],
    ];
    return <>
        <PageHead eyebrow="FOR KIRUV DIRECTORS, CAMPUS LEADERS & COMMUNITY ORGANIZERS" title="Partner With Kiddush to Inspire the Next Generation." sub="Give your students and young professionals access to one of today’s most compelling Hasidic voices alongside cutting-edge personal growth workshops." />
        <img className="kid-scene-art kid-scene-head" src={house} alt="" />

        <section className="kid-sec kid-gray">
            <h2>Why Organizations Work With Us</h2>
            <div className="kid-cards kid-cols3">
                {[['spark', 'Proven Magnetism', 'Rabbi Sholom Landau’s authenticity effortlessly draws young adults from every background—turning passive attendees into engaged participants.'],
                  ['talk', 'Intellectually Credible', 'We speak the language of today’s 18–25-year-olds, integrating behavioral psychology, AI, and deep Kabbalistic philosophy without preaching.'],
                  ['path', 'Seamless Execution', 'Whether we travel to your campus or host your cohort in Brooklyn, we deliver high-impact, turnkey programming tailored to your group.']].map(([icon, title, text], i) =>
                    <article key={title} className="kid-card kx-reveal" style={delay(i)}>
                        <Icon name={icon} className="kid-icon-lg" /><h3>{title}</h3><p>{text}</p>
                    </article>)}
            </div>
        </section>

        <section className="kid-sec">
            <h2>Collaboration Menu (4 Ways to Partner)</h2>
            <ol className="kid-menu-list">
                {menu.map(([icon, title, format, focus], i) => <li key={title} className="kx-reveal">
                    <Icon name={icon} className="kid-icon-lg" />
                    <div>
                        <h3><span>{i + 1}.</span> {title}</h3>
                        <p><b>Format:</b> {format}</p>
                        <p><b>Focus:</b> {focus}</p>
                    </div>
                </li>)}
            </ol>
        </section>

        <section className="kid-sec kid-gray">
            <h2>Let’s Build Something Meaningful Together.</h2>
            <p className="kid-lead">Tell us about your community, upcoming semester, or retreat dates, and our team will reach out within 24 hours.</p>
            <div className="kid-actions"><Btn to="register/org">Schedule a Partnership Call</Btn></div>
        </section>
    </>;
}

export function Leadership() {
    return <>
        <PageHead title="Grounded in Heritage. Built for Today." />

        <section className="kid-sec kid-gray">
            <Icon name="candles" className="kid-icon-lg" />
            <p className="kid-label">The Ribnitz Heritage</p>
            <h2>Under the Spiritual Legacy of Ribnitz</h2>
            <p className="kid-lead">Kiddush operates under the umbrella of Ribnitz in Williamsburg, Brooklyn. Inspired by a tradition defined by boundless love for every Jew, unwavering faith, and deep spiritual devotion, Ribnitz serves as our anchor—ensuring that every class, Shabbaton, and workshop carries genuine warmth and authenticity.</p>
        </section>

        <section className="kid-sec">
            <h2>Leadership Profiles</h2>
            <div className="kid-cards kid-cols2">
                <article className="kid-card kid-person kx-reveal">
                    <div className="kid-avatar" aria-hidden="true">SL</div>
                    <h3>Rabbi Sholom Landau — Spiritual Leader &amp; Mentor</h3>
                    <p>Raised in a traditional Hasidic family and serving as a Rosh Yeshiva and Dayan in Williamsburg, Rabbi Sholom Landau has become an extraordinary bridge between worlds. What began as candid reflections shared online has grown into a global community of over 400,000 followers on Instagram—attracting entrepreneurs, students, and young seekers from every walk of life, and earning a feature profile in The New York Times. Through Kiddush, Rabbi Landau opens his doors in Brooklyn and travels to communities nationwide to share practical, soul-awakening Hasidic wisdom.</p>
                </article>
                <article className="kid-card kid-person kx-reveal" style={delay(1)}>
                    <div className="kid-avatar" aria-hidden="true">MW</div>
                    <h3>Mordechai Wachtfogel — Founder &amp; Director</h3>
                    <p>Mordechai Wachtfogel is the CEO of Binat HaLev, an AI-driven personality diagnostics company, and a seasoned speaker on the intersection of technology, psychology, and human potential. At Kiddush, Mordechai directs organizational partnerships, strategic programming, and experiential workshops—translating deep Torah and Kabbalistic concepts into clear, actionable frameworks for personal growth in the age of AI.</p>
                </article>
            </div>
        </section>
    </>;
}

export function Support() {
    return <>
        <PageHead title="Fuel a Movement of Meaning." sub="Kiddush is a grassroots initiative powered by visionary partners who believe young Jewish adults deserve depth, authenticity, and real connection." />

        <section className="kid-sec kid-gray">
            <Icon name="cup" className="kid-icon-lg" />
            <h2>Where Your Support Goes</h2>
            <p className="kid-lead"><b>100% Impact-Driven:</b> Your contribution directly subsidizes Shabbaton spots for students, funds weekly classes in Williamsburg, enables campus outreach across the U.S., and supports the printing and distribution of The Kiddush Deck.</p>
        </section>

        <section className="kid-sec">
            <h2>Sponsorship Opportunities</h2>
            <div className="kid-cards kid-cols4">
                {[['challah', 'Shabbaton Table Sponsor', 'Help host young adults for an unforgettable Shabbat experience in Williamsburg.'],
                  ['talk', 'Weekly Class Sponsor', 'Dedicate a week of Torah, Hasidic wisdom, and AI & Psychology classes in Brooklyn.'],
                  ['deck', 'Campus Outreach & Deck Sponsor', 'Sponsor a visiting workshop or a print run of The Kiddush Deck for campus organizations.'],
                  ['path', 'Founding Pillar', 'Partner with us at the ground level to scale Kiddush’s reach across North America.']].map(([icon, title, text], i) =>
                    <article key={title} className="kid-card kx-reveal" style={delay(i)}>
                        <Icon name={icon} className="kid-icon-lg" /><h3>{title}</h3><p>{text}</p>
                    </article>)}
            </div>
            <div className="kid-actions"><Btn to="register/sponsor">Partner Financially With Kiddush</Btn></div>
        </section>
    </>;
}
