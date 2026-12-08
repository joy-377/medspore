import assert from 'node:assert/strict';

const namespace = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const origin = 'https://medspore.pages.dev';
const limit = 50_000;
const xml = (root, entries) => `<?xml version="1.0" encoding="UTF-8"?>\n<${root} xmlns="${namespace}">${entries.join('')}</${root}>\n`;
const loc = url => `<loc>${url.replaceAll('&', '&amp;')}</loc>`;
const groups = new Map([['subjects','subjects'],['topics','topics'],['articles','articles'],['solved-mcqs','solved']]);
const urlset = (routes,dates) => xml('urlset',routes.map(route=>`<url>${loc(origin+route)}${dates.has(route)?`<lastmod>${dates.get(route)}</lastmod>`:''}</url>`));

export function sitemapFiles(routes,{split=false,lastModified=new Map()}={}){
  assert(routes.length && new Set(routes).size===routes.length,'Sitemap routes are empty or duplicated');
  for(const route of routes){
    assert(/^\/(?:[a-zA-Z0-9_-]+\/)*(?:[a-zA-Z0-9_.-]+\.html)?$/.test(route),'Invalid sitemap route: '+route);
  }
  for(const [route,date] of lastModified){
    assert(routes.includes(route) && typeof date==='string' && /^\d{4}-\d{2}-\d{2}$/.test(date) &&
      Number.isFinite(Date.parse(date)) && new Date(date).toISOString().slice(0,10)===date,'Invalid sitemap modification: '+route);
  }
  if(!split&&routes.length<=limit)return new Map([['sitemap.xml',urlset(routes,lastModified)]]);
  const buckets=new Map();
  for(const route of routes){
    const group=groups.get(route.split('/')[1])||'main';
    if(!buckets.has(group))buckets.set(group,[]);
    buckets.get(group).push(route);
  }
  const childFiles=new Map();
  for(const [group,members] of buckets){
    for(let i=0;i<members.length;i+=limit){
      childFiles.set(`sitemaps/${group}${i?'-'+(i/limit+1):''}.xml`,urlset(members.slice(i,i+limit),lastModified));
    }
  }
  const index=xml('sitemapindex',[...childFiles.keys()].map(file=>`<sitemap>${loc(origin+'/'+file)}</sitemap>`));
  return new Map([['sitemap.xml',index],...childFiles]);
}

// The generated-file validator counts leaf URLs. The Python route gate also
// verifies XML namespaces, indexing directives, canonical URLs and HTTP.
export function generatedSitemapUrls(read){
  const list=source=>[...source.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1].replaceAll('&amp;','&'));
  const master=read('sitemap.xml');
  if(!master.includes('<sitemapindex '))return list(master);
  return list(master).flatMap(uri=>{
    assert(/^https:\/\/medspore\.pages\.dev\/sitemaps\/[a-z0-9-]+\.xml$/.test(uri),'Invalid child sitemap '+uri);
    return list(read(new URL(uri).pathname.slice(1)));
  });
}
