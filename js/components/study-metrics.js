import {dateOffset, esc} from '../core/helpers.js';
import {icon} from '../core/icons.js';
import {formatCount} from './home-hero.js';

export function goalProgress(count, target) {
  const attempts = Math.max(0, Number(count) || 0);
  const goal = Number(target);
  const configured = Number.isFinite(goal) && goal > 0;
  const percent = configured ? Math.round(100 * attempts / goal) : null;
  return {value: configured ? `${attempts}/${goal}` : formatCount(attempts), percent};
}

function measure(answers) {
  const timed = answers.filter(answer=>answer.mode!=='daily' && Number.isFinite(Number(answer.seconds)) && Number(answer.seconds)>0);
  return [
    new Set(answers.map(answer=>answer.id)).size,
    answers.length ? 100 * answers.filter(answer=>answer.correct).length / answers.length : null,
    timed.length ? timed.reduce((total,answer)=>total+Number(answer.seconds),0) / timed.length : null
  ];
}

function compare(answers, days) {
  const begin=dateOffset(1-days), previous=dateOffset(1-2*days), end=dateOffset();
  const current=answers.filter(answer=>answer.date>=begin&&answer.date<=end);
  const earlier=answers.filter(answer=>answer.date>=previous&&answer.date<begin);
  if(!current.length||!earlier.length)return [];
  const metrics=measure(current), baseline=measure(earlier);
  return metrics.map((value,index)=>value===null||baseline[index]===null?null:Math.round((value-baseline[index])*10)/10);
}

function trendText(delta, unit, period) {
  if(delta===null||delta===undefined)return '';
  return `<small>${delta>0?'+':delta<0?'−':''}${Math.abs(delta)}${unit} · ${period}${unit===' s'&&delta<0?' faster':''}</small>`;
}

export function studyMetrics(state, stats, {trends=false, streak=false, heading='study-metrics', hideSpeed=false}={}) {
  const goal=goalProgress(stats.todayCount,state.settings.dailyGoal);
  const week=trends?compare(state.answers,7):[], month=trends?compare(state.answers,30):[];
  const rows=[
    ['solved','target','Questions Solved',formatCount(new Set(state.answers.map(answer=>answer.id)).size),''],
    ['accuracy','check','Accuracy',state.answers.length?`${stats.accuracy}%`:'—',' pp'],
    ['speed','clock','Average Speed',stats.avgSeconds?`${stats.avgSeconds} s`:'—',' s'],
    streak?['goal','flame','Daily Streak',`${stats.streak} days`,'']:['goal','flag','Daily Goal',goal.value,'']
  ];
  return `<section aria-labelledby="${heading}">
    <h2 class="sr-only" id="${heading}">Study progress</h2>
    <div class="v24-metrics v26-metrics ${hideSpeed?'v27-metrics-three':''}">${rows.map(([tone,symbol,label,value,unit],index)=>hideSpeed&&index===2?'':`<div class="v26-metric v26-metric-${tone}">
      <span class="v26-metric-icon">${icon(symbol)}</span>
      <div><h3>${esc(label)}</h3><strong>${esc(value)}</strong>
      ${index===3?(streak?'':goal.percent===null?'<small>No goal set</small>':''):
        trendText(week[index],unit,'7 days vs prior')+trendText(month[index],unit,'30 days vs prior')}
      </div>
      ${index===3&&!streak&&goal.percent!==null?`<span class="v26-goal-ring" role="img" aria-label="${goal.percent}% of daily goal" style="--fill:${Math.min(100,goal.percent)}%">${goal.percent}%</span>`:''}
    </div>`).join('')}</div>
  </section>`;
}
