import React, { useEffect, useState } from 'react';
import { Home, Experiences, Organizations, Leadership, Support } from './pages';
import { Register } from './forms';

const NAV: [string, string][] = [
    ['', 'Home'],
    ['experiences', 'Experiences & Classes'],
    ['organizations', 'For Organizations'],
    ['leadership', 'Leadership & Roots'],
    ['support', 'Support Kiddush'],
];

/* hash routes: #/page or #/page/part — works on GitHub Pages with no server rules */
const parse = () => location.hash.replace(/^#\/?/, '').split('/');

export function App() {
    const [[page = '', part = ''], setRoute] = useState(parse);
    const [menu, setMenu] = useState(false);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        const change = () => { setRoute(parse()); setMenu(false); };
        addEventListener('hashchange', change);
        return () => removeEventListener('hashchange', change);
    }, []);

    useEffect(() => {
        const target = page !== 'register' && part ? document.getElementById(part) : null;
        if (target) target.scrollIntoView(); else scrollTo(0, 0);
        const label = page === 'register' ? 'Register / Partner' : NAV.find(n => n[0] === page)?.[1];
        document.title = !label || label === 'Home' ? 'Kiddush — Ancient Hasidic Wisdom. Modern Self-Discovery.' : label + ' — Kiddush';
    }, [page, part]);

    useEffect(() => {
        const items = document.querySelectorAll('.kx-reveal:not(.kx-in)');
        const io = new IntersectionObserver(es => es.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('kx-in'); io.unobserve(e.target); }
        }), { threshold: .12 });
        items.forEach(i => io.observe(i));
        return () => io.disconnect();
    }, [page, part]);

    const view = page === 'experiences' ? <Experiences />
        : page === 'organizations' ? <Organizations />
        : page === 'leadership' ? <Leadership />
        : page === 'support' ? <Support />
        : page === 'register' ? <Register key={part} topic={part} />
        : <Home paused={paused} onPause={() => setPaused(!paused)} />;

    return <div className="kid-page" data-paused={paused}>
        <header className="kid-nav">
            <a className="kid-brand" href="#/" aria-label="Kiddush, home">kiddush<i aria-hidden="true">.</i></a>
            <button type="button" className="kid-burger" aria-expanded={menu} aria-controls="kid-menu" onClick={() => setMenu(!menu)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={menu ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} /></svg>
                <span className="kid-sr">Menu</span>
            </button>
            <nav id="kid-menu" className="kid-menu" data-open={menu} aria-label="Main navigation">
                {NAV.map(([slug, label]) => <a key={slug} href={'#/' + slug} className="kid-navlink" aria-current={slug === page ? 'page' : undefined}>{label}</a>)}
                <a className="kid-btn kid-btn-small" href="#/register">Register / Partner</a>
            </nav>
        </header>
        <main>{view}</main>
        <footer className="kid-footer">
            <p className="kid-footer-tag">Kiddush — Ancient Hasidic Wisdom. Modern Self-Discovery.</p>
            <p>Based in Williamsburg, Brooklyn. Operating under the spiritual heritage of Ribnitz.</p>
            <nav aria-label="Quick links">
                <a href="#/register/shabbaton">Inaugural Shabbaton</a>
                <a href="#/experiences/classes">Weekly Classes</a>
                <a href="#/organizations">Partner With Us</a>
                <a href="#/experiences/deck">The Kiddush Deck</a>
                <a href="#/support">Support Our Mission</a>
            </nav>
            <p>Contact: Williamsburg, Brooklyn, NY</p>
            <p className="kid-copy">© 2026 Kiddush. All rights reserved.</p>
        </footer>
    </div>;
}
