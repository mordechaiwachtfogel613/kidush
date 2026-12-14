import React, { useRef, useState } from 'react';
import { FileCard, FileButton, Link, Route, Routes } from '@instinct/files';
import { Sections, sectionsEn, sectionsHe } from './Sections';
import block from './photos/block.svg';
import rav from './photos/rav-base.png';
import ravHead from './photos/head.png';
import ravHand from './photos/hand-full.png';
import ravTree from './photos/tree.png';
import stuBody from './photos/stu-body.png';
import stuA from './photos/stu-a.png';
import stuB from './photos/stu-b.png';
import stuC from './photos/stu-c.png';

const en = {
    lang:'en', nav:'About Kidush', language:'עברית', switchTo:'/he', brand:'kidush',
    title:['Forget everything you', 'know about kiddush'], intro:'A Shabbat of self-discovery and growth for Modern Orthodox students.', cta:'Discover Shabbat',
    motionOn:'Pause animation', motionOff:'Play animation', location:'WILLIAMSBURG, BROOKLYN',
    aboutTitle:'Growth starts around a table.', about:'Kidush is a Shabbat experience for Modern Orthodox students. A place to slow down, ask honest questions and discover who you are becoming.',
    ravAlt:'Illustration of the rabbi speaking from an open book while students listen around the Shabbat table.',
    topics:[['Take a breath','Put the week down for a moment. Let Friday night feel different.'],['Pull up a chair','Break bread with people you’ve just met and see where the conversation goes.'],['Make it yours','Come with your questions and your doubts. Leave with a direction that is truly yours.']],
    ribbon:['Candlelight','Fresh challah','A shared table','A good question','A moment of quiet','A little kedushah'],
    endTitle:'Bring your curiosity.', end:'Bring the student you are today. There’s a place for you at the table, and room to grow.', note:'Gathering details to come.'
};
const he: typeof en = {
    lang:'he', nav:'על קידוש', language:'English', switchTo:'/', brand:'קידוש',
    title:['תשכחו מכל מה שחשבתם', 'שאתם יודעים על קידוש'], intro:'שבת של גילוי עצמי והתפתחות אישית לסטודנטים דתיים־מודרניים.', cta:'לגלות את השבת',
    motionOn:'עצירת הנפשה', motionOff:'הפעלת הנפשה', location:'ויליאמסבורג, ברוקלין',
    aboutTitle:'צמיחה מתחילה סביב שולחן.', about:'קידוש היא חוויית שבת לסטודנטים דתיים־מודרניים. מקום להוריד הילוך, לשאול שאלות בכנות ולגלות מי אתם הולכים להיות.',
    ravAlt:'איור של הרב מלמד מתוך ספר פתוח, והתלמידים מקשיבים סביב שולחן השבת.',
    topics:[['לקחת נשימה','משאירים את השבוע בחוץ לרגע. ערב שבת מרגיש אחרת.'],['לתפוס כיסא','בואו לחלוק חלה טרייה עם אנשים שרק עכשיו הכרתם, ותראו לאן השיחה תיקח אתכם.'],['למצוא את המקום שלכם','באים עם השאלות וההתלבטויות, ויוצאים עם כיוון שהוא באמת שלכם.']],
    ribbon:['אור נרות','חלה טרייה','שולחן משותף','שאלה טובה','רגע של שקט','קצת קדושה'],
    endTitle:'תביאו את הסקרנות.', end:'תביאו את מי שאתם היום. יש לכם מקום ליד השולחן, ומקום לצמוח.', note:'פרטים על המפגשים בהמשך.'
};

