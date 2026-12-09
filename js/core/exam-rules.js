export function scoreReviews(reviews, marking) {
  const correct = reviews.filter(item => item.answer !== null && item.correct).length;
  const answered = reviews.filter(item => item.answer !== null).length;
  const wrong = answered - correct;
  return {
    correct, wrong, skipped: reviews.length - answered,
    score: Number((correct * marking.correct + wrong * marking.wrong).toFixed(2)),
    maxScore: Number((reviews.length * marking.correct).toFixed(2)),
    accuracy: answered ? Math.round(100 * correct / answered) : 0
  };
}

// A deadline is absolute. Lock elapsed sections even after tab suspension.
export function examClock(test, now) {
  if (test.paused || now < test.endsAt) return {state: 'current'};
  const duration = test.secondsPerSection * 1000;
  if (test.section + 1 >= test.sections || !Number.isFinite(duration) || duration <= 0) return {state: 'finished'};
  const crossed = Math.floor((now - test.endsAt) / duration) + 1;
  const section = test.section + crossed;
  if (section >= test.sections) return {state: 'finished'};
  const endsAt = test.endsAt + crossed * duration;
  return {state: 'advance', section, index: section * test.sectionSize, endsAt, sectionBeganAt: endsAt - duration};
}
