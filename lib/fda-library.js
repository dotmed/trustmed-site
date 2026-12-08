const records = require('./content/fda-dscsa-documents.json');
const covers = require('./content/fda-document-covers.json');
const { collectionSchema } = require('./resource-seo');
const letterTypes = new Set(['Exemption letter', 'Warning letter', 'Untitled letter', 'Closeout letter']);
function documents(lettersOnly) {
  return records.filter(r => !lettersOnly || letterTypes.has(r.type)).sort((a,b) => (b.date || '').localeCompare(a.date || '') || a.title.localeCompare(b.title)).map(r => ({
    ...r, path: `/dscsa-resources/documents/${r.id}/`, cover: covers[r.id], dateLabel: r.date ? new Intl.DateTimeFormat('en-US', {month:'long', ...(r.date.length === 10 ? {day:'numeric'} : {}),year:'numeric',timeZone:'UTC'}).format(new Date(r.date.length === 7 ? r.date+'-01' : r.date)) : 'Issue date not listed',
    search: [r.title,r.summary,r.notes,r.topic,r.type,r.date,...r.roles].filter(Boolean).join(' '),
    replacementTitle: records.find(x => x.id === r.replacement)?.title,
    relatedDocuments: (r.relatedDocuments || []).map(link => ({...link, title: records.find(x => x.id === link.id)?.title}))
  }));
}
module.exports = function(lettersOnly = false) {
 const docs = documents(lettersOnly), route=lettersOnly?'/resources/fda-dscsa-letters/':'/dscsa-resources/';
 return {
  documents: docs, lettersOnly,
  types: [...new Set(docs.map(d=>d.type))].sort(), roles: [...new Set(docs.flatMap(d=>d.roles))].sort(),
  topics: [...new Set(docs.map(d=>d.topic))].sort(), statuses: [...new Set(docs.map(d=>d.status))].sort(),
  eleventyComputed: { seoSchema: data => collectionSchema(docs.map(d=>({url:d.path,data:{title:d.title,documentImage:{...d.cover,name:d.title}}})),data.seo,{
   path:route,title:data.heading,listName:lettersOnly?'FDA letters mentioning DSCSA':'FDA DSCSA document library',updated:data.updated,
   breadcrumbs:[['Home','/'],['DSCSA document library','/dscsa-resources/'],...(lettersOnly?[['FDA letters',route]]:[])]
  }) }
 };
};