function Icon({ kind, className }: { kind: number, className?: string }) {
    return <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {kind % 3 === 0 && <><path d="M13 51h15M36 51h15M20 51V37m24 14V37m-27 0h6l1-19h-8zm24 0h6l1-19h-8z"/><path d="M20 14c-5-3-1-8 0-10 1 3 5 7 0 10Zm24 0c-5-3-1-8 0-10 1 3 5 7 0 10Z" className="kid-accent"/><path d="M12 20l-4-2m43 2 4-2m-28-7 3-3m7 3-3-3"/></>}
        {kind % 3 === 1 && <><path d="M6 44q26 13 52 0M8 41q-1-8 9-9 3-9 11-7 5-9 13-5 9-4 14 4 6 9 0 17-24 7-47 0Z"/><path d="M17 32q8-1 12 9m-1-16q7 0 12 14m1-19q4 5 9 15"/><path d="M28 13 25 8m10 4 1-5m8 8 4-4" className="kid-accent"/></>}
        {kind % 3 === 2 && <><path d="M18 14h28q-1 18-14 24-13-6-14-24Zm14 24v12m-10 0h20M20 21h24"/><path d="M10 15H6m52 0h-4M11 23l-4 2m46-2 4 2M31 7l1-4 1 4" className="kid-accent"/></>}
    </svg>;
}

/* closed-eye overlay drawn in the patch's own pixel space; shown only for a blink */
function Lids({ w, h, eyes, cls }: { w: number, h: number, eyes: [number, number][], cls: string }) {
    return <svg viewBox={`0 0 ${w} ${h}`} className={'kid-patch kid-lids ' + cls} aria-hidden="true">
        <g className="kid-blink">{eyes.map(([x, y]) => <g key={x}>
            <ellipse cx={x} cy={y} rx="5" ry="6.6" fill="#fff"/>
            <path d={`M${x - 4.5},${y + .5}q4.5,3.4 9,0`} fill="none" stroke="#3d3d3d" strokeWidth="2" strokeLinecap="round"/>
        </g>)}</g>
    </svg>;
}

