/**
 * HR quizzes: index, knowledge quizzes (practice in the browser + certification exam via the Certify API),
 * DISC and EQ self-assessments (scored in the browser) and the static, shareable outcome pages.
 */
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Brain, CheckCircle2, ClipboardCheck, GraduationCap, HeartHandshake, Lock, Printer, ShieldCheck, Timer } from 'lucide-react';
import type { PageDef } from '../i18n/routes';
import { pathOf } from '../i18n/routes';
import { site } from '../config/site';
import { Button, Callout, LinkButton, Section, Tag } from '../components/ui';
import { KcFaq, KcHero, KcNav, SectionTitle } from '../components/knowledge/kc';
import { CtaBand } from '../components/CtaBand';
import { Choice, Progress, ResultBars, ShareBox, useQ } from '../components/quiz/parts';
import type { ShareCard } from '../components/quiz/shareImage';
import { kcTitle, registerKcHead } from '../knowledge/head';
import { fmt, quizStrings } from '../knowledge/quizStrings';
import { kcPages } from '../knowledge/ui';
import { startExam, submitExam, type Graded, type StartedExam } from '../lib/certifyApi';

type L = 'vi' | 'en';
interface Meta { slug: string; title: string; summary: string; pain: string; metaTitle?: string; metaDescription?: string }
interface KQuestion { id: string; answer: number; vi: { q: string; options: string[]; explain: string; ref: string }; en: { q: string; options: string[]; explain: string; ref: string } }
interface KnowledgeQuiz { key: string; kind: 'knowledge'; order: number; updated: string; vi: Meta; en: Meta; questions: KQuestion[] }
interface DiscStyle { slug: string; name: string; short: string; text: string; strengths: string[]; watch: string[]; work: string[] }
interface DiscQuiz { key: 'disc'; kind: 'disc'; order: number; updated: string; vi: Meta; en: Meta; styles: Record<string, Record<L, DiscStyle>>; items: { id: string; vi: string; en: string; options: { k: string; vi: string; en: string }[] }[] }
interface EqDim { slug: string; name: string; text: string; tips: string[] }
interface EqQuiz { key: 'eq'; kind: 'eq'; order: number; updated: string; vi: Meta; en: Meta; scale: Record<L, string[]>; dims: Record<string, Record<L, EqDim>>; items: { id: string; dim: string; reverse: boolean; vi: string; en: string }[] }
type Quiz = KnowledgeQuiz | DiscQuiz | EqQuiz;

const all = Object.values(import.meta.glob<Quiz>('../knowledge/quizzes/*.json', { eager: true, import: 'default' })).sort((a, b) => a.order - b.order);
const byKey = new Map(all.map(x => [x.key, x]));
const knowledge = all.filter((x): x is KnowledgeQuiz => x.kind === 'knowledge');
const personal = all.filter((x): x is DiscQuiz | EqQuiz => x.kind !== 'knowledge');
const BANDS = ['xuat-sac', 'vung-vang', 'can-on-them'] as const;
const practiceBand = (p: number) => (p >= 90 ? 'xuat-sac' : p >= 70 ? 'vung-vang' : 'can-on-them');
const DISC = ['D', 'I', 'S', 'C'] as const;
const EQ = ['sa', 'sr', 'mo', 'em', 'ss'] as const;
const abs = (p: string) => `${site.url}${p}`;
const og = (name: string) => `/images/quiz/${name}.webp`;

function discScores(answers: Record<string, string>) {
  const n = Object.keys(answers).length || 1;
  const count = Object.fromEntries(DISC.map(k => [k, 0])) as Record<string, number>;
  for (const v of Object.values(answers)) count[v]++;
  const pct = Object.fromEntries(DISC.map(k => [k, (count[k] / n) * 100])) as Record<string, number>;
  const order = [...DISC].sort((a, b) => pct[b] - pct[a] || DISC.indexOf(a) - DISC.indexOf(b));
  return { pct, primary: order[0], secondary: order[1] };
}
function eqScores(quiz: EqQuiz, answers: Record<string, number>) {
  const pct: Record<string, number> = {};
  for (const d of EQ) {
    const items = quiz.items.filter(i => i.dim === d);
    const sum = items.reduce((s, i) => s + (i.reverse ? 6 - (answers[i.id] ?? 3) : answers[i.id] ?? 3), 0);
    pct[d] = ((sum - items.length) / (items.length * 4)) * 100;
  }
  const top = [...EQ].sort((a, b) => pct[b] - pct[a] || EQ.indexOf(a) - EQ.indexOf(b))[0];
  return { pct, top };
}
const eqLevel = (p: number) => (p >= 75 ? 2 : p >= 50 ? 1 : 0);

/** Outcome key → { vi slug, en slug, name, text }. */
function outcome(quiz: Quiz, key: string, l: L) {
  if (quiz.kind === 'disc') { const s = quiz.styles[key][l]; return { name: s.name, text: s.short }; }
  if (quiz.kind === 'eq') { const d = quiz.dims[key][l]; return { name: d.name, text: d.text }; }
  const [name, text] = quizStrings[l].bands[key]; return { name, text };
}

registerKcHead(['kc-quizzes'], (_p, l) => ({ ...kcPages[l]['kc-quizzes'], faq: quizStrings[l].faq, ogImage: og(`index-${l}`), ogImageAlt: kcPages[l]['kc-quizzes'].name,
  jsonLd: [{ '@type': 'ItemList', name: kcPages[l]['kc-quizzes'].name, itemListElement: all.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x[l].title, url: abs(pathOf(`quiz:${x.key}`, l)) })) }] }));
