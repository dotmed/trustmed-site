const {test}=require('node:test');const assert=require('node:assert/strict');
const {articleMetadata,articleSchema,collectionSchema}=require('../../lib/resource-seo');
const data={title:'NDC reference',description:'A practical reference.',category:'Identifiers',author:'Trust.med',updated:'2026-12-04T12:00:00Z',sources:[{title:'FDA',url:'https://www.fda.gov/'}]};
const route='/knowledge-base/example/';
const graph=s=>JSON.parse(s.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''))['@graph'];
test('draft date never becomes publication date; explicit dates agree with metadata',()=>{
 const a=graph(articleSchema({...data,date:'2020-01-01'},route)).find(x=>x['@type']==='Article');
 assert.equal(a.datePublished,undefined);assert.equal(a.dateModified,'2026-12-04T12:00:00.000Z');
 const d={...data,publishedDate:'2026-12-01T12:00:00Z'};
 assert.equal(graph(articleSchema(d,route)).find(x=>x['@type']==='Article').datePublished,articleMetadata(d,route).articlePublished);
});
test('resource validation rejects missing metadata, invalid dates and unidentified authors',()=>{
 assert.throws(()=>articleMetadata({...data,description:''},route),/description/);
 assert.throws(()=>articleMetadata({...data,updated:'bad'},route),/Invalid/);
 assert.throws(()=>articleMetadata({...data,publishedDate:'2027-01-01'},route),/after/);
 assert.throws(()=>articleSchema({...data,author:'A writer'},route),/authorUrl/);
});
test('article graph has consistent identities, sources and safe serialization',()=>{
 const markup=articleSchema({...data,title:'Reference </script><script>alert(1)</script>'},route);
 assert.equal((markup.match(/<script/g)||[]).length,1);
 const nodes=graph(markup),a=nodes.find(x=>x['@type']==='Article'),p=nodes.find(x=>x['@type']==='WebPage');
 assert.equal(a.mainEntityOfPage['@id'],p['@id']);assert.equal(p.mainEntity['@id'],a['@id']);
 assert.equal(a.author.url,'https://trust.med/');assert.equal(a.citation[0].url,data.sources[0].url);
 assert.equal(a.image,undefined);
});
test('collection contains only discoverable resources and correct breadcrumbs',()=>{
 const items=[{url:route,data},{url:'/hidden/',data:{...data,noindex:true}},{url:'/draft/',data:{...data,draft:true}}];
 const nodes=graph(collectionSchema(items,{description:'Library'}));const list=nodes.find(x=>x['@type']==='ItemList');
 assert.equal(list.numberOfItems,1);assert.equal(list.itemListElement[0].url,'https://trust.med'+route);
 assert.deepEqual(nodes.find(x=>x['@type']==='BreadcrumbList').itemListElement.map(x=>x.position),[1,2]);
});
test('historical top-level resource uses the same URL for output, canonical and schema',()=>{
 const computed=require('../../src/knowledge-base/knowledge-base.11tydata.js').eleventyComputed;
 const resource={...data,resourcePath:'/dscsa-timeline/',page:{fileSlug:'dscsa-timeline'}};
 assert.equal(computed.permalink(resource),'/dscsa-timeline/');
 assert.equal(computed.seo(resource).canonical,'/dscsa-timeline/');
 const article=graph(computed.seoSchema(resource)).find(x=>x['@type']==='Article');
 assert.equal(article.url,'https://trust.med/dscsa-timeline/');
 assert.equal(computed.permalink({...data,page:{fileSlug:'example'}}),'/knowledge-base/example/');
});
test('glossary schema uses the same term definitions and anchors as its content data',()=>{
 const glossary=require('../../lib/content/dscsa-glossary.json');
 const nodes=graph(articleSchema({...data,glossary},'/dscsa-terms-and-definitions/'));
 const set=nodes.find(x=>x['@type']==='DefinedTermSet');
 const terms=glossary.flatMap(group=>group.terms);
 assert.equal(set.hasDefinedTerm.length,terms.length);
 assert.equal(new Set(terms.map(t=>t.id)).size,terms.length);
 for(const [i,t] of terms.entries()){
  assert.equal(set.hasDefinedTerm[i].description,t.definition);
  assert.equal(set.hasDefinedTerm[i].url,`https://trust.med/dscsa-terms-and-definitions/#${t.id}`);
  for(const related of t.related)assert.ok(terms.some(term=>term.id===related));
 }
});
test('FDA library and letters view describe their visible official sources',()=>{
 const library=require('../../lib/fda-library');
 const all=library(),letters=library(true);
 assert.ok(all.documents.length>letters.documents.length);
 assert.ok(letters.documents.every(d=>['Exemption letter','Warning letter','Untitled letter','Closeout letter'].includes(d.type)));
 assert.equal(new Set(all.documents.map(d=>d.id)).size,all.documents.length);
 for(const doc of all.documents){
  assert.equal(new URL(doc.url).hostname,'www.fda.gov');
  if(doc.pdf)assert.match(doc.pdf,/^https:\/\/www\.fda\.gov\/media\/\d+\/download/);
  if(doc.replacement)assert.ok(all.documents.some(d=>d.id===doc.replacement));
  for(const related of doc.relatedDocuments){assert.ok(related.title);assert.ok(all.documents.some(d=>d.id===related.id));}
  assert.ok(doc.cover.alt.includes(doc.title));assert.equal(doc.cover.width,800);assert.equal(doc.cover.height,1040);
  assert.ok(require('node:fs').existsSync(require('node:path').join(__dirname,'../../src',doc.cover.src)));
  assert.ok(doc.roles.length);assert.ok(doc.summary);assert.ok(doc.reviewed);
 }
 for(const [view,path] of [[all,'/dscsa-resources/'],[letters,'/resources/fda-dscsa-letters/']]){
  const nodes=graph(view.eleventyComputed.seoSchema({seo:{description:'FDA documents'},heading:'FDA library',updated:'2026-12-08T12:00:00Z'}));
  const page=nodes.find(x=>x['@type']==='CollectionPage'),list=nodes.find(x=>x['@type']==='ItemList');
  assert.equal(page.url,'https://trust.med'+path);
  assert.equal(page.dateModified,'2026-12-08T12:00:00.000Z');
  assert.equal(nodes.some(x=>x['@type']==='Article'),false);
  assert.equal(list.numberOfItems,view.documents.length);
  assert.deepEqual(list.itemListElement.map(x=>x.url),view.documents.map(d=>'https://trust.med'+d.path));
  for(const [i,entry] of list.itemListElement.entries()){
   assert.equal(entry.item.image['@type'],'ImageObject');
   assert.equal(entry.item.image.contentUrl,'https://trust.med'+view.documents[i].cover.src);
   assert.equal(entry.item.image.description,view.documents[i].cover.alt);
  }
 }
});

