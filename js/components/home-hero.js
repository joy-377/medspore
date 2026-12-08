import {icon} from '../core/icons.js';
import {esc} from '../core/helpers.js';

export const formatCount = value => value.toLocaleString('en-IN');

export function homeHero({total, subjectCount, greeting='Welcome, Future Doctor!', showInstall=false}) {
  return `<section class="v24-hero v26-hero" aria-label="Medical study on MedSpore">
    <img class="v26-hero-art" src="/assets/ui-art/medical-study.webp" srcset="/assets/ui-art/medical-study-small.webp 850w, /assets/ui-art/medical-study.webp 1536w" sizes="100vw" alt="" width="1536" height="1024" fetchpriority="high">
    <div class="v24-hero-content">
      <h1 class="v26-greeting">${esc(greeting)}</h1>
      <h2>Stay Curious, <span>Keep Learning.</span></h2>
      <p>High-yield MCQs, clinical articles and focused practice for MBBS students.</p>
      <div class="v24-hero-actions">
        <a class="btn v24-cta" href="/daily/" data-action="daily-today">${icon('play')} Practice MCQs</a>
        <a class="btn v24-cta-secondary" href="/#subjects" data-go="/#subjects">${icon('book')} Explore Subjects</a>
      </div>
      <div class="v26-hero-facts"><span>${icon('zap')} ${formatCount(total)} MCQs</span><span>${icon('layers')} ${subjectCount} Subjects</span>${showInstall?`<button class="v26-hero-install" data-global="install">${icon('download')} Install MedSpore</button>`:''}</div>
    </div>
  </section>`;
}

export function subjectCard(subject, solved) {
  const name = subject.id === 'obg' ? 'Obstetrics & Gynaecology' : subject.name;
  return `<a class="v24-subject v24-subject-${subject.slug}" href="/subjects/${subject.slug}/" data-go="/subjects/${subject.slug}/">
    <img src="/assets/ui-art/${subject.slug}.svg" alt="" width="100" height="100" loading="lazy" decoding="async">
    <h3>${esc(name)}</h3>
    <p><strong>${formatCount(subject.sampleCount)}</strong> MCQs</p>
    <small>${subject.topics.length} topics${solved===undefined?'':` · ${formatCount(solved)} solved`}</small>
  </a>`;
}
