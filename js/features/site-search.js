import {subjects} from '../data/bank.js';
import {articleRoster} from '../data/articles.js';
import {esc} from '../core/helpers.js';
import {openModal} from '../components/layout.js';

export async function openSiteSearch(){
  openModal('Search MedSpore', `<label class="field">Search subjects, topics, articles or a question ID
    <input class="input" id="site-search" type="search" autocomplete="off"></label>
    <p class="muted" id="site-search-status" role="status">Enter a subject, topic, article title or question ID.</p>
    <ul class="v26-search-results" id="site-search-results"></ul>`);
  const input=document.getElementById('site-search');
  const output=document.getElementById('site-search-results');
  const status=document.getElementById('site-search-status');
  input.focus();
  const pages=subjects.flatMap(subject=>[
    [subject.name,'Subject',`/subjects/${subject.slug}/`],
    ...subject.topics.map(topic=>[topic,subject.name,`/qbank/?subject=${encodeURIComponent(subject.id)}&topic=${encodeURIComponent(topic)}`])
  ]);
  let entries=pages;
  function render(){
    const query=input.value.trim().toLowerCase();
    if(!query){output.replaceChildren();status.textContent='Enter a subject, topic, article title or question ID.';return}
    const words=query.split(/\s+/);
    const matches=entries.filter(row=>words.every(word=>`${row[0]} ${row[1]}`.toLowerCase().includes(word)));
    if(/^\d{1,8}$/.test(query))matches.unshift([`Question ID ${query}`,'Open question by permanent ID',`/question/?id=${query}`]);
    const visible=matches.slice(0,18);
    status.textContent=matches.length?`Showing ${visible.length} of ${matches.length} results.`:'No matches. Try another term.';
    output.innerHTML=visible.map(([label,kind,href])=>`<li><a href="${esc(href)}" data-go="${esc(href)}"><strong>${esc(label)}</strong><small>${esc(kind)}</small></a></li>`).join('');
  }
  input.addEventListener('input',render);
  const articles=await articleRoster();
  if(input.isConnected){
    entries=[...pages,...articles.map(article=>[article.title,article.category,`/articles/${encodeURIComponent(article.slug)}/`])];
    render();
  }
}
