import {hash, shuffle} from '../core/helpers.js';

let rosterRequest;

export function articleRoster() {
  rosterRequest ??= fetch('/data/articles/index.json').then(response => {
    if (!response.ok) throw new Error('Article catalogue unavailable');
    return response.json();
  }).catch(() => {
    rosterRequest = undefined;
    return [];
  });
  return rosterRequest;
}

export function clinicalPearl(articles, date) {
  const tips = articles.filter(article => article.category === 'Clinical Tips' && !article.clinicalReview);
  const dayNumber = Math.floor(Date.parse(date + 'T12:00:00Z') / 86_400_000);
  return shuffle(tips, hash('MedSpore clinical pearls 2026'))[dayNumber % tips.length];
}
