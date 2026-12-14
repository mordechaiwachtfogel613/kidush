import React, { useEffect, useRef } from 'react';
import self from './photos/card-self.png';
import path from './photos/card-path.png';
import talk from './photos/card-talk.png';
import faith from './photos/card-faith.png';
import dinner from './photos/kidush-preview.png';

type Pair = [string, string];
export type SectionsCopy = {
    cardsTitle: string, cardsIntro: string, cards: Pair[],
    flowTitle: string, flowIntro: string, flow: [string, string, string][],
    mixTitle: string, mixIntro: string, mix: Pair[], mixAlt: string,
    askTitle: string, askIntro: string, ask: string[],
};

export const sectionsHe: SectionsCopy = {
    cardsTitle: 'מסע אחד, ארבעה שערים', cardsIntro: 'שבת שלמה לגלות מי אתם, ולאן אתם צומחים.',
    cards: [['הכוחות שלי', 'לזהות את מה שמייחד אתכם ולתת לו מקום.'], ['הכיוון שלי', 'לימודים, קריירה ושליחות, מתוך בחירה.'], ['הקשרים שלי', 'להקשיב, להיפתח ולבנות חברות אמיתית.'], ['האמונה שלי', 'תורה שמדברת אל החיים שלכם.']],
    flowTitle: 'כך נראית שבת של צמיחה', flowIntro: 'קצב רגוע, ובכל חלק של השבת צעד נוסף פנימה.',
    flow: [['ליל שבת', 'מגיעים ונושמים', 'קבלת שבת בשירה, סעודה והיכרות מסביב לשולחן.'], ['שבת בבוקר', 'לומדים ושואלים', 'תפילה, ושיעור שפותח את השאלות הגדולות.'], ['שבת אחר הצהריים', 'פוגשים את עצמכם', 'סדנה בקבוצות קטנות וזמן אישי לכתיבה ולמחשבה.'], ['מוצאי שבת', 'לוקחים הביתה', 'הבדלה, וצעד אחד ברור לשבוע שמתחיל.']],
    mixTitle: 'מה נכנס לשבת', mixIntro: 'ארבעה מרכיבים, שולחן אחד.',
    mix: [['תורה', 'שמדברת אל החיים'], ['שיחה', 'כנה ובגובה העיניים'], ['שקט', 'זמן לעצמכם'], ['ניגון', 'שמחבר את כולם']], mixAlt: 'איור של שניים משוחחים סביב שולחן שבת עם חלה ונרות.',
    askTitle: 'שאלות שתיקחו איתכם', askIntro: 'השאלות הטובות ממשיכות ללוות גם אחרי ההבדלה.',
    ask: ['מה נותן לי חיים?', 'במה אני טוב באמת?', 'איזה אדם אני רוצה להיות?', 'איפה אני בתפילה שלי?', 'ממה אני מפחד?', 'מה השליחות שלי?'],
};

export const sectionsEn: SectionsCopy = {
    cardsTitle: 'One journey, four gates', cardsIntro: 'A whole Shabbat to discover who you are and where you’re growing.',
    cards: [['My strengths', 'Notice what makes you you, and give it room.'], ['My direction', 'Studies, career and purpose, chosen on purpose.'], ['My relationships', 'Listen, open up and build real friendship.'], ['My emunah', 'Torah that speaks to your own life.']],
    flowTitle: 'A Shabbat built for growth', flowIntro: 'An unhurried rhythm, one step deeper with each part of the day.',
    flow: [['Friday night', 'Arrive and breathe', 'Singing in Shabbat, dinner and meeting around the table.'], ['Shabbat morning', 'Learn and ask', 'Davening, then a shiur that opens the big questions.'], ['Shabbat afternoon', 'Meet yourself', 'A small-group workshop and quiet time to write and think.'], ['Motzaei Shabbat', 'Take it home', 'Havdalah, and one clear step for the week ahead.']],
    mixTitle: 'What goes into the Shabbat', mixIntro: 'Four ingredients, one table.',
    mix: [['Torah', 'that speaks to life'], ['Conversation', 'honest and eye to eye'], ['Quiet', 'time that’s yours'], ['Niggun', 'that brings everyone in']], mixAlt: 'Illustration of two people talking over a Shabbat table with challah and candles.',
    askTitle: 'Questions you’ll take with you', askIntro: 'Good questions keep you company long after Havdalah.',
    ask: ['What gives me life?', 'What am I truly good at?', 'Who do I want to become?', 'Where am I in my davening?', 'What holds me back?', 'What is my shlichus?'],
};

