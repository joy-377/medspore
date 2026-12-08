// Pattern reference: NEET PG 2026 and INI-CET January 2027. Review official bulletins before later sessions.
export const EXAMS = {
  neetpg: {label:'NEET PG · New Pattern', fullQuestions:180, fullMinutes:210, sections:5, correct:4, wrong:-1, multipleChoice:false, source:'https://natboard.edu.in'},
  inicet: {label:'INI-CET · New Pattern',fullQuestions:200,fullMinutes:180,sections:4,correct:1,wrong:-1/3,multipleChoice:true,source:'https://www.aiimsexams.ac.in'}
};
// Only single-best-answer examples are included; INI-CET multiple-correct questions will need new reviewed data.
export function getTestPreset(exam,kind){if(exam==='fmge'&&!EXAMS.fmge)throw new Error('FMGE is awaiting an official bulletin specification.');const x=EXAMS[exam]||EXAMS.neetpg;const factor=kind==='full'?1:kind==='half'?0.5:kind==='mini'?0.25:0;return {count:Math.round(x.fullQuestions*factor),minutes:Math.round(x.fullMinutes*factor),sections:kind==='full'||kind==='half'?x.sections:1};}

// The practice clock is proportional to the checked-in format for this exam.
export function practiceMinutes(exam, count) {
  const pattern = EXAMS[exam] || EXAMS.neetpg;
  return Math.max(1, Math.ceil(count * pattern.fullMinutes / pattern.fullQuestions));
}

// Keep unpublished specifications outside EXAMS. This validates shape and source
// provenance fields, not the medical or examination content of a bulletin.
export function prepareFmgeSpecification(spec) {
  if (!spec || typeof spec !== 'object') throw new TypeError('FMGE bulletin specification is required.');
  const source = new URL(spec.bulletin);
  if (source.protocol !== 'https:' || source.username || source.password || source.port ||
      !['natboard.edu.in', 'www.natboard.edu.in', 'nbe.edu.in', 'www.nbe.edu.in'].includes(source.hostname) ||
      source.pathname === '/') throw new Error('Use the exact official NBEMS bulletin URL.');
  if (typeof spec.session !== 'string' || !spec.session.trim() ||
      typeof spec.bulletinPage !== 'string' || !spec.bulletinPage.trim()) {
    throw new Error('Record the examination session and bulletin page.');
  }
  if (!Array.isArray(spec.parts) || !spec.parts.length || spec.parts.some(part =>
    !Number.isSafeInteger(part?.questions) || part.questions < 1 ||
    !Number.isSafeInteger(part.minutes) || part.minutes < 1 ||
    !['part', 'section'].includes(part.navigation) ||
    !Number.isSafeInteger(part.sections) || part.sections < 1 ||
    (part.navigation === 'section' && part.sections < 2) ||
    (part.navigation === 'part' && part.sections !== 1))) {
    throw new Error('Record each part’s count, time, section count and navigation rule.');
  }
  if (!['single-best-answer', 'multiple-correct', 'mixed'].includes(spec.questionFormat) ||
      !Number.isFinite(spec.correct) || spec.correct <= 0 ||
      !Number.isFinite(spec.wrong) || spec.wrong > 0 || !Number.isFinite(spec.unanswered)) {
    throw new Error('Record question format and separate marks for correct, incorrect and unanswered questions.');
  }
  return structuredClone(spec);
}
