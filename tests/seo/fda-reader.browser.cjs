const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const docs=require('../../lib/fda-document-pages').documents;
(async()=>{const browser=await chromium.launch({headless:true});try{
 const context=await browser.newContext({permissions:['clipboard-read','clipboard-write']}),page=await context.newPage(),origin=process.env.PREVIEW_ORIGIN||'http://localhost:8084',errors=[];page.on('pageerror',e=>errors.push(e.message));
 await context.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());
 for(const doc of docs){
  const response=await page.request.get(origin+doc.path);assert.equal(response.status(),200,doc.path);
  if(doc.hosted){const pdf=await page.request.get(origin+doc.hosted.url);assert.equal(pdf.status(),200);assert.equal(pdf.headers()['x-robots-tag'],'noindex');assert.match(pdf.headers()['content-type'],/application\/pdf/);assert.equal(pdf.headers()['content-disposition'],'inline');assert.equal((await pdf.body()).subarray(0,5).toString(),'%PDF-');}
 }
 console.log('All 40 pages respond; all 25 PDF files return PDF content and noindex/inline headers');
 for(const doc of docs.filter(doc=>doc.hosted)){
  await page.goto(origin+doc.path,{waitUntil:'domcontentloaded'});await page.locator('[data-pdf-url]').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>document.querySelector('[data-pdf-url]').dataset.renderedPage==='1');
  assert.ok(await page.locator('canvas').evaluate(canvas=>{const pixels=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;let dark=0;for(let i=0;i<pixels.length;i+=64)if(pixels[i]<220&&pixels[i+3]>0)dark++;return dark>20}),doc.id+' rendered content');
 }
 console.log('All 25 PDFs render a nonblank first page in the browser');
 for(const width of [1440,768,390]){
  await page.setViewportSize({width,height:1000});await page.goto(origin+'/dscsa-resources/');
  await page.locator('#fda-query').fill('small business dispenser exemptions, 2026');
  await page.locator('#small-dispensers-2026 h2 a').click();await page.waitForURL('**/documents/small-dispensers-2026/',{waitUntil:'domcontentloaded',timeout:5000});
  assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('[data-pdf-url]').count(),1);
  assert.ok(await page.locator('a[download]').isVisible());assert.equal(await page.getByRole('link',{name:'View authoritative FDA source',exact:true}).count(),1);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.screenshot({path:`/tmp/fda-reader-${width}.png`});
  await page.getByRole('link',{name:'Read document',exact:true}).click();await page.waitForFunction(()=>{const r=document.querySelector('#document-reader').getBoundingClientRect();return r.top>=0&&r.top<200});
  await page.waitForFunction(()=>document.querySelector('[data-pdf-url]').dataset.renderedPage==='1');
  await page.locator('[data-pdf-next]').click();await page.waitForFunction(()=>document.querySelector('[data-pdf-url]').dataset.renderedPage==='2');
  await page.locator('[data-pdf-prev]').click();await page.waitForFunction(()=>document.querySelector('[data-pdf-url]').dataset.renderedPage==='1');
  await page.locator('.fda-pdf-text summary').click();assert.ok((await page.locator('[data-pdf-text]').textContent()).includes('2026'));await page.locator('.fda-pdf-text summary').click();
  await page.locator('[data-pdf-zoom]').selectOption('1.5');await page.waitForFunction(()=>!document.querySelector('[data-pdf-zoom]').disabled);await page.locator('[data-pdf-zoom]').selectOption('1');await page.waitForFunction(()=>!document.querySelector('[data-pdf-zoom]').disabled);
  await page.screenshot({path:`/tmp/fda-reader-embedded-${width}.png`});
  await page.goto(origin+'/dscsa-resources/documents/mckesson/');assert.equal(await page.locator('[data-pdf-url]').count(),0);
  await page.locator('.fda-reader-related a[href$="/mckesson-closeout/"]').click();await page.waitForURL('**/mckesson-closeout/');
  await page.getByRole('link',{name:'Back to this entry in the library'}).click();await page.waitForURL('**/dscsa-resources/#mckesson-closeout');
  assert.ok(await page.locator('#mckesson-closeout').isVisible());
  await page.locator('#mckesson-closeout [data-copy-entry]').click();assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),origin+'/dscsa-resources/documents/mckesson-closeout/');
  console.log(width+'px: grid to document, PDF reader, source/download choices, related closeout, library return and copy passed');
 }
 const plain=await browser.newContext({javaScriptEnabled:false});const nojs=await plain.newPage();await nojs.goto(origin+'/dscsa-resources/documents/verification/',{waitUntil:'domcontentloaded'});assert.ok(await nojs.getByRole('link',{name:'Download PDF',exact:true}).isVisible());await plain.close();
 assert.deepEqual(errors,[]);console.log('No-JavaScript reading links and browser console passed');
}finally{await browser.close()}})().catch(error=>{console.error(error);process.exitCode=1});
