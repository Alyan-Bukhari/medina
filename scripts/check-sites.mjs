import fs from 'node:fs';
import assert from 'node:assert/strict';
import {resolveRoute, MAIN, HEIGHTS, MALL, SLUGS, projectUrl} from '../lib/site-routing.js';
const pages=JSON.parse(fs.readFileSync('dist/site-manifest.json','utf8'));
for(const page of pages) {
 const html=fs.readFileSync('dist/'+page.file,'utf8');
 assert.equal((html.match(/rel="canonical"/g)||[]).length,1,page.url+' canonical count');
 assert.ok(html.includes(`rel="canonical" href="${page.url}"`),page.url);
 assert.equal((html.match(/<h1\b/g)||[]).length,1,page.url+' H1 count');
 assert.equal((html.match(/name="description"/g)||[]).length,1,page.url+' description count');
 assert.ok(!/realtek/i.test(html),page.url+' unrelated brand');
 for(const match of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) JSON.parse(match[1]);
 const r=resolveRoute(page.url);assert.equal(r.kind,'rewrite',page.url);assert.ok(fs.existsSync('dist'+r.path),r.path);
 for(const match of html.matchAll(/href="(https:\/\/(?:www\.madinadevelopers\.com\.pk|www\.(?:madinadeveloper|madinaheights|madinamallandresidency)\.com)[^"#]*)/g)) {
  const r=resolveRoute(match[1].replace(/&amp;/g,'&'));assert.notEqual(r.kind,'notfound',page.url+' link '+match[1]);
 }
}
for(const host of ['madinadevelopers.pk','www.madinadevelopers.pk','madinadevelopers.com.pk','madinadeveloper.com','www.madinadeveloper.com']) {
 assert.equal(resolveRoute('https://'+host+'/?utm_source=test').url,MAIN+'/?utm_source=test');
}
for(const [id,slug] of Object.entries(SLUGS)) {
 for(const origin of [MAIN]) {
  assert.equal(resolveRoute(origin+'/project.html?id='+id).url,projectUrl(id));
  assert.equal(resolveRoute(origin+'/project-'+id+'.html').url,projectUrl(id));
 }
 assert.equal(resolveRoute(projectUrl(id)+'?id=wrong').url,projectUrl(id));
}
for(const origin of [MAIN]){
 assert.equal(resolveRoute(origin+'/does-not-exist/').kind,'notfound');
 assert.equal(resolveRoute(origin+'/project.html?id=invalid').kind,'notfound');
 assert.equal(resolveRoute(origin+'/sites/mall/index.html').kind,'notfound');
 for(const p of ['/robots.txt','/sitemap.xml']) assert.ok(fs.existsSync('dist'+resolveRoute(origin+p).path));
 assert.equal(resolveRoute(origin+'/blogs/').kind,'rewrite');
 assert.equal(resolveRoute(origin+'/blogs/madina-mall-residency-lahore/').kind,'rewrite');
 assert.equal(resolveRoute(origin+'/blogs/best-areas-to-invest-in-property-in-lahore-2027/').kind,'rewrite');
 assert.equal(resolveRoute(origin+'/blogs.html').url,MAIN+'/blogs/');
}
assert.equal(resolveRoute(MAIN+'/projects/madina-mall-residency/?id=upcoming').url,MAIN+'/projects/madina-mall-residency/');
assert.equal(resolveRoute(MAIN+'/projects/madina-heights/').kind,'rewrite');
assert.equal(resolveRoute('https://madinaheights.com/').url,MAIN+'/projects/madina-heights/');
for (const slug of ['madina-heights-1','madina-heights-2','madina-heights-3','madina-heights-4','madina-heights-5','madina-silver-heights']) {
 assert.equal(resolveRoute(HEIGHTS+'/projects/'+slug+'/').url,MAIN+'/projects/'+slug+'/');
}
assert.equal(resolveRoute('https://madinamallandresidency.com/').url,MAIN+'/projects/madina-mall-residency/');
for (const file of ['index.html','projects.html','project-2.html','project-upcoming.html']) {
 const html=fs.readFileSync('dist/'+file,'utf8');
 const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
 const site=graph.filter(n=>n['@type']==='WebSite');assert.equal(site.length,1);assert.equal(site[0].name,'Madina Developers');assert.ok(site[0].alternateName.includes('madinadeveloper.com'));
}
console.log(`PASS: ${pages.length} canonical pages, metadata, structured data, internal links, aliases, legacy routes and project-domain redirects.`);
