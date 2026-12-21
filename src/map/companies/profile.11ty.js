const {resourceSection}=require('../../../lib/company-resources');
const assessmentBanner=require('../../../lib/assessment/profile-banner.cjs');
const {esc,logo,card,cta,aiBadge}=require('../../../lib/atlas');
const {schema:profileSchema,contactCard}=require('../../../lib/profile-schema');
const links=urls=>(urls||[]).map(url=>`<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(url)} ↗</a></li>`).join('');
module.exports=class {
 data(){return {layout:'layouts/base.njk',pagination:{data:'atlas.providers',size:1,alias:'provider'},permalink:({provider})=>provider.url,navKey:'map',pageCss:'/assets/css/atlas.css',eleventyComputed:{pageJs:({provider})=>provider.id==='itrace-technologies'?'/assets/js/device-rotation.js':undefined,seoSchema:({provider})=>profileSchema(provider),title:({provider})=>`${provider.provider} | Pharmatech Map | Trust.med`,seo:({provider})=>({title:`${provider.provider} | Pharmatech Map`,description:provider.intro,canonical:provider.url})}};}
 render({provider:r,atlas:a,assessment}) {
 const area=a.areas.find(v=>v.id===r.area);
 const typeLabels={
  'Technology + AI enablement services':'Technology & AI services',
  'Services + specialist software':'Software & services',
  'Migration software':'Data migration software',
  'Technology / product':'Technology provider',
  'Services / operator':'Service provider',
  'Enabling technology':'Technology provider',
  'Implementation + ERP solution':'ERP software & implementation'
 };
 const typeLabel=r.record_kind==='Product'?'Software product':typeLabels[r.provider_type];
 if(!typeLabel) throw new Error(`Missing profile type label: ${r.provider_type}`);
 const relationshipLabel=r.ownership?`${['Backed by','Ownership / backing'].includes(r.ownership.display_label)?'Backed by':'Part of'} ${r.ownership.parent_name.replaceAll(' / ', ' and ')}`:'';

 const {overview,capabilityHeadings={},certifications}=r.profileDetails;
 const groups=[];
 r.capabilities.forEach((capability,i)=>{
  if(i===0 || capabilityHeadings[i]) groups.push({title:capabilityHeadings[i],items:[]});
  groups.at(-1).items.push(`<li><span class="atlas-capability-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><span>${esc(capability)}</span></li>`);
 });
 const capabilityLists=groups.map(({title,items})=>
  `${title?`<h3>${esc(title)}</h3>`:''}<ul class="atlas-capabilities">${items.join('')}</ul>`
 ).join('');
 const sources=[...new Set([...r.source_urls,...(r.ai?.source_urls||[]),...(r.ownership?.source_urls||[])])];
 const related=(r.related_provider_ids||[]).map(id=>a.providers.find(v=>v.id===id)).filter(Boolean);
 const similar=a.providers.filter(v=>v.id!==r.id&&v.primary_category===r.primary_category).slice(0,3);
 return `<div class="atlas-page atlas-profile-page" style="--area:${area.color}"><div class="atlas-shell atlas-profile"><nav class="atlas-breadcrumb" aria-label="Breadcrumb"><a href="/map/">Pharmatech Map</a><span>/</span><a href="/map/?area=${r.area}#explore">${esc(area.name)}</a><span>/</span><span aria-current="page">${esc(r.provider)}</span></nav>
 <header class="atlas-profile-hero atlas-profile-overview" style="--area:${area.color}">
   <div class="atlas-profile-context"><a class="atlas-profile-area" href="/map/?area=${r.area}#explore"><span>${area.icon}</span>${esc(area.name)}</a><div class="atlas-profile-logo">${logo(r)}</div></div>
   <div class="atlas-profile-identity"><div><p class="atlas-profile-type">${esc(typeLabel)}</p><h1>${esc(r.provider)}</h1></div></div>
   <p class="atlas-profile-lead">${esc(r.intro)}</p>
   <div class="atlas-profile-tags">${r.ai?(r.id==='trust-med'?'<span class="atlas-card-product" aria-label="Atlas Intelligence"><img src="/assets/img/atlas-globe.svg" width="25" height="25" alt=""><span>Atlas<small>Intelligence</small></span></span>':aiBadge()):''}${relationshipLabel?`<span>${esc(relationshipLabel)}</span>`:''}</div>
   <div class="atlas-profile-actions">${r.website?`<a class="atlas-button atlas-profile-website" href="${esc(r.website.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(r.website.label)} for ${esc(r.provider)} (opens in a new tab)">${esc(r.website.label)} <span aria-hidden="true">↗</span></a>`:''}${r.website?.demoUrl?`<a class="atlas-button" href="${esc(r.website.demoUrl)}" target="_blank" rel="noopener noreferrer">View guided demos <span aria-hidden="true">↗</span></a>`:''}${r.linkedin?`<a class="atlas-button atlas-profile-linkedin" href="${esc(r.linkedin.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(r.provider)} on LinkedIn (opens in a new tab)"><span class="atlas-linkedin-symbol" aria-hidden="true">in</span> Company LinkedIn <span aria-hidden="true">↗</span></a>`:''}</div><div class="atlas-profile-meta"><a class="atlas-profile-attribution" href="/atlas/"><span>Mapped with</span><img src="/assets/img/atlas-globe.svg" width="23" height="23" alt=""><span class="map-atlas-lockup"><b>Atlas</b><small>Intelligence</small></span></a><a class="atlas-profile-reviewed" href="#profile-sources">Research reviewed ${esc(r.reviewed_date)} <span aria-hidden="true">↓</span></a></div>
 </header>
 <div class="atlas-profile-update-prompt"><span>Represent this company?</span> <a href="/map/update-profile/?company=${encodeURIComponent(r.id)}">Enhance or update your profile <span aria-hidden="true">↗</span></a></div>
 <div class="atlas-profile-layout"><aside class="atlas-profile-sidebar" style="--area:${area.color}"><p class="atlas-eyebrow atlas-fit-label" style="--area:${area.color}"><span>WHERE IT FITS</span></p><h2>${esc(r.primary_category)}</h2><p>${esc(r.specialtyDescription)}</p><a href="/map/?area=${r.area}&category=${encodeURIComponent(r.primary_category)}#explore">Explore this specialty →</a><nav class="atlas-profile-sections" aria-label="On this profile"><a href="#profile-capabilities">Capabilities <span aria-hidden="true">↓</span></a>${r.resources?.length?'<a href="#profile-resources">Resources <span aria-hidden="true">↓</span></a>':''}${r.ai?'<a href="#profile-ai">AI offering <span aria-hidden="true">↓</span></a>':''}${r.ownership?'<a href="#profile-relationships">Company relationships <span aria-hidden="true">↓</span></a>':''}${contactCard(r)?'<a href="#profile-contact">Contact details <span aria-hidden="true">↓</span></a>':''}<a href="#profile-sources">Sources &amp; research <span aria-hidden="true">↓</span></a></nav><a class="atlas-profile-atlas-link" href="/atlas/"><span class="atlas-profile-atlas-brand"><img src="/assets/img/atlas-globe.svg" width="30" height="30" alt=""><span>Atlas<small>Intelligence</small></span></span><span class="atlas-profile-atlas-promise">Grow. Understand. Resolve.</span><span class="atlas-profile-atlas-action">Discover Atlas <span aria-hidden="true">↗</span></span></a></aside>
 <div class="atlas-profile-content">${r.id==='itrace-technologies'?assessmentBanner():''}<section id="profile-capabilities"><header class="atlas-capabilities-heading"><p class="atlas-eyebrow">CAPABILITIES</p><h2>What they do.</h2><p>Capabilities documented in this research; specific product scope and deployment requirements should be confirmed with the provider.</p></header>${overview?`<p>${esc(overview)}</p>`:''}${capabilityLists}${certifications?`<h3>Certifications</h3><p>${esc(certifications)}</p>`:''}${r.named_products.length?`<h3>Named offerings</h3><div class="atlas-profile-tags">${r.named_products.map(p=>`<span>${esc(p)}</span>`).join('')}</div>`:''}</section>
 ${resourceSection(r)}
 ${r.ai?`<section class="atlas-ai-section" id="profile-ai"><p class="atlas-eyebrow atlas-ai-heading"><span aria-hidden="true">✦</span> AI IN CONTEXT</p><h2>${esc(r.ai.offering)}</h2><p class="atlas-ai-capability">${esc(r.ai.capability)}</p><p>${esc(r.ai.summary)}</p>${r.ai.outcomes?.length?`<div class="atlas-ai-outcomes">${r.ai.outcomes.map(item=>`<div><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p></div>`).join('')}</div>`:''}<p class="atlas-small">${esc(r.ai.evidence_basis)} · Reviewed ${esc(r.ai.reviewed_date)}</p>${r.id==='trust-med'?'<a class="atlas-text-link" href="/atlas/">Explore what Atlas makes possible →</a>':r.ai.source_urls?.length?`<details><summary>Explore the AI offering</summary><ul class="atlas-sources">${links(r.ai.source_urls)}</ul></details>`:''}</section>`:''}
 ${r.ownership?`<section id="profile-relationships"><p class="atlas-eyebrow">CORPORATE RELATIONSHIPS</p><h2>${esc(r.parent_group)}</h2><p>${esc(r.ownership.relationship_type)}. ${esc(r.ownership.notes)}</p><p class="atlas-small">Reviewed ${esc(r.ownership.reviewed_date)}. Intermediate legal entities may be omitted.</p><details><summary>View ownership evidence</summary><ul class="atlas-sources">${links(r.ownership.source_urls)}</ul></details></section>`:''}
 ${related.length?`<section><h2>Related records</h2><p>Explicit relationships recorded in the research.</p><ul>${related.map(v=>`<li><a href="${v.url}">${esc(v.provider)}</a></li>`).join('')}</ul></section>`:''}
 ${contactCard(r)}
 <details id="profile-sources" class="atlas-profile-sources"><summary>Sources &amp; research date</summary><ul class="atlas-sources">${links(sources)}</ul>${r.evidence_scope?`<h3>What Atlas confirmed</h3><p>${esc(r.evidence_scope)}</p>`:''}${r.verification_status!=='verified'&&r.uncertainty?`<h3>Open research questions</h3><p>${esc(r.uncertainty)}</p>`:''}<p class="atlas-small">Research reviewed ${esc(r.reviewed_date)}.</p></details></div></div>
 ${similar.length?`<section class="atlas-similar"><div class="atlas-section-heading"><div><p class="atlas-eyebrow">CONTINUE EXPLORING</p><h2>In the same specialty.</h2></div><a href="/map/?category=${encodeURIComponent(r.primary_category)}#explore">View all →</a></div><div class="atlas-company-grid">${similar.map(card).join('')}</div></section>`:''}<div id="about-atlas">${cta()}</div></div></div>`;
 }
};
