import {esc} from '../core/helpers.js';

// Study prompts complement the question-bank taxonomy without making clinical recommendations.
const guides = {
  anatomy: [
    'Trace structures across regions, from the limbs and thorax to the head, neck and nervous system.',
    'Sketch a region from memory. Mark its boundaries and contents, then check how the view changes in a cross-section or image.',
  ],
  physiology: [
    'Connect cellular and neuromuscular physiology with cardiovascular, respiratory and renal responses.',
    'Redraw a curve before opening your notes. Name both axes and predict the direction of change before choosing an answer.',
  ],
  biochemistry: [
    'Study biomolecules, enzymes and metabolic pathways by connecting the pathway to its purpose and exam vignette.',
    'Make a blank pathway map. Fill in the substrate, product and regulating step, then compare similar disorders by the clues in the stem.',
  ],
  pathology: [
    'Move from cell injury and inflammation to neoplasia and organ-based patterns.',
    'Build a comparison table with a mechanism, a morphology clue and a finding that would make each alternative less likely.',
  ],
  pharmacology: [
    'Organize drug classes by mechanism across autonomic, cardiovascular and other system topics.',
    'For each question, write the target and effect first. Then explain which detail makes the nearest alternative a poorer match.',
  ],
  microbiology: [
    'Organize organism-identification questions alongside immunology, infection control and diagnostic interpretation.',
    'Keep separate columns for the specimen, the observation and the conclusion the question supports. Review the distractors before moving to another organism group.',
  ],
  forensicMedicine: [
    'Review the language of identification, medical jurisprudence, postmortem findings and injury interpretation.',
    'Separate directly observed findings from inferences in each vignette. Note when a question needs jurisdiction-specific reading before relying on a legal rule.',
  ],
  psm: [
    'Use epidemiology, screening and biostatistics questions to practise interpreting evidence and population measures.',
    'Write the numerator, denominator and target population before calculating a measure. Then restate the result in a sentence.',
  ],
  ent: [
    'Group ear, hearing and vestibular questions separately from nose and throat topics.',
    'Turn audiology and examination vignettes into short comparison cards. Record the one finding that separates the competing answers.',
  ],
  ophthalmology: [
    'Review optics and refraction alongside the eyelid, cornea, lens, and other clinical examination topics in the question bank.',
    'Describe the visible finding before naming the condition in an image question. Then identify the part of the eye the stem is asking about.',
  ],
  medicine: [
    'Study presentations by system, including cardiovascular, respiratory, gastrointestinal and renal medicine.',
    'Summarize each case in one line. Mark whether the question asks for a diagnosis, an interpretation or a next-step decision before selecting an option.',
  ],
  surgery: [
    'Connect general surgical principles with wound healing, trauma, fluid and nutrition questions.',
    'For a case vignette, build a brief timeline. Separate the initial assessment from later management decisions and use the question wording to choose the stage.',
  ],
  obg: [
    'Study reproductive physiology, pregnancy assessment, obstetric presentations and gynecology in distinct groups.',
    'Put pregnancy cases on a timeline first. List the clues that distinguish competing diagnoses, and verify protocol details in current specialist guidance.',
  ],
  pediatrics: [
    'Work through growth, development, nutrition, neonatal topics and childhood conditions in age-specific groups.',
    'Put the child’s age beside the key observation when reviewing a missed question. Compare it with a similar stem from a different age group.',
  ],
  orthopedics: [
    'Connect skeletal anatomy, injury descriptions and examination findings with orthopedic question groups.',
    'Name the bone, joint and image view before interpreting a radiograph prompt. Keep fracture description separate from the decision the exam stem asks for.',
  ],
  psychiatry: [
    'Study symptom patterns, time course and functional impact across the psychiatric question groups.',
    'Build a comparison table with presenting features, duration and the closest differential. Use the distractor explanations to refine the distinctions.',
  ],
  dermatology: [
    'Review lesion vocabulary, distribution and image interpretation before moving through condition-specific questions.',
    'Describe the morphology and distribution in neutral terms before naming a diagnosis. Revisit images after reading the explanations.',
  ],
  radiology: [
    'Practise orientation, modality and systematic image description across the imaging topics.',
    'Start each image question by naming the study and view. Note the visible feature and compare it with the other options before revealing the explanation.',
  ],
  anesthesia: [
    'Organize study around assessment, anesthetic agents, airway concepts and monitoring.',
    'Classify each vignette as preoperative, intraoperative or recovery. Write down the information that changes the interpretation at that stage.',
  ],
};

export function subjectScope(subjectId) {
  return guides[subjectId]?.[0];
}

export function renderSubjectGuide(subject, articles) {
  const guide = guides[subject.id];
  if (!guide) return '';
  const labels = new Set([subject.id, subject.slug, subject.name].map(label => label.toLowerCase()));
  const reading = articles.filter(article =>
    labels.has(article.subject.toLowerCase()) && !article.clinicalReview).slice(0, 3);
  return `<section class="card subject-study-guide" aria-labelledby="subject-study-heading">
    <h2 id="subject-study-heading">How to revise ${esc(subject.name)}</h2>
    <p>${guide[0]}</p><p>${guide[1]}</p>
    ${reading.length ? `<h3>Related reading</h3><ul>${reading.map(article =>
      `<li><a href="/articles/${encodeURIComponent(article.slug)}/">${esc(article.title)}</a></li>`).join('')}</ul>` : ''}
  </section>`;
}
