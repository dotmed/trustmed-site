const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const code = fs.readFileSync('src/assets/js/map-company-submit.js', 'utf8');
const html = fs.readFileSync('_site/map/submit-company/index.html', 'utf8');
assert.ok(html.includes('name="company-submission" data-netlify="true"'));
assert.ok(html.includes('name="form-name" value="company-submission"'));
assert.ok(html.includes('netlify-honeypot="_honey"'));
assert.ok(!html.includes('action="https://formsubmit.co/'));
assert.ok(fs.readFileSync('_site/map/update-profile/index.html','utf8').includes('action="https://formsubmit.co/'));
function scenario(fetch, hostname='trust.med') {
 const button={disabled:false,textContent:'Submit for review'},status={hidden:true,textContent:''};let submit,redirect,timeout;
 const form={action:'https://trust.med/map/submit-company/thank-you/',reportValidity:()=>true,querySelector:s=>s==='[type="submit"]'?button:status,addEventListener:(name,fn)=>submit=fn,setAttribute(){},removeAttribute(){}};
 vm.runInNewContext(code,{document:{querySelector:()=>form},location:{hostname},window:{location:{assign:url=>redirect=url}},fetch,URLSearchParams,FormData:class { constructor(){return [['form-name','company-submission'],['company_name','Example & Co'],['_honey','']]} },AbortController,setTimeout:fn=>(timeout=fn,1),clearTimeout(){}});
 return {button,status,send:()=>submit({preventDefault(){}}),timeout:()=>timeout(),redirect:()=>redirect};
}
(async()=>{
 let calls=0,release;
 const good=scenario((url,options)=>{calls++;assert.ok(options.body.includes('form-name=company-submission'));assert.ok(options.body.includes('company_name=Example+%26+Co'));return new Promise(r=>release=r)});
 const first=good.send();await good.send();assert.equal(calls,1);assert.equal(good.button.disabled,true);release({ok:true});await first;assert.ok(good.redirect().endsWith('/thank-you/'));
 const bad=scenario(async()=>({ok:false}));await bad.send();assert.equal(bad.button.disabled,false);assert.ok(bad.status.textContent.includes('entries are still here'));assert.equal(bad.redirect(),undefined);
 const slow=scenario((url,options)=>new Promise((resolve,reject)=>options.signal.addEventListener('abort',()=>reject(Object.assign(new Error(),{name:'AbortError'})))));const pending=slow.send();slow.timeout();await pending;assert.ok(slow.status.textContent.includes('before retrying'));assert.equal(slow.button.disabled,false);
 const local=scenario(()=>{throw Error('Local preview must not send')},'localhost');await local.send();assert.ok(local.status.textContent.includes('local preview'));
 console.log('PASS: Netlify markup, encoded fields, duplicate-click guard, success, server failure, timeout, local preview, and existing update form.');
})().catch(e=>{console.error(e);process.exit(1)});
