const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'_site'),base='https://trust.med';
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const dir=path.join(root,'knowledge-base');
const indexHtml=fs.readFileSync(path.join(dir,'index.html'),'utf8');
const indexNodes=[...indexHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m=>{const x=JSON.parse(m[1]);return x['@graph']||[x]});
const references=indexNodes.find(x=>x['@id']===base+'/knowledge-base/#references');
assert.ok(references,'Knowledge reference list');
const fdaDocuments=require('../lib/fda-document-pages').documents;
const files=[...new Set([...fdaDocuments.map(d=>path.join(root,d.path,'index.html')),path.join(dir,'index.html'),path.join(root,'dscsa-resources/index.html'),path.join(root,'resources/fda-dscsa-letters/index.html'),...references.itemListElement.map(item=>path.join(root,new URL(item.url).pathname,'index.html')),...fs.readdirSync(dir,{withFileTypes:true}).filter(x=>x.isDirectory()).map(x=>path.join(dir,x.name,'index.html'))])];
files.push(path.join(root,'solutions/pharmaceutical-data-exchange/index.html'));
files.push(path.join(root,'pricing/index.html'));
files.push(path.join(root,'newsroom/index.html'));
files.push(path.join(root,'blog/ai-medical-device-traceability/index.html'));
files.push(path.join(root,'blog/gs1-us-pdg-blueprint/index.html'));
const meta=(html,key)=>[...html.matchAll(/<meta\b[^>]*>/g)].find(m=>m[0].includes(`="${key}"`))?.[0].match(/content="([^"]*)"/)?.[1];
for(const file of files){
 const html=fs.readFileSync(file,'utf8'),route='/'+path.relative(root,path.dirname(file)).split(path.sep).join('/')+'/',url=base+route;
 const schemas=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m=>{const x=JSON.parse(m[1]);return x['@graph']||[x]});
 const get=type=>schemas.filter(x=>x['@type']===type);
 assert.equal((html.match(/<h1\b/g)||[]).length,1,route+' h1');
 assert.equal((html.match(/rel="canonical"/g)||[]).length,1);assert.ok(html.includes(`rel="canonical" href="${url}"`));
 assert.ok(html.match(/<title>[^<]+<\/title>/));assert.ok(meta(html,'description'));
 assert.equal(meta(html,'og:url'),url);assert.ok(meta(html,'og:title'));assert.ok(meta(html,'og:description'));
 assert.equal(meta(html,'twitter:card'),'summary_large_image');assert.ok(meta(html,'twitter:title'));assert.ok(meta(html,'twitter:description'));
 const image=meta(html,'og:image');assert.ok(image?.startsWith(base+'/'));assert.ok(fs.existsSync(path.join(root,new URL(image).pathname)));
 assert.equal(get('Organization').length,1);assert.equal(get('BreadcrumbList').length,1);assert.equal(get('WebSite').length,1);
 assert.ok(sitemap.includes(`<loc>${url}</loc>`));assert.ok(!meta(html,'robots')?.includes('noindex'));
 if(route==='/pricing/'){
  const [page]=get('WebPage'),[service]=get('Service');
  assert.equal(page.url,url);
  assert.equal(page.description,meta(html,'description'));
  assert.equal(page.mainEntity['@id'],service['@id']);
  assert.equal(service['@id'],base+'/solutions/pharmaceutical-data-exchange/#service');
  assert.equal(service.provider['@id'],base+'/#organization');
  assert.ok(html.includes('<dt>Onboarding</dt><dd>$0</dd>'));
  assert.ok(html.includes('<dt>Ongoing support</dt><dd>Included</dd>'));
  assert.match(html, /<dt>Network service<\/dt>\s*<dd>[^<]*connection count determines your pricing tier/i);
  assert.ok(image.includes('/assets/social/pricing-'));
  assert.ok(page.description.includes('zero onboarding fees'));
  assert.ok(page.description.includes('connection count'));
  assert.deepEqual([...html.matchAll(/<a [^>]*data-meeting="([^"]+)"[^>]*>/g)].map(m=>m[1]),['hero']);
  console.log('PASS '+route);
  continue;
 }
 if(route==='/newsroom/'){
  const [page]=get('CollectionPage'),[list]=get('ItemList');
  assert.equal(page.url,url);
  assert.equal(page.mainEntity['@id'],list['@id']);
  assert.ok(list.numberOfItems>=2);
  const links=[...html.matchAll(/<a href="(\/newsroom\/[^"]+\/)"/g)].map(m=>base+m[1]);
  assert.deepEqual(list.itemListElement.map(item=>item.url),links);
  assert.equal(list.numberOfItems,links.length);
  assert.match(indexHtml,/<footer\b[^>]*>[\s\S]*href="\/newsroom\/">Newsroom<\/a>/);
  for(const link of links)files.push(path.join(root,new URL(link).pathname,'index.html'));
  console.log('PASS '+route);
  continue;
 }
 if(route.startsWith('/newsroom/')){
  const [article]=get('NewsArticle');
  assert.equal(article.url,url);
  assert.equal(get('WebPage')[0].mainEntity['@id'],article['@id']);
  assert.equal(article.isPartOf['@id'],base+'/newsroom/#webpage');
  assert.equal(article.datePublished,meta(html,'article:published_time'));
  assert.equal(article.dateModified,meta(html,'article:modified_time'));
  assert.ok(html.includes(`datetime="${article.datePublished}"`));
  assert.ok(html.includes(`<h1>${article.headline}</h1>`));
  assert.equal(article.image,image);
  assert.ok(html.includes(`src="${new URL(image).pathname}"`));
  assert.ok(html.includes(`href="${article.citation[0].url}"`));
  console.log('PASS '+route);
  continue;
 }
 if(route==='/solutions/pharmaceutical-data-exchange/'){
  assert.equal(get('WebPage').length,1);assert.equal(get('Service').length,1);assert.equal(get('Article').length,0);
  assert.equal(get('WebPage')[0].mainEntity['@id'],get('Service')[0]['@id']);
  assert.equal(get('Service')[0].provider['@id'],base+'/#organization');
  assert.equal(get('Service')[0].url,url);
  assert.equal(get('WebPage')[0].description,meta(html,'description'));
  assert.ok(image.includes('/assets/social/pharmaceutical-data-exchange-'));
  const home=fs.readFileSync(path.join(root,'index.html'),'utf8');
  const script=fs.readFileSync(path.join(root,'assets/js/data-exchange.js'),'utf8');
  for(const focus of ['connect-partners','exchange-data','change-providers']){
   assert.ok(home.includes(`href="${route}?focus=${focus}"`));
   assert.ok(script.includes(`'${focus}':`));
  }
  const bookingLinks = [...html.matchAll(/<a [^>]*data-meeting="([^"]+)"[^>]*>/g)];
  assert.deepEqual(bookingLinks.map(link=>link[1]),['hero','new-connections','existing-connections','system-change','closing']);
  for(const [link] of bookingLinks)assert.ok(link.includes('href="https://cal.com/dan-kraciun-mh1m2u/partner-introduction-meeting"'));
  for(const id of ['scope-title','existing-connections','system-change','new-connections'])assert.ok(html.includes(`id="${id}"`));
 }else if(route==='/knowledge-base/'){
  assert.equal(get('CollectionPage').length,1);assert.equal(get('Article').length,0);assert.equal(meta(html,'og:type'),'website');
  const list=get('ItemList')[0];assert.equal(list.numberOfItems,list.itemListElement.length);
  assert.equal(list.numberOfItems,(html.match(/class="kb-directory-card"/g)||[]).length);
  for(const item of list.itemListElement)assert.ok(html.includes(`href="${new URL(item.url).pathname}"`));
  assert.equal(get('ItemList').length,1,'Only the reference collection remains');
  assert.ok(!html.includes('kb-download-card'),'Retired download cards are absent');
 }else if((route==='/dscsa-resources/'||route==='/resources/fda-dscsa-letters/')){
  assert.equal(get('CollectionPage').length,1);assert.equal(get('Article').length,0);assert.equal(meta(html,'og:type'),'website');
  const page=get('CollectionPage')[0],list=get('ItemList')[0];
  assert.equal(page.mainEntity['@id'],list['@id']);
  assert.equal(list.numberOfItems,(html.match(/class="fda-document"/g)||[]).length);
  assert.equal(list.numberOfItems,list.itemListElement.length);
  assert.ok(sitemap.includes(`<loc>${url}</loc><lastmod>${page.dateModified}</lastmod>`));
  for(const item of list.itemListElement){
   assert.equal(new URL(item.url).hostname,'trust.med');
   assert.ok(html.includes(`href="${new URL(item.url).pathname}"`));
  }
 }else if(route.startsWith('/dscsa-resources/documents/')){
  const doc=fdaDocuments.find(d=>d.path===route);assert.ok(doc);
  assert.equal(get('WebPage').length,1);assert.equal(get('DigitalDocument').length,1);assert.equal(get('Article').length,0);
  const page=get('WebPage')[0],document=get('DigitalDocument')[0];
  assert.equal(page.mainEntity['@id'],document['@id']);assert.equal(page.url,url);
  assert.ok(html.includes(doc.reading.purpose.replace(/&/g,'&amp;')));
  assert.equal(meta(html,'og:image'),base+doc.cover.src);
  assert.ok(html.includes((doc.pdf||doc.url).replace(/&/g,'&amp;')));
  for(const related of doc.related)assert.ok(fs.existsSync(path.join(root,related.path,'index.html')));
  if(doc.hosted){
   const bytes=fs.readFileSync(path.join(root,doc.hosted.url));
   assert.equal(require('node:crypto').createHash('sha256').update(bytes).digest('hex'),doc.hosted.sha256);
   assert.ok(html.includes('data-pdf-url="'+doc.hosted.url+'"'));
   assert.ok(!sitemap.includes('<loc>'+base+doc.hosted.url+'</loc>'));
  }else{assert.ok(!html.includes('<object'));}
 }else{
  assert.equal(get('Article').length,1);assert.equal(get('WebPage').length,1);assert.equal(meta(html,'og:type'),'article');
  const a=get('Article')[0];assert.equal(a.url,url);assert.equal(a.mainEntityOfPage['@id'],url+'#webpage');
  assert.equal(a.dateModified,meta(html,'article:modified_time'));assert.ok(html.includes(`datetime="${a.dateModified.slice(0,10)}"`));
  assert.ok(sitemap.includes(`<loc>${url}</loc><lastmod>${a.dateModified}</lastmod>`));
  assert.equal(a.datePublished,meta(html,'article:published_time'));
  for(const c of a.citation)assert.ok(html.includes(c.url.replace(/&/g,'&amp;'))||html.includes(c.url)||html.includes('href="'+c.url.replace(base,'')+'"'));
  if(route.startsWith('/blog/')){
   assert.equal(a.isPartOf['@id'],base+'/blog/#webpage');
   assert.equal(a.image,image);
   assert.ok(html.includes('src="'+new URL(image).pathname+'"'));
   assert.ok(fs.readFileSync(path.join(root,'blog/index.html'),'utf8').includes('href="'+route+'"'));
  }
  const glossary=get('DefinedTermSet')[0];
  if(glossary){
   assert.equal(glossary.hasDefinedTerm.length,(html.match(/class="kb-glossary-term"/g)||[]).length);
   for(const term of glossary.hasDefinedTerm){
    assert.ok(html.includes(`id="${new URL(term.url).hash.slice(1)}"`));
    assert.ok(html.includes(term.description));
   }
   const redirects=fs.readFileSync(path.join(root,'_redirects'),'utf8');
   assert.ok(!redirects.split('\n').some(line=>line.trim().startsWith(route+' ')),'Glossary must not redirect away');
  }
 }
 console.log(`PASS ${route}`);
}
console.log('Resource SEO checks passed (local generated HTML; not Google validation).');
