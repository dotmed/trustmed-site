(() => {
 const root=document.querySelector('[data-fda-library]'); if(!root) return;
 const form=root.querySelector('form'),list=root.querySelector('.fda-documents'),rows=[...list.children];
 const keys=['query','type','role','topic','status','sort'];
 const controls=Object.fromEntries(keys.map(k=>[k,root.querySelector('#fda-'+k)]));
 const normalize=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 function restore(){const params=new URLSearchParams(location.search); for(const k of keys){const c=controls[k],v=params.get(k)|| (k==='sort'?'newest':''); c.value=v;if(c.tagName==='SELECT'&&c.selectedIndex<0)c.value=k==='sort'?'newest':'';}}
 function apply(sync=true){
  const terms=normalize(controls.query.value.trim()).split(/\s+/).filter(Boolean);
  let count=0;
  for(const row of rows){row.hidden=!(terms.every(t=>normalize(row.dataset.search).includes(t))&&['type','topic','status'].every(k=>!controls[k].value||row.dataset[k]===controls[k].value)&&(!controls.role.value||row.dataset.roles.split('|').includes(controls.role.value))); if(!row.hidden)count++;}
  rows.sort((a,b)=>controls.sort.value==='title'?a.dataset.title.localeCompare(b.dataset.title):!a.dataset.date&&!b.dataset.date?0:!a.dataset.date?1:!b.dataset.date?-1:(controls.sort.value==='oldest'?1:-1)*a.dataset.date.localeCompare(b.dataset.date));
  if(rows.some((row,index)=>list.children[index]!==row))rows.forEach(row=>list.append(row));
  root.querySelector('#fda-count').textContent=`${count} of ${rows.length} documents`;
  root.querySelector('.fda-empty').hidden=count!==0;
  if(sync){const url=new URL(location.href);keys.forEach(k=>{const v=controls[k].value.trim();if(v&&!(k==='sort'&&v==='newest'))url.searchParams.set(k,v);else url.searchParams.delete(k);});history.replaceState(null,'',url);}
 }
 function revealTarget(){let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}const target=rows.find(r=>r.id===id);if(target?.hidden){form.reset();apply();}if(target)target.scrollIntoView({block:'start'});}
 const copyTimers=new WeakMap();
 root.querySelectorAll('[data-copy-entry]').forEach(button=>{
  button.hidden=false;
  button.addEventListener('click',async()=>{
   const actions=button.closest('.fda-document-actions'),status=actions.querySelector('.fda-copy-status'),fallback=actions.querySelector('.fda-copy-fallback');
   const url=new URL(`/dscsa-resources/documents/${button.dataset.copyEntry}/`,location.origin);
   clearTimeout(copyTimers.get(button));button.disabled=true;status.textContent='';fallback.hidden=true;
   try{
    if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(url.href);
    button.textContent='Copied';status.textContent='Entry link copied to clipboard.';
    copyTimers.set(button,setTimeout(()=>{button.textContent='Copy link';},2000));
   }catch{
    button.textContent='Copy link';fallback.hidden=false;const input=fallback.querySelector('input');input.value=url.href;input.focus();input.select();
    status.textContent='Automatic copying is unavailable. Copy the selected entry address.';
   }finally{button.disabled=false;}
  });
 });
 form.hidden=false;restore();apply(false);revealTarget();
 form.addEventListener('submit',e=>e.preventDefault());
 form.addEventListener('input',()=>apply());
 form.addEventListener('change',()=>apply());
 form.addEventListener('reset',()=>setTimeout(()=>apply(),0));
 addEventListener('popstate',()=>{restore();apply(false);revealTarget();});
 root.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#"]');
  if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const hash=link.getAttribute('href'),target=document.getElementById(hash.slice(1));
  if(!target)return;
  event.preventDefault();event.stopPropagation();
  history.pushState(null,'',hash);revealTarget();
  target.scrollIntoView({block:'start'});
 },true);
 addEventListener('hashchange',revealTarget);
})();