/* small pink "life" accents over each card drawing, in the drawing's own 200x200 space */
const accents = [
    <><path d="M50 42l-9-8M60 33l-3-12" className="kx-draw"/></>,
    <><path d="M140 26l0-12M158 33l9-9M165 51l12-1" className="kx-draw"/></>,
    <><path d="M96 54l-3-12M105 54l4-12" className="kx-draw"/></>,
    <><path d="M129 47l10-9M135 57l13-4M121 41l3-12" className="kx-draw"/></>,
];

export function Sections({ copy }: { copy: SectionsCopy }) {
    const root = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const items = root.current?.querySelectorAll('.kx-reveal');
        if (!items) return;
        const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('kx-in'); io.unobserve(e.target); } }), { threshold: .18 });
        items.forEach(i => io.observe(i));
        return () => io.disconnect();
    }, [copy]);

    return <div ref={root}>
        <section className="kx-cards-sec" aria-labelledby="kx-cards-title">
            <h2 id="kx-cards-title">{copy.cardsTitle}</h2><p className="kx-intro">{copy.cardsIntro}</p>
            <div className="kx-cards">{[self, path, talk, faith].map((src, i) => <article key={i} className="kx-card kx-reveal" style={{ transitionDelay: i * 90 + 'ms' }}>
                <div className="kx-art"><img src={src} alt=""/><svg viewBox="0 0 200 200" aria-hidden="true">{accents[i]}</svg></div>
                <h3>{copy.cards[i][0]}</h3><p>{copy.cards[i][1]}</p>
            </article>)}</div>
        </section>

        <section className="kx-flow-sec" aria-labelledby="kx-flow-title">
            <h2 id="kx-flow-title">{copy.flowTitle}</h2><p className="kx-intro">{copy.flowIntro}</p>
            <ol className="kx-flow">{copy.flow.map(([when, head, text], i) => <li key={when} className="kx-reveal" style={{ transitionDelay: i * 120 + 'ms' }}>
                <span className="kx-dot" aria-hidden="true"/>
                <small>{when}</small><h3>{head}</h3><p>{text}</p>
            </li>)}</ol>
        </section>

        <section className="kx-mix-sec" aria-labelledby="kx-mix-title">
            <h2 id="kx-mix-title">{copy.mixTitle}</h2><p className="kx-intro">{copy.mixIntro}</p>
            <div className="kx-mix kx-reveal">
                <img src={dinner} alt={copy.mixAlt} className="kx-mix-art"/>
                {copy.mix.map(([b, t], i) => <div key={b} className={'kx-note kx-note' + i}>
                    <span><b>{b}</b><br/>{t}</span>
                    <svg viewBox="0 0 60 40" aria-hidden="true"><path pathLength={1} d="M4 6Q36 4 52 32"/><path pathLength={1} d="M40 29l12 4 2-13"/></svg>
                </div>)}
            </div>
        </section>

        <section className="kx-ask-sec" aria-labelledby="kx-ask-title">
            <h2 id="kx-ask-title">{copy.askTitle}</h2><p className="kx-intro">{copy.askIntro}</p>
            <ul className="kx-bubbles">{copy.ask.map((q, i) => <li key={q} className="kx-reveal" style={{ transitionDelay: i * 80 + 'ms' }}><span style={{ animationDelay: -i * 1.1 + 's' }}>{q}</span></li>)}</ul>
        </section>
    </div>;
}
