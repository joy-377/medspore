import {esc} from '../core/helpers.js';
// Media contracts: {kind:'diagram',key,alt} or {kind:'image',src:'/assets/...',alt}.
// Never interpolate arbitrary HTML/SVG from user input.
const diagrams={
 'metaphyseal-flow':`<svg viewBox="0 0 610 260" role="img" aria-label="Capillary hairpin bends in a metaphysis near a growth plate"><rect width="610" height="260" rx="16" fill="var(--panel2)"/><rect x="35" y="28" width="540" height="30" rx="7" fill="#bdcedf"/><text x="305" y="49" text-anchor="middle" font-size="15" font-weight="700" fill="#24364e">Growth plate</text><rect x="35" y="208" width="540" height="24" rx="7" fill="#e6b6a8"/><text x="305" y="226" text-anchor="middle" font-size="13" fill="#6d332a">Metaphyseal region</text><g fill="none" stroke-linecap="round" stroke-width="11"><path d="M112 202V95Q112 76 130 76Q148 76 148 95V202" stroke="#e14c59"/><path d="M240 202V95Q240 76 258 76Q276 76 276 95V202" stroke="#e14c59"/><path d="M370 202V95Q370 76 388 76Q406 76 406 95V202" stroke="#e14c59"/></g><g fill="none" stroke="#568ad2" stroke-width="8"><path d="M148 202V128M276 202V128M406 202V128"/></g><path d="M483 107l-55-18" stroke="var(--text)" stroke-width="1.7"/><text x="484" y="103" font-size="12" fill="var(--text)">Hairpin bend</text><text x="484" y="118" font-size="11" fill="var(--muted)">Slow flow</text></svg>`
};
// Only local asset paths and approved source hosts are rendered as remote images.
const imageHosts=new Set(['upload.wikimedia.org','thumb.wikimedia.org','commons.wikimedia.org','wwwn.cdc.gov','www.cdc.gov','huggingface.co','www.clinical-medicine.panafrican-med-journal.com','panafrican-med-journal.com']);
const localPath=s=>typeof s==='string'&&/^\/assets\/[a-z\d/_-]+\.(?:png|jpe?g|webp|svg)$/i.test(s);
function safeHttps(s){try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}}
export function validImageSrc(s){if(localPath(s))return true;if(!safeHttps(s))return false;return imageHosts.has(new URL(s).hostname)}
export function mediaView(media){
 if(!media)return '';
 if(media.kind==='diagram'&&diagrams[media.key])return `<figure class="question-graphic">${diagrams[media.key]}<figcaption>${esc(media.alt||'Teaching schematic; not to scale')}</figcaption></figure>`;
 if(media.kind!=='image'||!validImageSrc(media.src))return '';
 const alt='Medical reference image';const source=[media.sourceUrl,media.creditRegistry,media.originalSrc,media.src].find(safeHttps);const license=safeHttps(media.licenseUrl)?media.licenseUrl:null;
 const credit=source?`<details class="ms-image-credit"><summary>Real image · Credit ↗</summary><div class="ms-credit-info"><p>${esc(media.author||media.credit||'See source record')}</p><p>${esc(media.license||'Individual reuse rights require verification.')}</p><a href="${esc(source)}" target="_blank" rel="noopener noreferrer">Original source ↗</a>${license?` · <a href="${esc(license)}" target="_blank" rel="noopener noreferrer">License ↗</a>`:''}</div></details>`:'';
 return `<figure class="question-graphic ms-image-question"><button type="button" class="ms-image-zoom" data-action="image-open" data-src="${esc(media.src)}" aria-label="Enlarge medical reference image"><img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${esc(media.src)}" alt="${alt}"/><span class="ms-image-zoom-hint" aria-hidden="true">⤢</span></button><p class="ms-image-error" hidden>Image unavailable. ${source?`<a href="${esc(source)}" target="_blank" rel="noopener noreferrer">Open original source ↗</a>`:''} Skip this question if the image is needed.</p>${credit}</figure>`;
}