test('FDA document pages preserve source provenance and keep PDF snapshots out of search',()=>{
 const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
 const {documents,schema}=require('../../lib/fda-document-pages');
 const policy=fs.readFileSync(path.join(__dirname,'../../netlify.toml'),'utf8');
 assert.match(policy,/for = "\/assets\/downloads\/fda\/\*"[\s\S]*X-Robots-Tag = "noindex"/);
 for(const doc of documents){
  assert.ok(doc.reading.purpose);assert.ok(doc.reading.questions.length>=2);assert.ok(doc.related.length);
  const nodes=graph(schema(doc));const page=nodes.find(x=>x['@type']==='WebPage');
  assert.equal(page.url,'https://trust.med'+doc.path);assert.equal(page.datePublished,undefined);
  assert.equal(nodes.find(x=>x['@type']==='DigitalDocument').url,doc.pdf||doc.url);
  if(doc.hosted){
   const bytes=fs.readFileSync(path.join(__dirname,'../../src',doc.hosted.url));
   assert.equal(bytes.subarray(0,5).toString(),'%PDF-');assert.equal(bytes.length,doc.hosted.bytes);
   assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),doc.hosted.sha256);
   assert.equal(doc.hosted.source,doc.pdf);
  }
 }
 const middleware=require('../../lib/fda-pdf-headers');let headers={};
 middleware({url:'/assets/downloads/fda/verification.pdf'},{setHeader:(key,value)=>headers[key]=value},()=>{});
 assert.equal(headers['X-Robots-Tag'],'noindex');assert.equal(headers['Content-Disposition'],'inline');
 headers={};middleware({url:'/dscsa-resources/documents/verification/'},{setHeader:(key,value)=>headers[key]=value},()=>{});assert.deepEqual(headers,{});
});