registerKcHead(['kc-quiz'], (p, l) => {
  const x = byKey.get(p.param!)!;
  return {
    name: x[l].title, title: kcTitle(x[l].metaTitle ?? x[l].title), description: x[l].metaDescription ?? x[l].summary, ogImage: og(`${x.key}-${l}`), ogImageAlt: x[l].title,
    jsonLd: [x.kind === 'knowledge'
      ? { '@type': 'Quiz', name: x[l].title, description: x[l].summary, inLanguage: l === 'vi' ? 'vi-VN' : 'en', isAccessibleForFree: true, educationalLevel: 'Professional', about: x[l].title, dateModified: x.updated }
      : { '@type': 'WebApplication', name: x[l].title, description: x[l].summary, applicationCategory: 'EducationalApplication', operatingSystem: 'Web', isAccessibleForFree: true, inLanguage: l === 'vi' ? 'vi-VN' : 'en' }],
  };
});
registerKcHead(['kc-quiz-result'], (p, l) => {
  const [key, o] = p.param!.split(':');
  const x = byKey.get(key)!, r = outcome(x, o, l);
  const name = `${r.name} – ${x[l].title}`;
  return { name: r.name, title: `${name} | HROnline`, description: `${quizStrings[l].resultPage.lead} ${r.text}`.slice(0, 300), ogImage: og(`${key}-${o}-${l}`), ogImageAlt: name };
});

/* ───────────── Index ───────────── */

const personalIcon = { disc: HeartHandshake, eq: Brain } as const;

