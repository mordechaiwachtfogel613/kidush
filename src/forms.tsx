import React, { useState } from 'react';
import { Round } from './pages';

/* Paste a form service URL here (for example a Formspree endpoint) to start receiving submissions. */
const FORM_ENDPOINT = '';

type Status = '' | 'sending' | 'sent' | 'error' | 'off';

const Field = ({ label, name, type = 'text', required, area }: { label: string, name: string, type?: string, required?: boolean, area?: boolean }) =>
    <label className="kid-field">
        <span>{label}{required && ' *'}</span>
        {area ? <textarea name={name} rows={4} /> : <input name={name} type={type} required={required} min={type === 'number' ? 18 : undefined} max={type === 'number' ? 25 : undefined} />}
    </label>;

const Checks = ({ legend, name, items, checked }: { legend: string, name: string, items: string[], checked: number[] }) =>
    <fieldset className="kid-checks">
        <legend>{legend}</legend>
        {items.map((item, i) => <label key={item}><input type="checkbox" name={name} value={item} defaultChecked={checked.includes(i)} /><span>{item}</span></label>)}
    </fieldset>;

const TABS = [['join', 'Join Kiddush in Williamsburg'], ['org', 'Partner With Kiddush'], ['sponsor', 'Support Kiddush']];

export function Register({ topic }: { topic: string }) {
    const tab = topic === 'org' || topic === 'deck' ? 'org' : topic === 'sponsor' ? 'sponsor' : 'join';
    const [status, setStatus] = useState<Status>('');

    const send = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!FORM_ENDPOINT) { setStatus('off'); return; }
        const form = e.currentTarget;
        setStatus('sending');
        try {
            const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
            if (!res.ok) throw new Error(String(res.status));
            form.reset();
            setStatus('sent');
        } catch { setStatus('error'); }
    };

    const submit = (text: string) => <>
        <button type="submit" className="kid-btn" disabled={status === 'sending'}>{text}</button>
        <p className="kid-status" role="status">
            {status === 'off' && 'Online submission is not connected yet, so nothing was sent.'}
            {status === 'sent' && 'Thank you. Your details were sent.'}
            {status === 'error' && 'Sending failed. Please try again.'}
        </p>
    </>;

    return <section className="kid-sec kid-formsec">
        <nav className="kid-tabs" aria-label="Forms">
            {TABS.map(([id, label]) => <a key={id} href={'#/register/' + id} aria-current={tab === id ? 'page' : undefined}>{label}</a>)}
        </nav>

        {tab === 'join' && <form className="kid-form" onSubmit={send}>
            <Round k="ic-candles" />
            <h1>Join Kiddush in Williamsburg</h1>
            <p>Reserve your spot for our upcoming Shabbaton or weekly classes.</p>
            <input type="hidden" name="form" value="Individual Registration" />
            <Field label="Full Name" name="name" required />
            <Field label="WhatsApp / Cell Number" name="phone" type="tel" required />
            <Field label="Email Address" name="email" type="email" required />
            <Field label="Age" name="age" type="number" required />
            <Field label="Current City / Campus" name="city" />
            <Checks legend="I’m interested in (select all that apply):" name="interest"
                checked={topic === 'shabbaton' ? [0] : topic === 'landau' ? [1] : topic === 'ai' ? [2] : topic === 'classes' ? [1, 2] : []}
                items={['Inaugural Williamsburg Shabbaton (Launching in 2 Weeks)', 'Rabbi Sholom Landau’s Bi-Weekly Classes (Williamsburg)', 'Mordechai Wachtfogel’s Weekly Class: AI, Psychology & Torah']} />
            <Field label="Anything you'd like us to know? (Optional)" name="notes" area />
            {submit('Complete Registration')}
        </form>}

        {tab === 'org' && <form className="kid-form" onSubmit={send}>
            <Round k="ic-mic" />
            <h1>Partner With Kiddush</h1>
            <p>Bring Rabbi Sholom Landau, Mordechai Wachtfogel, or a custom Shabbaton experience to your community.</p>
            <input type="hidden" name="form" value="Organizational & Campus Partnerships" />
            <Field label="Your Name" name="name" required />
            <Field label="Role / Title" name="role" required />
            <Field label="Organization / Campus Name" name="organization" required />
            <Field label="Email Address" name="email" type="email" required />
            <Field label="Phone Number" name="phone" type="tel" required />
            <Checks legend="What type of collaboration are you exploring?" name="collaboration"
                checked={topic === 'deck' ? [3] : []}
                items={['Keynote / Farbrengen with Rabbi Sholom Landau', 'Co-Hosting a Williamsburg Shabbaton for our group', 'Workshop: AI, Psychology & Torah (Mordechai Wachtfogel)', 'Workshop: Jewish Personal Growth & The Kiddush Deck (Mordechai Wachtfogel)', 'Multiple / Custom Partnership']} />
            <Field label="Estimated Group Size & Target Dates" name="size_dates" />
            {submit('Submit Partnership Inquiry')}
        </form>}

        {tab === 'sponsor' && <form className="kid-form" onSubmit={send}>
            <Round k="ic-lamp" />
            <h1>Support Kiddush</h1>
            <p>Connect with our team to sponsor a Shabbaton, class, or campus initiative.</p>
            <input type="hidden" name="form" value="Sponsorship & Donor Inquiry" />
            <Field label="Full Name" name="name" required />
            <Field label="Email Address" name="email" type="email" required />
            <Field label="Phone Number" name="phone" type="tel" required />
            <label className="kid-field">
                <span>Sponsorship Interest</span>
                <select name="interest">
                    {['Shabbaton Meal', 'Weekly Class', 'Campus Workshop', 'The Kiddush Deck', 'General Founding Support'].map(o => <option key={o}>{o}</option>)}
                </select>
            </label>
            <Field label="Message / Dedication Notes" name="notes" area />
            {submit('Connect With Our Team')}
        </form>}
    </section>;
}
