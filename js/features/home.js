import {subjects, dailyQuestions, totalQuestions} from '../data/bank.js';
import {articleRoster, clinicalPearl} from '../data/articles.js';
import {getState, studyStats} from '../core/storage.js';
import {hash, today, esc, shuffle, rankedPracticeTopics} from '../core/helpers.js';
import {homeHero,subjectCard} from '../components/home-hero.js';
import {studyMetrics} from '../components/study-metrics.js';
import {icon} from '../core/icons.js';

const toolkit = [
  ['target','Mock Tests','/tests/'], ['search','Image MCQs','/qbank/?type=image'],
  ['bookmark','Saved Library','/saved/'], ['refresh','Mistake Vault','/mistakes/'],
  ['clock','Smart Revision','/mistakes/#revision'], ['chart','Insights','/insights/'],
  ['layers','Flashcards','/flashcards/'], ['notebook','Study Notes','/notes/'],
  ['book','Medical Articles','/articles/']
];

function dailyLearning(exam, practice, completed, answered) {
  const session = exam ? ['/exam/', 'Resume Practice', 'Continue your saved test'] :
    practice && practice.index < practice.ids.length
      ? ['/practice/', 'Resume Practice', 'Continue your saved questions']
      : ['/daily/', 'Start Practice', 'Begin with today’s set'];
  const actions = [
    ['play','resume',...session],
    ['calendar','dose','/daily/','Daily Dose',completed?'Review today’s answers':answered?`${answered} answered today`:'10 questions'],
    ['grid','subjects','/#subjects','Explore Subjects','Browse all 19 subjects'],
    ['target','custom','/qbank/','Create Custom Test','Build your own test']
  ];
  return `<section class="v26-daily" aria-labelledby="daily-learning">
    <div class="v26-daily-title">${icon('calendar')}<h2 id="daily-learning">Daily Learning</h2></div>
    <div class="v26-daily-actions">${actions.map(([symbol,tone,path,label,detail])=>`
      <a class="v26-daily-action v26-${tone}" href="${path}" ${path==='/daily/'?'data-action="daily-today"':`data-go="${path}"`}>
        ${icon(symbol)}<span><strong>${label}</strong><small>${detail}</small></span>${icon('arrow')}
      </a>`).join('')}</div>
  </section>`;
}

export function renderHome(daily=[],roster=[]) {
  const state = getState();
  const stats = studyStats();
  const day = today();
  const featured = daily.find(q => q.priority >= 4) || daily[0];
  const pearl = clinicalPearl(roster, day);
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
  const dailyComplete = daily.length > 0 && dailyDone >= daily.length;
  const focus = rankedPracticeTopics(state.answers).find(item => subjects.some(subject =>
    subject.id === item.id && subject.topics.includes(item.topic)));
  const focusRoute = focus ? `/qbank/?subject=${encodeURIComponent(focus.id)}&amp;topic=${encodeURIComponent(focus.topic)}` : '/daily/';
  const exam = state.activeTest;
  const practice = state.activePractice;
  return `<div class="v24-home">
    ${homeHero({total:totalQuestions,subjectCount:subjects.length,showInstall:true,greeting:`${returning && displayName !== 'Future Doctor' ? 'Welcome back' : 'Welcome'}, ${displayName}!`})}
    ${studyMetrics(state, stats, {trends:true,heading:'home-progress'})}
    <div data-home-daily>${dailyLearning(exam,practice,dailyComplete,dailyDone)}</div>
    <div id="guest-sync-reminder"></div>
    <section data-home-picks aria-labelledby="study-picks">
      <h2 class="v24-section-title" id="study-picks">Study Picks</h2>
      <div class="v24-features v25-learning v26-study-picks">
        <article class="v24-feature v25-accent v25-blue"><h3>${icon('book')} Recommended Study</h3>
          <p>${focus ? `${esc(focus.topic)} · ${focus.c} of ${focus.n} attempts correct` : 'Choose a subject you want to strengthen.'}</p>
          <a class="btn secondary" href="${focus ? focusRoute : '#subjects'}" ${focus ? `data-go="${focusRoute}"` : ''}>${focus ? 'Practice this topic' : 'Browse Subjects'}</a></article>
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

    <div data-home-editorial>${editorial.length ? `<section aria-labelledby="home-articles">
      <div class="v24-section-head"><h2 id="home-articles">Medical Articles &amp; Tips</h2><a href="/articles/" data-go="/articles/">All articles ${icon('arrow')}</a></div>
      <div class="v24-articles">${featuredArticles.map((article,i) => `
        <a class="v24-feature v25-accent v25-${['blue','teal','violet'][i%3]}" href="/articles/${encodeURIComponent(article.slug)}/" data-go="/articles/${encodeURIComponent(article.slug)}/">
          <small>${esc(article.category)}${article.readingMinutes > 0 ? ` · ${article.readingMinutes} min read` : ''}</small>
          <h3>${esc(article.title)}</h3><small>${esc(article.subject)}</small><span class="v25-read-link">Read article ${icon('arrow')}</span>
        </a>`).join('')}</div>
    </section>` : ''}</div>
  </div>`;
}

export async function hydrateHomeRecommendations(view) {
  const [daily,roster]=await Promise.all([dailyQuestions(today()).catch(()=>[]),articleRoster()]);
  if(!view.isConnected||!view.querySelector('.v24-home'))return;
  const update=document.createElement('template');
  update.innerHTML=renderHome(daily,roster);
  for(const selector of ['[data-home-daily]','[data-home-picks]','[data-home-editorial]']){
    const region=view.querySelector(selector);
    if(region&&!region.contains(document.activeElement))region.replaceChildren(...update.content.querySelector(selector).childNodes);
  }
}