function Page({ copy }: {copy: typeof en}) {
    const rtl = copy.lang === 'he';
    const [paused,setPaused] = useState(false);
    const aboutRef = useRef<HTMLElement>(null);
    const goToAbout = () => {
        const el = aboutRef.current;
        if (!el) return;
        el.focus({preventScroll:true});
        el.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',block:'start'});
    };
    return <FileCard lang={copy.lang} dir={rtl ? 'rtl' : 'ltr'}>
      <div className="kid-page" data-paused={paused}>
        <header className="kid-nav">
            <nav aria-label={rtl ? 'ניווט ראשי' : 'Main navigation'}><button type="button" className="kid-navlink" onClick={goToAbout}>{copy.nav}</button></nav>
            <div className="kid-brand" aria-label={copy.brand}>{copy.brand}<i aria-hidden="true">.</i></div>
            <Link to={copy.switchTo} className="kid-navlink" lang={rtl ? 'en' : 'he'}>{copy.language}</Link>
        </header>
        <main>
          <section className="kid-hero" aria-labelledby="kid-title">
            <div className="kid-sky" aria-hidden="true"><div className="kid-sky-track">
              {[0,1].map(i=><svg key={i} viewBox="0 0 1100 320" preserveAspectRatio="none" className="kid-cloud" fill="#f1f1f1">
                <path d="M28 85q5-22 29-22 17 0 27 12 11-20 37-20 25 0 36 19 7-5 16-5 16 0 24 16Z"/>
                <path d="M355 133q9-20 32-20 16 0 24 10 10-13 29-13 24 0 36 23Z"/>
                <path d="M734 65q6-18 24-18 14 0 24 12 9-16 29-16 19 0 32 10 7-5 17-5 20 0 28 17Z"/>
                <path d="M918 185q4-17 23-17 17 0 22 9 16-10 26 8Z"/><path d="M610 239q5-13 21-13 11 0 17 7 14-10 24 6Z"/>
              </svg>)}
            </div></div>
            <div className="kid-hero-copy">
                <h1 id="kid-title">{copy.title[0]}<br />{copy.title[1]}</h1>
                <p>{copy.intro}</p>
                <div className="kid-cta"><FileButton variant="primary" onClick={goToAbout}>{copy.cta}<span aria-hidden="true" className="kid-down">↓</span></FileButton></div>
            </div>
            <div className="kid-scene"><img src={block} alt="" className="kid-art kid-art-block"/>
              <div className="kid-art kid-art-rav kid-ravwrap" role="img" aria-label={copy.ravAlt}>
                <img src={rav} alt="" className="kid-rav-base"/>
                <img src={stuBody} alt="" className="kid-patch kid-stu"/>
                <img src={stuA} alt="" className="kid-patch kid-sa"/><Lids w={165} h={149} eyes={[[133.4,84.6]]} cls="kid-sa"/>
                <img src={stuB} alt="" className="kid-patch kid-sb"/><Lids w={166} h={148} eyes={[[116.3,87],[140.5,77.5]]} cls="kid-sb"/>
                <img src={stuC} alt="" className="kid-patch kid-sc"/><Lids w={148} h={156} eyes={[[96,98],[123.4,88.5]]} cls="kid-sc"/>
                <img src={ravHand} alt="" className="kid-patch kid-hand"/>
                <img src={ravTree} alt="" className="kid-patch kid-tree"/>
                <img src={ravHead} alt="" className="kid-patch kid-head"/><Lids w={226} h={258} eyes={[[50.5,123],[75.6,131.1]]} cls="kid-head"/>
                <svg className="kid-fx" viewBox="0 0 1250 614" aria-hidden="true" fill="none" stroke="#4a4a4a" strokeWidth="3" strokeLinecap="round">
                  <g stroke="#ff0083" strokeWidth="3.4">
                    <g className="kid-spark kid-spark-rav"><path pathLength={1} d="M664,318 l-15,-9"/><path pathLength={1} d="M678,302 l-5,-16"/><path pathLength={1} d="M699,298 l3,-16"/></g>
                    <g className="kid-spark kid-spark-stu"><path pathLength={1} d="M594,232 l10,-12"/><path pathLength={1} d="M608,250 l15,-5"/><path pathLength={1} d="M574,218 l1,-16"/></g>
                  </g>
                  <g className="kid-bird"><g transform="translate(1071 148) scale(2) translate(-1071 -148)" strokeWidth="1.5"><path d="M1058 138q1-7 8-8 4-5 9-3 4 1 4 5l5 1q3 2 2 5-2 3-7 3h-13q-7 0-8-3Zm14-8 3-3m-8 18v4m6-4v4"/></g></g>
                </svg>
              </div>
            </div>
          </section>
          <section className="kid-band" aria-label={rtl ? 'רגעים של שבת' : 'Little moments of Shabbat'}>
              <div className="kid-loop" dir="ltr" aria-hidden="true"><div className="kid-loop-track">
                {[0,1].map(i=><div key={i} className="kid-loop-group" dir={rtl ? 'rtl' : 'ltr'}>{copy.ribbon.map((s,j)=><span key={s}><Icon kind={j}/>{s}</span>)}</div>)}
              </div></div>
              <button type="button" className="kid-motion" onClick={()=>setPaused(!paused)} aria-label={paused?copy.motionOff:copy.motionOn} title={paused?copy.motionOff:copy.motionOn}>
                  {paused ? <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 9 6-9 6Z" fill="currentColor"/></svg> : <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5v10m6-10v10" fill="none" stroke="currentColor" strokeWidth="2"/></svg>}
              </button>
          </section>
          <section ref={aboutRef} tabIndex={-1} className="kid-about" aria-labelledby="kid-about-title">
              <p className="kid-label">{copy.location}</p>
              <h2 id="kid-about-title">{copy.aboutTitle}</h2>
              <p className="kid-about-intro">{copy.about}</p>
              <div className="kid-topics">{copy.topics.map(([heading,text],i)=><article key={heading}>
                  <Icon className="kid-topic-icon" kind={i}/><h3>{heading}</h3><p>{text}</p>
              </article>)}</div>
          </section>
          <Sections copy={rtl ? sectionsHe : sectionsEn}/>
          <section className="kid-invite" aria-labelledby="kid-invite-title">
              <Icon kind={2} className="kid-invite-icon"/><h2 id="kid-invite-title">{copy.endTitle}</h2><p>{copy.end}</p>
              <div className="kid-note">{copy.note}</div>
          </section>
        </main>
      </div>
    </FileCard>;
}

export function App() {
    return <Routes><Route path="/" element={<Page key="en" copy={en}/>}/><Route path="/he" element={<Page key="he" copy={he}/>}/></Routes>;
}