export function QuizzesIndex({ page }: { page: PageDef }) {
  const { locale: l, path, q } = useQ();
  return (
    <>
      <KcHero page={page} title={kcPages[l]['kc-quizzes'].name} lead={q.index.lead} />
      <KcNav current="quizzes" />
      <Section size="sm">
        <section aria-labelledby="kq">
          <SectionTitle id="kq" sub={q.index.knowledgeSub}>{q.index.knowledge}</SectionTitle>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {knowledge.map(x => (
              <li key={x.key} className="flex">
                <Link to={path(`quiz:${x.key}`)} className="group flex w-full flex-col rounded-2xl border border-line bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift motion-reduce:hover:translate-y-0">
                  <GraduationCap className="h-6 w-6 text-brand-600" aria-hidden="true" />
                  <h3 className="mt-3 text-h4 font-semibold text-ink group-hover:text-brand-700">{x[l].title}</h3>
                  <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{x[l].summary}</p>
                  <p className="mt-4 flex flex-wrap gap-2"><Tag tone="neutral">{fmt(q.index.practiceCount, { n: x.questions.length })}</Tag><Tag tone="accent">{q.index.examInfo}</Tag></p>
                </Link>
              </li>
            ))}
            {knowledge.length % 3 !== 0 && (
              <li className="flex sm:col-span-2 lg:col-span-1">
                <div className="flex w-full flex-col rounded-2xl bg-navy p-6 text-white shadow-card">
                  <ShieldCheck className="h-6 w-6 text-accent-300" aria-hidden="true" />
                  <h3 className="mt-3 text-h4 font-semibold">{q.index.steps[1][0]}</h3>
                  <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-white/80">{q.index.steps[1][1]}</p>
                  <Link to={path('verify-certificate')} className="mt-5 inline-flex min-h-[44px] items-center gap-2 self-start rounded-xl bg-white px-4 text-[14.5px] font-semibold text-navy transition-colors hover:bg-accent-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy">{q.index.verifyCta}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                </div>
              </li>
            )}
          </ul>
        </section>
        <section aria-labelledby="pq" className="mt-14">
          <SectionTitle id="pq" sub={q.index.personalSub}>{q.index.personal}</SectionTitle>
          <ul className="grid gap-4 sm:grid-cols-2">
            {personal.map(x => { const I = personalIcon[x.key]; return (
              <li key={x.key} className="flex">
                <Link to={path(`quiz:${x.key}`)} className="group flex w-full flex-col rounded-2xl border border-line bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift motion-reduce:hover:translate-y-0">
                  <I className="h-6 w-6 text-accent-700" aria-hidden="true" />
                  <h3 className="mt-3 text-h4 font-semibold text-ink group-hover:text-brand-700">{x[l].title}</h3>
                  <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{x[l].summary}</p>
                  <p className="mt-4 flex flex-wrap gap-2"><Tag tone="neutral">{fmt(q.index.items, { n: x.items.length })}</Tag><Tag tone="neutral">{q.index.selfAssessment}</Tag></p>
                </Link>
              </li>
            ); })}
          </ul>
        </section>
        <section aria-labelledby="how" className="mt-14">
          <SectionTitle id="how">{q.index.how}</SectionTitle>
          <ol className="grid gap-4 md:grid-cols-3">
            {q.index.steps.map(([title, text], i) => (
              <li key={title} className="rounded-2xl border border-line bg-white p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-[14px] font-bold text-brand-700" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-3 text-h4 font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6"><LinkButton to={path('verify-certificate')} variant="outline"><ShieldCheck className="h-4 w-4" aria-hidden="true" />{q.index.verifyCta}</LinkButton></p>
        </section>
        <KcFaq faq={q.faq} />
      </Section>
      <CtaBand />
    </>
  );
}

/* ───────────── Quiz page ───────────── */

export function QuizPage({ page }: { page: PageDef }) {
  const { locale: l } = useQ();
  const quiz = byKey.get(page.param!)!;
  return (
    <>
      <KcHero page={page} title={quiz[l].title} lead={quiz[l].summary} />
      <KcNav current="quizzes" />
      <Section size="sm">
        <div className="mx-auto max-w-3xl">
          {quiz.kind === 'knowledge' ? <KnowledgeRunner quiz={quiz} /> : quiz.kind === 'disc' ? <DiscRunner quiz={quiz} /> : <EqRunner quiz={quiz} />}
          <section aria-labelledby="why" className="mt-14"><SectionTitle id="why">{useQ().q.why}</SectionTitle><p className="text-[16px] leading-relaxed text-ink-muted">{quiz[l].pain}</p></section>
          <OtherQuizzes except={quiz.key} />
        </div>
      </Section>
    </>
  );
}

function OtherQuizzes({ except }: { except: string }) {
  const { locale: l, path, q } = useQ();
  return (
    <nav aria-labelledby="other" className="mt-14">
      <h2 id="other" className="text-h4 font-semibold text-ink">{q.result.other}</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {all.filter(x => x.key !== except).map(x => <li key={x.key}><Link to={path(`quiz:${x.key}`)} className="inline-flex min-h-[44px] items-center rounded-xl border border-line bg-white px-4 text-[14.5px] font-semibold text-ink hover:border-brand-300 hover:text-brand-700">{x[l].title}</Link></li>)}
      </ul>
    </nav>
  );
}

/** Moves focus to the new step's heading so keyboard and screen-reader users follow the flow. */
function useFocusOnChange(dep: unknown) {
  const ref = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  useEffect(() => { if (first.current) { first.current = false; return; } ref.current?.focus(); }, [dep]);
  return ref;
}

type KMode = { m: 'intro' } | { m: 'practice' } | { m: 'exam' };

function KnowledgeRunner({ quiz }: { quiz: KnowledgeQuiz }) {
  const { q } = useQ();
  const [mode, setMode] = useState<KMode>({ m: 'intro' });
  const h = useFocusOnChange(mode.m);
  if (mode.m === 'practice') return <Practice quiz={quiz} headingRef={h} onExam={() => setMode({ m: 'exam' })} />;
  if (mode.m === 'exam') return <Exam quiz={quiz} headingRef={h} />;
  return (
    <section aria-labelledby="modes">
      <h2 id="modes" ref={h} tabIndex={-1} className="text-h3 font-semibold text-ink">{q.modes.title}</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="flex flex-col rounded-2xl border border-line bg-white p-6">
          <ClipboardCheck className="h-6 w-6 text-brand-600" aria-hidden="true" />
          <h3 className="mt-3 text-h4 font-semibold text-ink">{q.modes.practice}</h3>
          <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{fmt(q.modes.practiceText, { n: quiz.questions.length })}</p>
          <Button className="mt-5 self-start" onClick={() => setMode({ m: 'practice' })}>{q.modes.startPractice}</Button>
        </div>
        <div className="flex flex-col rounded-2xl border border-line bg-white p-6">
          <Award className="h-6 w-6 text-accent-700" aria-hidden="true" />
          <h3 className="mt-3 text-h4 font-semibold text-ink">{q.modes.exam}</h3>
          <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{q.modes.examText}</p>
          <Button variant="accent" className="mt-5 self-start" onClick={() => setMode({ m: 'exam' })}>{q.modes.startExam}</Button>
        </div>
      </div>
    </section>
  );
}

function Practice({ quiz, headingRef, onExam }: { quiz: KnowledgeQuiz; headingRef: React.RefObject<HTMLHeadingElement>; onExam: () => void }) {
  const { locale: l, path, q } = useQ();
  const n = quiz.questions.length;
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => Array(n).fill(null));
  const [checked, setChecked] = useState(false);
  const [done, setDone] = useState(false);
  const qref = useFocusOnChange(done ? 'done' : i);
  const item = quiz.questions[i];
  const x = item[l];
  const chosen = answers[i];
  if (done) {
    const score = answers.filter((a, k) => a === quiz.questions[k].answer).length;
    const pct = Math.round((score / n) * 100), band = practiceBand(pct), [bandName, bandText] = q.bands[band];
    const resultUrl = abs(pathOf(`quiz-result:${quiz.key}:${band}`, l));
    const card: ShareCard = { eyebrow: q.eyebrow, title: quiz[l].title, headline: bandName, sub: fmt(q.result.score, { s: score, n, p: pct }), bars: [{ label: quiz[l].title, value: pct }], url: abs(pathOf(`quiz:${quiz.key}`, l)), scan: q.share.scan, footer: 'hronline.vn' };
    const wrong = quiz.questions.map((qq, k) => ({ qq, k })).filter(({ qq, k }) => answers[k] !== qq.answer);
    return (
      <div className="space-y-8">
        <section aria-labelledby="res" className="rounded-2xl border border-line bg-white p-6 sm:p-8">
          <p className="text-eyebrow font-semibold uppercase text-accent-700">{q.result.title}</p>
          <h2 id="res" ref={qref} tabIndex={-1} className="mt-2 text-h2 font-bold text-brand-700">{bandName}</h2>
          <p className="mt-2 text-[17px] font-semibold text-ink">{fmt(q.result.score, { s: score, n, p: pct })}</p>
          <p className="mt-2 text-[15.5px] text-ink-muted">{bandText}</p>
          <div className="mt-5"><Progress value={pct} label={fmt(q.result.score, { s: score, n, p: pct })} /></div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="accent" onClick={onExam}>{q.result.toExam}</Button>
            <Button variant="outline" onClick={() => { setAnswers(Array(n).fill(null)); setI(0); setChecked(false); setDone(false); }}>{q.result.retry}</Button>
          </div>
        </section>
        <ShareBox url={resultUrl} title={`${bandName} – ${quiz[l].title}`} card={card} fileBase={`hronline-${quiz.key}`} />
        <section aria-labelledby="rev">
          <h2 id="rev" className="text-h3 font-semibold text-ink">{q.result.review}</h2>
          {wrong.length === 0 ? <p className="mt-3 text-ink-muted">{q.result.allRight}</p> : (
            <ol className="mt-4 space-y-4">{wrong.map(({ qq, k }) => <ReviewItem key={qq.id} n={k + 1} q={qq[l].q} options={qq[l].options} chosen={answers[k]} correct={qq.answer} explain={qq[l].explain} refText={qq[l].ref} />)}</ol>
          )}
        </section>
        <p><Link className="font-semibold text-brand-700 underline underline-offset-2" to={path('quizzes')}>{kcPages[l]['kc-quizzes'].name}</Link></p>
      </div>
    );
  }
  return (
    <section aria-labelledby="pq-title">
      <h2 id="pq-title" ref={headingRef} tabIndex={-1} className="text-h4 font-semibold text-ink">{q.modes.practice}</h2>
      <div className="mt-3 flex items-center gap-3 text-[14px] font-medium text-ink-muted"><span className="shrink-0">{fmt(q.q.of, { i: i + 1, n })}</span><Progress value={((i + (checked ? 1 : 0)) / n) * 100} label={fmt(q.q.of, { i: i + 1, n })} /></div>
      <form className="mt-5 rounded-2xl border border-line bg-white p-5 sm:p-7" onSubmit={e => { e.preventDefault(); if (!checked) { if (chosen !== null) setChecked(true); } else if (i + 1 < n) { setI(i + 1); setChecked(false); } else setDone(true); }}>
        <fieldset>
          <legend className="w-full"><h3 ref={qref} tabIndex={-1} className="text-[18px] font-semibold leading-snug text-ink">{x.q}</h3></legend>
          <div className="mt-4 space-y-2.5">
            {x.options.map((o, k) => (
              <Choice key={k} name={item.id} value={k} checked={chosen === k} disabled={checked} onChange={v => setAnswers(a => a.map((y, j) => (j === i ? v : y)))}
                state={checked ? (k === item.answer ? 'correct' : k === chosen ? 'wrong' : undefined) : undefined} label={k === item.answer ? q.q.correct : q.q.wrong}>{o}</Choice>
            ))}
          </div>
        </fieldset>
        <div role="status" aria-live="polite">
          {checked && (
            <div className={`mt-5 rounded-xl border p-4 ${chosen === item.answer ? 'border-accent-200 bg-mint' : 'border-red-200 bg-red-50'}`}>
              <p className={`font-semibold ${chosen === item.answer ? 'text-accent-800' : 'text-red-800'}`}>{chosen === item.answer ? q.q.correct : `${q.q.wrong}. ${fmt(q.q.answer, { a: x.options[item.answer] })}`}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink">{x.explain}</p>
              <p className="mt-2 text-[13.5px] text-ink-muted"><span className="font-semibold">{q.q.ref}:</span> {x.ref}</p>
            </div>
          )}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button type="submit" disabled={!checked && chosen === null}>{!checked ? q.q.check : i + 1 < n ? q.q.next : q.q.finish}</Button>
          {!checked && chosen === null && <span className="text-[13.5px] text-ink-muted">{q.q.choose}</span>}
        </div>
      </form>
      <p className="mt-3 flex items-center gap-2 text-[13.5px] text-ink-muted"><Lock className="h-4 w-4 shrink-0" aria-hidden="true" />{l === 'vi' ? 'Phần luyện tập chấm ngay trên trình duyệt; câu trả lời không gửi đi đâu.' : 'Practice is scored in your browser; your answers are not sent anywhere.'}</p>
    </section>
  );
}

function ReviewItem({ n, q: text, options, chosen, correct, explain, refText }: { n: number; q: string; options: string[]; chosen: number | null; correct: number; explain: string; refText: string }) {
  const { q } = useQ();
  return (
    <li className="rounded-2xl border border-line bg-white p-5">
      <p className="font-semibold text-ink"><span className="text-ink-muted">{n}. </span>{text}</p>
      <p className={`mt-2 text-[14.5px] ${chosen === correct ? 'text-accent-700' : 'text-red-700'}`}>{chosen === null ? q.result.noAnswer : fmt(q.result.yourAnswer, { a: options[chosen] })}</p>
      <p className="mt-1 text-[14.5px] font-semibold text-accent-800">{fmt(q.q.answer, { a: options[correct] })}</p>
      <p className="mt-2 text-[14.5px] leading-relaxed text-ink">{explain}</p>
      {refText && <p className="mt-1 text-[13px] text-ink-muted"><span className="font-semibold">{q.q.ref}:</span> {refText}</p>}
    </li>
  );
}

/* ───────────── Certification exam ───────────── */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Exam({ quiz, headingRef }: { quiz: KnowledgeQuiz; headingRef: React.RefObject<HTMLHeadingElement> }) {
  const { locale: l, path, q } = useQ();
  const [form, setForm] = useState({ fullName: '', email: '', consentCertificate: true, consentMarketing: false, website: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [stage, setStage] = useState<'rules' | 'starting' | 'running' | 'submitting' | 'graded'>('rules');
  const [exam, setExam] = useState<StartedExam | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [err, setErr] = useState('');
  const [graded, setGraded] = useState<Graded | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const step = useFocusOnChange(stage === 'running' || stage === 'graded' ? stage : 'x');
  const submitted = useRef(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = q.exam.errors.fullName;
    if (!EMAIL.test(form.email.trim())) e.email = q.exam.errors.email;
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const start = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) { (document.getElementById(errors.fullName || !form.fullName.trim() ? 'ex-name' : 'ex-email') as HTMLInputElement | null)?.focus(); return; }
    setErr(''); setStage('starting');
    const r = await startExam(quiz.key, l);
    if (!r.ok) { setStage('rules'); setErr(r.kind === 'rateLimited' ? (r.error === 'attempt_limit' ? q.exam.errors.attempt_limit : q.exam.errors.rateLimited) : r.kind === 'network' ? q.exam.errors.network : q.exam.errors.server); return; }
    submitted.current = false;
    setExam(r.data); setAnswers(Array(r.data.questions.length).fill(null)); setNow(Date.now()); setStage('running');
  };
  const submit = async () => {
    if (!exam || submitted.current) return;
    submitted.current = true; setErr(''); setStage('submitting');
    const r = await submitExam(exam.attemptId, { token: exam.token, answers, fullName: form.fullName.trim(), email: form.email.trim(), consentCertificate: form.consentCertificate, consentMarketing: form.consentMarketing, website: form.website });
    if (r.ok) { setGraded(r.data); setStage('graded'); return; }
    submitted.current = r.kind === 'expired' || r.kind === 'conflict' || r.kind === 'forbidden';
    setStage('running');
    setErr(r.kind === 'expired' ? q.exam.errors.expired : r.kind === 'conflict' ? q.exam.errors.already_submitted : r.kind === 'rateLimited' ? (r.error === 'attempt_limit' ? q.exam.errors.attempt_limit : q.exam.errors.rateLimited)
      : r.kind === 'network' ? q.exam.errors.network : r.kind === 'validation' && r.fields?.email ? q.exam.errors.email : q.exam.errors.server);
  };
  const left = exam ? Math.max(0, Math.floor((Date.parse(exam.expiresAt) - now) / 1000)) : 0;
  useEffect(() => {
    if (stage !== 'running') return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [stage]);
  useEffect(() => { if (stage === 'running' && exam && left === 0 && !submitted.current) void submit(); }); // auto-submit at the deadline (30 s server grace)

  if (stage === 'graded' && graded && exam) {
    const bandName = graded.band ? q.examBands[graded.band] : '';
    return (
      <div className="space-y-8">
        <section aria-labelledby="ex-res" className="rounded-2xl border border-line bg-white p-6 sm:p-8">
          <p className="text-eyebrow font-semibold uppercase text-accent-700">{q.modes.exam}</p>
          <h2 id="ex-res" ref={step} tabIndex={-1} className={`mt-2 text-h2 font-bold ${graded.passed ? 'text-brand-700' : 'text-ink'}`}>{graded.passed ? q.exam.passed : q.exam.failed}</h2>
          <p className="mt-2 text-[17px] font-semibold text-ink">{graded.passed && bandName ? `${bandName} · ` : ''}{fmt(q.result.score, { s: graded.score, n: graded.total, p: graded.percent })}</p>
          {!graded.passed && <p className="mt-2 text-ink-muted">{q.exam.failedText}</p>}
          <div className="mt-5"><Progress value={graded.percent} label={fmt(q.result.score, { s: graded.score, n: graded.total, p: graded.percent })} /></div>
          {graded.certificate ? (
            <div className="mt-6 rounded-xl border border-accent-200 bg-mint p-5">
              <p className="flex items-center gap-2 font-semibold text-accent-800"><CheckCircle2 className="h-5 w-5" aria-hidden="true" />{q.exam.certReady}</p>
              <p className="mt-2 text-[15px] text-ink">{q.exam.certCode}: <strong className="font-mono tracking-wide">{graded.certificate.code}</strong></p>
              <div className="mt-4 flex flex-wrap gap-3">
                <LinkButton to={graded.certificate.certificatePath}><Printer className="h-4 w-4" aria-hidden="true" />{q.exam.viewCert}</LinkButton>
                <LinkButton to={graded.certificate.verifyPath} variant="outline"><ShieldCheck className="h-4 w-4" aria-hidden="true" />{q.exam.verify}</LinkButton>
              </div>
            </div>
          ) : graded.passed ? <p className="mt-4 text-ink-muted">{q.exam.noCert}</p> : null}
        </section>
        {graded.review.length > 0 && <section aria-labelledby="ex-rev">
          <h2 id="ex-rev" className="text-h3 font-semibold text-ink">{q.exam.reviewTitle}</h2>
          <ol className="mt-4 space-y-4">
            {exam.questions.map((qq, k) => { const r = graded.review[k]; return <ReviewItem key={qq.id} n={k + 1} q={qq.q} options={qq.options} chosen={r?.chosen ?? null} correct={r?.correct ?? 0} explain={r?.explain ?? ''} refText={r?.ref ?? ''} />; })}
          </ol>
        </section>}
        <p><Link className="font-semibold text-brand-700 underline underline-offset-2" to={path('quizzes')}>{kcPages[l]['kc-quizzes'].name}</Link></p>
      </div>
    );
  }

  if ((stage === 'running' || stage === 'submitting') && exam) {
    const answered = answers.filter(a => a !== null).length, unanswered = answers.length - answered;
    const mm = String(Math.floor(left / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0');
    return (
      <section aria-labelledby="ex-run">
        <h2 id="ex-run" ref={step} tabIndex={-1} className="text-h4 font-semibold text-ink">{q.modes.exam}: {exam.exam.title}</h2>
        <div className="sticky top-16 z-10 mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-line bg-white/95 px-4 py-3 text-[14.5px] backdrop-blur">
          <span className={`inline-flex items-center gap-2 font-semibold tabular-nums ${left < 300 ? 'text-red-700' : 'text-ink'}`}><Timer className="h-4 w-4" aria-hidden="true" />{q.exam.timeLeft}: {mm}:{ss}</span>
          <span className="text-ink-muted">{fmt(q.exam.answered, { a: answered, n: answers.length })}</span>
          <span className="sr-only" aria-live="polite">{left === 300 || left === 60 ? `${q.exam.timeLeft}: ${mm}:${ss}` : ''}</span>
        </div>
        <form className="mt-5 space-y-5" onSubmit={e => { e.preventDefault(); void submit(); }}>
          {exam.questions.map((qq, k) => (
            <fieldset key={qq.id} className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              <legend className="sr-only">{fmt(q.q.of, { i: k + 1, n: exam.questions.length })}</legend>
              <p className="text-[16.5px] font-semibold leading-snug text-ink" aria-hidden="true"><span className="text-ink-muted">{k + 1}. </span>{qq.q}</p>
              <p className="sr-only">{qq.q}</p>
              <div className="mt-4 space-y-2.5">
                {qq.options.map((o, j) => <Choice key={j} name={`ex-${qq.id}`} value={j} checked={answers[k] === j} disabled={stage === 'submitting'} onChange={v => setAnswers(a => a.map((y, i) => (i === k ? v : y)))}>{o}</Choice>)}
              </div>
            </fieldset>
          ))}
          {unanswered > 0 && <p className="text-[14.5px] text-ink-muted">{fmt(q.exam.unanswered, { n: unanswered })}</p>}
          <div role="alert">{err && <Callout tone="warn">{err}</Callout>}</div>
          <Button type="submit" variant="accent" disabled={stage === 'submitting' || submitted.current}>{stage === 'submitting' ? q.exam.submitting : q.exam.submit}</Button>
        </form>
      </section>
    );
  }

  const field = 'mt-1.5 block w-full rounded-xl border border-line bg-white px-4 py-3 text-[16px] text-ink focus:border-brand-600';
  return (
    <section aria-labelledby="ex-rules">
      <h2 id="ex-rules" ref={headingRef} tabIndex={-1} className="text-h3 font-semibold text-ink">{q.exam.rules}</h2>
      <ul className="mt-4 space-y-2">{q.exam.rulesList.map(r => <li key={r} className="flex gap-2 text-[15.5px] text-ink"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-700" aria-hidden="true" />{r}</li>)}</ul>
      <form noValidate className="mt-6 space-y-4 rounded-2xl border border-line bg-white p-5 sm:p-7" onSubmit={start}>
        <div>
          <label htmlFor="ex-name" className="text-[14.5px] font-semibold text-ink">{q.exam.fullName}</label>
          <input id="ex-name" className={field} autoComplete="name" maxLength={120} value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? 'ex-name-err' : undefined} />
          {errors.fullName && <p id="ex-name-err" className="mt-1 text-[13.5px] font-medium text-red-700">{errors.fullName}</p>}
        </div>
        <div>
          <label htmlFor="ex-email" className="text-[14.5px] font-semibold text-ink">{q.exam.email}</label>
          <input id="ex-email" type="email" className={field} autoComplete="email" maxLength={200} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} aria-invalid={!!errors.email} aria-describedby={`ex-email-help${errors.email ? ' ex-email-err' : ''}`} />
          <p id="ex-email-help" className="mt-1 text-[13px] text-ink-muted">{q.exam.emailHelp}</p>
          {errors.email && <p id="ex-email-err" className="mt-1 text-[13.5px] font-medium text-red-700">{errors.email}</p>}
        </div>
        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="ex-website">Website</label><input id="ex-website" tabIndex={-1} autoComplete="off" value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} />
        </div>
        <label className="flex items-start gap-3 text-[14.5px] text-ink"><input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-brand-600" checked={form.consentCertificate} onChange={e => setForm({ ...form, consentCertificate: e.target.checked })} />{q.exam.consentCert}</label>
        <label className="flex items-start gap-3 text-[14.5px] text-ink"><input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-brand-600" checked={form.consentMarketing} onChange={e => setForm({ ...form, consentMarketing: e.target.checked })} />{q.exam.consentMarketing}</label>
        <p className="text-[13px] text-ink-muted"><Link to={path('privacy')} className="underline underline-offset-2">{l === 'vi' ? 'Chính sách bảo mật' : 'Privacy policy'}</Link></p>
        <div role="alert">{err && <Callout tone="warn">{err}</Callout>}</div>
        <Button type="submit" variant="accent" disabled={stage === 'starting'}>{stage === 'starting' ? q.exam.starting : q.modes.startExam}</Button>
      </form>
    </section>
  );
}

/* ───────────── DISC ───────────── */

function PersonalIntro({ text, model, onStart, headingRef, title }: { text: string; model: string; onStart: () => void; headingRef: React.RefObject<HTMLHeadingElement>; title: string }) {
  const { q } = useQ();
  return (
    <section aria-labelledby="pi" className="rounded-2xl border border-line bg-white p-6 sm:p-8">
      <h2 id="pi" ref={headingRef} tabIndex={-1} className="text-h3 font-semibold text-ink">{title}</h2>
      <p className="mt-3 text-[16px] leading-relaxed text-ink">{text}</p>
      <div className="mt-5"><Callout tone="warn">{q.personal.disclaimer}</Callout></div>
      <p className="mt-4 text-[13.5px] leading-relaxed text-ink-muted"><span className="font-semibold">{q.personal.model}:</span> {model}</p>
      <Button className="mt-6" onClick={onStart}>{q.personal.start}</Button>
      <p className="mt-3 flex items-center gap-2 text-[13.5px] text-ink-muted"><Lock className="h-4 w-4 shrink-0" aria-hidden="true" />{q.faq[3].a}</p>
    </section>
  );
}

const PER_PAGE = 6;

function DiscRunner({ quiz }: { quiz: DiscQuiz }) {
  const { locale: l, q } = useQ();
  const [stage, setStage] = useState<'intro' | 'run' | 'done'>('intro');
  const [pageI, setPageI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const h = useFocusOnChange(`${stage}${pageI}`);
  const pages = Math.ceil(quiz.items.length / PER_PAGE);
  if (stage === 'intro') return <PersonalIntro title={quiz[l].title} text={q.personal.discIntro} model={q.personal.discModel} onStart={() => setStage('run')} headingRef={h} />;
  if (stage === 'done') {
    const { pct, primary, secondary } = discScores(answers);
    return <DiscResult quiz={quiz} pct={pct} primary={primary} secondary={secondary} headingRef={h} onRetry={() => { setAnswers({}); setPageI(0); setStage('run'); }} />;
  }
  const items = quiz.items.slice(pageI * PER_PAGE, pageI * PER_PAGE + PER_PAGE);
  const complete = items.every(i => answers[i.id]);
  return (
    <section aria-labelledby="dr">
      <h2 id="dr" ref={h} tabIndex={-1} className="text-h4 font-semibold text-ink">{fmt(q.personal.page, { i: pageI + 1, n: pages })}</h2>
      <div className="mt-3"><Progress value={(Object.keys(answers).length / quiz.items.length) * 100} label={fmt(q.personal.page, { i: pageI + 1, n: pages })} /></div>
      <p className="mt-4 text-[15px] text-ink-muted">{q.personal.discIntro}</p>
      <form className="mt-5 space-y-5" onSubmit={e => { e.preventDefault(); if (!complete) return; if (pageI + 1 < pages) setPageI(pageI + 1); else setStage('done'); }}>
        {items.map((it, k) => (
          <fieldset key={it.id} className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <legend className="sr-only">{it[l]}</legend>
            <p className="text-[16.5px] font-semibold text-ink" aria-hidden="true"><span className="text-ink-muted">{pageI * PER_PAGE + k + 1}. </span>{it[l]}</p>
            <div className="mt-4 space-y-2.5">
              {it.options.map((o, j) => <Choice key={o.k} name={it.id} value={j} checked={answers[it.id] === o.k} onChange={() => setAnswers(a => ({ ...a, [it.id]: o.k }))}>{o[l]}</Choice>)}
            </div>
          </fieldset>
        ))}
        <div className="flex flex-wrap gap-3">
          {pageI > 0 && <Button variant="outline" onClick={() => setPageI(pageI - 1)}>{q.personal.back}</Button>}
          <Button type="submit" disabled={!complete}>{pageI + 1 < pages ? q.personal.next : q.personal.see}</Button>
        </div>
      </form>
    </section>
  );
}

function DiscResult({ quiz, pct, primary, secondary, headingRef, onRetry }: { quiz: DiscQuiz; pct: Record<string, number>; primary: string; secondary: string; headingRef: React.RefObject<HTMLHeadingElement>; onRetry: () => void }) {
  const { locale: l, q } = useQ();
  const s = quiz.styles[primary][l], s2 = quiz.styles[secondary][l];
  const bars = DISC.map(k => ({ key: k, label: quiz.styles[k][l].name, value: pct[k] }));
  const card: ShareCard = { eyebrow: quiz[l].title, title: q.personal.primary, headline: s.name, sub: s.short, bars, url: abs(pathOf(`quiz:${quiz.key}`, l)), scan: q.share.scan, footer: 'hronline.vn' };
  return (
    <div className="space-y-8">
      <section aria-labelledby="dres" className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <p className="text-eyebrow font-semibold uppercase text-accent-700">{q.personal.primary}</p>
        <h2 id="dres" ref={headingRef} tabIndex={-1} className="mt-2 text-h2 font-bold text-brand-700">{s.name}</h2>
        <p className="mt-2 text-[16.5px] leading-relaxed text-ink">{s.text}</p>
        <p className="mt-3 text-[15px] text-ink-muted"><span className="font-semibold text-ink">{q.personal.secondary}:</span> {s2.name} – {s2.short}</p>
      </section>
      <ResultBars title={q.personal.chart} bars={bars} highlight={primary} />
      <StyleDetails s={s} />
      <ShareBox url={abs(pathOf(`quiz-result:${quiz.key}:${primary}`, l))} title={`${s.name} – ${quiz[l].title}`} card={card} fileBase={`hronline-disc-${s.slug}`} />
      <Callout tone="warn">{q.personal.disclaimer}</Callout>
      <Button variant="outline" onClick={onRetry}>{q.result.retry}</Button>
    </div>
  );
}

function StyleDetails({ s }: { s: DiscStyle }) {
  const { q } = useQ();
  const list = (title: string, items: string[]) => (
    <div className="rounded-2xl border border-line bg-white p-5">
      <h3 className="text-h4 font-semibold text-ink">{title}</h3>
      <ul className="mt-3 space-y-2">{items.map(i => <li key={i} className="flex gap-2 text-[15px] text-ink"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />{i}</li>)}</ul>
    </div>
  );
  return <div className="grid gap-4 md:grid-cols-3">{list(q.personal.strengths, s.strengths)}{list(q.personal.watch, s.watch)}{list(q.personal.work, s.work)}</div>;
}

/* ───────────── EQ ───────────── */

function EqRunner({ quiz }: { quiz: EqQuiz }) {
  const { locale: l, q } = useQ();
  const [stage, setStage] = useState<'intro' | 'run' | 'done'>('intro');
  const [pageI, setPageI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const h = useFocusOnChange(`${stage}${pageI}`);
  const order = useMemo(() => { const out: EqQuiz['items'] = []; for (let r = 0; r < 5; r++) for (const d of EQ) { const it = quiz.items.filter(i => i.dim === d)[r]; if (it) out.push(it); } return out; }, [quiz]);
  const per = 5, pages = Math.ceil(order.length / per);
  if (stage === 'intro') return <PersonalIntro title={quiz[l].title} text={q.personal.eqIntro} model={q.personal.eqModel} onStart={() => setStage('run')} headingRef={h} />;
  if (stage === 'done') {
    const { pct, top } = eqScores(quiz, answers);
    return <EqResult quiz={quiz} pct={pct} top={top} headingRef={h} onRetry={() => { setAnswers({}); setPageI(0); setStage('run'); }} />;
  }
  const items = order.slice(pageI * per, pageI * per + per);
  const complete = items.every(i => answers[i.id]);
  return (
    <section aria-labelledby="er">
      <h2 id="er" ref={h} tabIndex={-1} className="text-h4 font-semibold text-ink">{fmt(q.personal.page, { i: pageI + 1, n: pages })}</h2>
      <div className="mt-3"><Progress value={(Object.keys(answers).length / order.length) * 100} label={fmt(q.personal.page, { i: pageI + 1, n: pages })} /></div>
      <p className="mt-4 text-[15px] text-ink-muted">{q.personal.eqIntro}</p>
      <form className="mt-5 space-y-5" onSubmit={e => { e.preventDefault(); if (!complete) return; if (pageI + 1 < pages) setPageI(pageI + 1); else setStage('done'); }}>
        {items.map((it, k) => (
          <fieldset key={it.id} className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <legend className="sr-only">{it[l]}</legend>
            <p className="text-[16.5px] font-semibold text-ink" aria-hidden="true"><span className="text-ink-muted">{pageI * per + k + 1}. </span>{it[l]}</p>
            <div className="mt-4 grid gap-2 sm:grid-cols-5">
              {quiz.scale[l].map((label, j) => <Choice key={j} name={it.id} value={j + 1} checked={answers[it.id] === j + 1} onChange={v => setAnswers(a => ({ ...a, [it.id]: v }))}>{label}</Choice>)}
            </div>
          </fieldset>
        ))}
        <div className="flex flex-wrap gap-3">
          {pageI > 0 && <Button variant="outline" onClick={() => setPageI(pageI - 1)}>{q.personal.back}</Button>}
          <Button type="submit" disabled={!complete}>{pageI + 1 < pages ? q.personal.next : q.personal.see}</Button>
        </div>
      </form>
    </section>
  );
}

function EqResult({ quiz, pct, top, headingRef, onRetry }: { quiz: EqQuiz; pct: Record<string, number>; top: string; headingRef: React.RefObject<HTMLHeadingElement>; onRetry: () => void }) {
  const { locale: l, q } = useQ();
  const d = quiz.dims[top][l];
  const bars = EQ.map(k => ({ key: k, label: quiz.dims[k][l].name, value: pct[k], note: q.personal.levels[eqLevel(pct[k])] }));
  const low = [...EQ].sort((a, b) => pct[a] - pct[b]).slice(0, 2);
  const card: ShareCard = { eyebrow: quiz[l].title, title: q.personal.eqTop, headline: d.name, sub: d.text, bars, url: abs(pathOf(`quiz:${quiz.key}`, l)), scan: q.share.scan, footer: 'hronline.vn' };
  return (
    <div className="space-y-8">
      <section aria-labelledby="eres" className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <p className="text-eyebrow font-semibold uppercase text-accent-700">{q.personal.eqTop}</p>
        <h2 id="eres" ref={headingRef} tabIndex={-1} className="mt-2 text-h2 font-bold text-brand-700">{d.name}</h2>
        <p className="mt-2 text-[16.5px] leading-relaxed text-ink">{d.text}</p>
      </section>
      <ResultBars title={q.personal.eqProfile} bars={bars} highlight={top} />
      <section aria-labelledby="dev" className="grid gap-4 md:grid-cols-2">
        <h2 id="dev" className="sr-only">{q.personal.develop}</h2>
        {low.map(k => (
          <div key={k} className="rounded-2xl border border-line bg-white p-5">
            <h3 className="text-h4 font-semibold text-ink">{q.personal.develop}: {quiz.dims[k][l].name}</h3>
            <ul className="mt-3 space-y-2">{quiz.dims[k][l].tips.map(t => <li key={t} className="flex gap-2 text-[15px] text-ink"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />{t}</li>)}</ul>
          </div>
        ))}
      </section>
      <ShareBox url={abs(pathOf(`quiz-result:${quiz.key}:${top}`, l))} title={`${d.name} – ${quiz[l].title}`} card={card} fileBase={`hronline-eq-${d.slug}`} />
      <Callout tone="warn">{q.personal.disclaimer}</Callout>
      <Button variant="outline" onClick={onRetry}>{q.result.retry}</Button>
    </div>
  );
}

/* ───────────── Static outcome pages ───────────── */

export function QuizResultPage({ page }: { page: PageDef }) {
  const { locale: l, path, q } = useQ();
  const [key, o] = page.param!.split(':');
  const quiz = byKey.get(key)!;
  const r = outcome(quiz, o, l);
  const quizPath = path(`quiz:${key}`);
  return (
    <>
      <KcHero page={page} title={`${quiz[l].title}: ${r.name}`} lead={q.resultPage.lead} />
      <KcNav current="quizzes" />
      <Section size="sm">
        <div className="mx-auto max-w-3xl space-y-8">
          <section aria-labelledby="out" className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <p className="text-eyebrow font-semibold uppercase text-accent-700">{fmt(q.resultPage.youGot, { o: r.name })}</p>
            <h2 id="out" className="mt-2 text-h3 font-semibold text-ink">{quiz.kind === 'disc' ? quiz.styles[o][l].short : r.text}</h2>
            {quiz.kind === 'disc' && <p className="mt-3 text-[16px] leading-relaxed text-ink">{quiz.styles[o][l].text}</p>}
            <LinkButton to={quizPath} className="mt-6" arrow>{q.resultPage.take}</LinkButton>
          </section>
          {quiz.kind === 'disc' && <StyleDetails s={quiz.styles[o][l]} />}
          {quiz.kind === 'eq' && (
            <section aria-labelledby="tips" className="rounded-2xl border border-line bg-white p-6">
              <h2 id="tips" className="text-h4 font-semibold text-ink">{q.personal.develop}</h2>
              <ul className="mt-3 space-y-2">{quiz.dims[o][l].tips.map(t => <li key={t} className="flex gap-2 text-[15px] text-ink"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />{t}</li>)}</ul>
            </section>
          )}
          {quiz.kind === 'knowledge' && (
            <section aria-labelledby="bands" className="rounded-2xl border border-line bg-white p-6">
              <h2 id="bands" className="text-h4 font-semibold text-ink">{l === 'vi' ? 'Thang kết quả' : 'Result bands'}</h2>
              <ul className="mt-3 space-y-2">{BANDS.map(b => <li key={b} className={`text-[15px] ${b === o ? 'font-semibold text-brand-700' : 'text-ink'}`}>{q.bands[b][0]}: {b === 'xuat-sac' ? '≥ 90%' : b === 'vung-vang' ? '70–89%' : '< 70%'}</li>)}</ul>
            </section>
          )}
          <ShareBox url={abs(pathOf(page.id, l))} title={`${r.name} – ${quiz[l].title}`} />
          {quiz.kind !== 'knowledge' && <Callout tone="warn">{q.personal.disclaimer}</Callout>}
          <OtherQuizzes except={key} />
        </div>
      </Section>
    </>
  );
}
