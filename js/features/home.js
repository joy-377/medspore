import {subjects, dailyQuestions, totalQuestions} from '../data/bank.js';
import {articleRoster, clinicalPearl} from '../data/articles.js';
import {getState, studyStats} from '../core/storage.js';
import {hash, today, esc, shuffle, rankedPracticeTopics} from '../core/helpers.js';
import {icon} from '../core/icons.js';

const format = value => value.toLocaleString('en-IN');
const toolkit = [
  ['target','Mock Tests','/tests/'], ['search','Image MCQs','/qbank/?type=image'],
  ['bookmark','Saved Library','/saved/'], ['refresh','Mistake Vault','/mistakes/'],
  ['clock','Smart Revision','/mistakes/#revision'], ['chart','Insights','/insights/'],
  ['layers','Flashcards','/flashcards/'], ['notebook','Study Notes','/notes/'],
  ['book','Medical Articles','/articles/']
];

const headlines = [
  ['Learn today.', 'Heal tomorrow.'], ['Small steps.', 'Strong foundations.'],
  ['Study with', 'a purpose.'], ['Learn deeply.', 'Care better.'],
  ['Practice today.', 'Build confidence.'], ['Stay curious.', 'Keep learning.'],
  ['Build knowledge.', 'Grow confidence.']
];

function progressCard(tone, symbol, label, value, info = '') {
  return `<div class="v24-metric v24-metric-${tone}">
    <span class="v24-metric-art" aria-hidden="true">${icon(symbol)}</span>
    <strong>${esc(value)}</strong>
    <h3>${esc(label)}</h3>${info}
  </div>`;
}

function subjectCard(subject, solved) {
  const name = subject.id === 'obg' ? 'Obstetrics & Gynaecology' : subject.name;
  return `<a class="v24-subject v24-subject-${subject.slug}" href="/subjects/${subject.slug}/" data-go="/subjects/${subject.slug}/">
    <img src="/assets/ui-art/${subject.slug}.svg" alt="" width="100" height="100" loading="lazy" decoding="async">
    <h3>${esc(name)}</h3>
    <p><strong>${format(subject.sampleCount)}</strong> MCQs</p>
    <small>${subject.topics.length} topics · ${format(solved)} solved</small>
  </a>`;
}

function resumeRow(session, url, detail) {
  return `<section class="v24-utility">
    <div><h2>Continue Learning</h2><p>${esc(session.title)} · ${detail}</p></div>
    <a class="btn secondary" href="${url}" data-go="${url}">Resume ${icon('arrow')}</a>
  </section>`;
}

export async function renderHome() {
  const state = getState();
  const stats = studyStats();
  const day = today();
  const [daily, roster] = await Promise.all([dailyQuestions(day).catch(() => []), articleRoster()]);
  const featured = daily.find(q => q.priority >= 4) || daily[0];
  const pearl = clinicalPearl(roster, day);
  const [headline, emphasis] = headlines[Math.floor(Date.parse(day) / 86_400_000) % headlines.length];
  const editorial = shuffle(roster.filter(article => !article.clinicalReview),hash(day));
  const longer = editorial.filter(article => article.readingMinutes >= 2).slice(0,2);
  const featuredArticles = [...new Set([...longer,...editorial])].slice(0,6);
  const distinct = new Map();
  for (const answer of state.answers) {
    if (!distinct.has(answer.subjectId)) distinct.set(answer.subjectId, new Set());
    distinct.get(answer.subjectId).add(answer.id);
  }
  const returning = state.answers.length || state.results.length || state.activePractice || state.activeTest || state.profile.name !== 'Medical Student';
  const displayName = state.profile.name === 'Medical Student' ? 'Future Doctor' : state.profile.name.trim() || 'Future Doctor';
  const dailyDone = new Set(state.answers.filter(a => a.mode === 'daily' && a.sessionDate === day).map(a => a.id)).size;
  const dailyTarget = state.settings.dailyGoal;
  const dailyComplete = daily.length > 0 && dailyDone >= daily.length;
  const dailyLabel = dailyComplete ? 'Review Today’s MCQs' : 'Solve Today’s MCQs';
  const timeInfo = '<button class="v24-metric-info" type="button" data-action="speed-info" aria-label="How average speed is calculated">i</button>';
  const focus = rankedPracticeTopics(state.answers).find(item => subjects.some(subject =>
    subject.id === item.id && subject.topics.includes(item.topic)));
  const focusRoute = focus ? `/qbank/?subject=${encodeURIComponent(focus.id)}&amp;topic=${encodeURIComponent(focus.topic)}` : '/daily/';
  const exam = state.activeTest;
  const practice = state.activePractice;
  return `<div class="v24-home">
    <header class="v24-welcome">
      <div><h1>${returning && displayName !== 'Future Doctor' ? 'Welcome back' : 'Welcome'}, ${esc(displayName)}!</h1></div>
      <div class="v25-welcome-actions"><button class="btn secondary small" data-global="install">${icon('download')} Install<span class="v25-install-full"> MedSpore</span></button>
      ${stats.streak ? `<a class="v24-streak" href="/insights/" data-go="/insights/">${icon('flame')} ${stats.streak} day${stats.streak === 1 ? '' : 's'}</a>` : ''}</div>
    </header>

    <section class="v24-hero">
      <img class="v24-hero-art" src="/assets/ui-art/white-coat.svg" alt="" width="280" height="215" fetchpriority="high">
      <div class="v24-hero-content">
        <span class="v24-bank-size">${format(totalQuestions)} MCQs</span>
        <h2>${headline} <span>${emphasis}</span></h2>
        <p>One concept closer to the doctor you want to be.</p>
        <div class="v24-hero-actions">
          <a class="btn v24-cta" href="/daily/" data-action="daily-today">${icon('zap')} ${dailyLabel}</a>
          <a class="btn v24-cta-secondary" href="/qbank/" data-go="/qbank/">Create Custom Test ${icon('arrow')}</a>
        </div>
      </div>
    </section>

    <section aria-labelledby="home-progress">
      <h2 class="v24-section-title" id="home-progress">Your Progress</h2>
      <div class="v24-metrics">
        ${progressCard('solved','check','Questions Solved',format(new Set(state.answers.map(a => a.id)).size))}
        ${progressCard('accuracy','target','Accuracy',state.answers.length ? stats.accuracy + '%' : '—')}
        ${progressCard('speed','clock','Average Time',stats.avgSeconds ? stats.avgSeconds + ' s' : '—',timeInfo)}
        ${progressCard('goal','flag','Daily Goal',`${stats.todayCount}/${dailyTarget}`,`<progress max="${dailyTarget}" value="${Math.min(stats.todayCount,dailyTarget)}" aria-label="Daily attempts completed"></progress>`)}
      </div>
    </section>

    ${exam ? resumeRow(exam,'/exam/',`${Object.keys(exam.answers).length}/${exam.count} answered`) : ''}
    ${practice && practice.index < practice.ids.length ? resumeRow(practice,'/practice/',`Question ${practice.index + 1} of ${practice.ids.length}`) : ''}
    <section aria-labelledby="daily-learning">
      <h2 class="v24-section-title" id="daily-learning">Daily Learning</h2>
      <div class="v24-features v25-learning">
        <article class="v24-feature v25-accent v25-teal"><h3>${icon('zap')} Daily Dose</h3>
          <p>${dailyComplete ? 'Today’s set is complete.' : dailyDone ? `${dailyDone} of ${daily.length} answered today.` : 'Ten questions for today’s practice.'}</p>
          <a class="btn secondary" href="/daily/" data-action="daily-today">${dailyComplete ? 'Review Daily Dose' : dailyDone ? 'Resume Daily Dose' : 'Start Daily Dose'}</a></article>
        <article class="v24-feature v25-accent v25-blue"><h3>${icon('book')} Recommended Study</h3>
          <p>${focus ? `${esc(focus.topic)} · ${focus.c} of ${focus.n} attempts correct` : 'Choose a subject you want to strengthen.'}</p>
          <a class="btn secondary" href="${focus ? focusRoute : '#subjects'}" ${focus ? `data-go="${focusRoute}"` : ''}>${focus ? 'Practice this topic' : 'Explore Subjects'}</a></article>
        ${featured ? `<article class="v24-feature v25-accent v25-gold"><h3>${icon('brain')} ${featured.priority >= 4 ? 'High-Yield MCQ' : 'Featured MCQ'}</h3>
          <p>${esc(featured.prompt.length > 144 ? featured.prompt.slice(0,141).trimEnd() + '…' : featured.prompt)}</p>
          <a class="btn secondary" href="/question/?id=${encodeURIComponent(featured.questionId)}" data-go="/question/?id=${encodeURIComponent(featured.questionId)}">Try Question</a></article>` : ''}
        ${pearl ? `<article class="v24-feature v25-accent v25-violet"><h3>${icon('stethoscope')} Clinical Pearl</h3>
          <p>${esc(pearl.title)}</p><a class="btn secondary" href="/articles/${encodeURIComponent(pearl.slug)}/" data-go="/articles/${encodeURIComponent(pearl.slug)}/">Read Clinical Pearl</a></article>` : ''}
      </div>
    </section>

    <section id="subjects" aria-labelledby="home-subjects">
      <div class="v24-section-head"><h2 id="home-subjects">Explore MBBS Subjects</h2><span>${subjects.length} subjects</span></div>
      <div class="v24-subjects">${subjects.map(subject => subjectCard(subject,distinct.get(subject.id)?.size || 0)).join('')}</div>
    </section>

    <section aria-labelledby="home-tools">
      <h2 class="v24-section-title" id="home-tools">Study Toolkit</h2>
      <div class="v24-toolkit">${toolkit.map(([symbol,label,href],i) => `<a class="v25-accent v25-${['blue','violet','teal','gold'][i%4]}" href="${href}" data-go="${href}">${icon(symbol)}<span>${label}</span>${icon('chevron')}</a>`).join('')}</div>
    </section>

    ${editorial.length ? `<section aria-labelledby="home-articles">
      <div class="v24-section-head"><h2 id="home-articles">Medical Articles &amp; Tips</h2><a href="/articles/" data-go="/articles/">All articles ${icon('arrow')}</a></div>
      <div class="v24-articles">${featuredArticles.map((article,i) => `
        <a class="v24-feature v25-accent v25-${['blue','teal','violet'][i%3]}" href="/articles/${encodeURIComponent(article.slug)}/" data-go="/articles/${encodeURIComponent(article.slug)}/">
          <small>${esc(article.category)}${article.readingMinutes > 0 ? ` · ${article.readingMinutes} min read` : ''}</small>
          <h3>${esc(article.title)}</h3><small>${esc(article.subject)}</small><span class="v25-read-link">Read article ${icon('arrow')}</span>
        </a>`).join('')}</div>
    </section>` : ''}
    <footer class="v24-home-links">
      <button class="btn secondary" data-global="install">${icon('download')} Install MedSpore</button>
      <nav aria-label="Learning and editorial information">
        <a href="/image-based-mcqs/">Image-based MCQs</a><a href="/mock-tests/neet-pg/">NEET PG</a><a href="/mock-tests/ini-cet/">INI-CET</a>
        <a href="/medical-disclaimer/">Medical Disclaimer</a><a href="/editorial-policy/">Editorial Policy</a><a href="/image-credits/">Image Credits</a>
      </nav>
    </footer>
  </div>`;
}
