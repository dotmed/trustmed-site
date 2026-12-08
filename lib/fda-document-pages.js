const records=require('./content/fda-dscsa-documents.json');
const covers=require('./content/fda-document-covers.json');
const hosted=require('./content/fda-hosted-documents.json');
const notes=require('./content/fda-document-reading-notes.json');
const origin='https://trust.med';
const route=id=>`/dscsa-resources/documents/${id}/`;
const formatDate=value=>value?new Intl.DateTimeFormat('en-US',{month:'long',...(value.length===10?{day:'numeric'}:{}),year:'numeric',timeZone:'UTC'}).format(new Date(value.length===7?value+'-01':value)):'Issue date not listed';
const documents=records.map(record=>({...record,path:route(record.id),dateLabel:formatDate(record.date),cover:covers[record.id],hosted:hosted[record.id],reading:notes[record.id],
 related:[...new Set([...(record.relatedDocuments||[]).map(r=>r.id),...(record.replacement?[record.replacement]:[]),...notes[record.id].related])].map(id=>{const r=records.find(r=>r.id===id);if(!r)throw Error('Missing FDA reference '+id);return {title:r.title,path:route(id),type:r.type,dateLabel:formatDate(r.date)};})}));
function schema(doc){const url=origin+doc.path,source=doc.pdf||doc.url;const image={'@type':'ImageObject',contentUrl:origin+doc.cover.src,width:800,height:1040,description:doc.cover.alt,caption:doc.cover.caption,isBasedOn:source};
const document={'@type':'DigitalDocument','@id':url+'#document',name:doc.title,description:doc.summary,url:source,publisher:{'@type':'GovernmentOrganization',name:'U.S. Food and Drug Administration',url:'https://www.fda.gov/'},image,
 ...(doc.hosted?{encoding:{'@type':'MediaObject',contentUrl:origin+doc.hosted.url,encodingFormat:'application/pdf',contentSize:String(doc.hosted.bytes)}}:{})};
const graph=[{'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'Trust.med'},
 {'@type':'WebPage','@id':url+'#webpage',url,name:doc.title+' | FDA document reference',description:doc.summary,dateModified:'2026-12-08T12:00:00.000Z',inLanguage:'en',publisher:{'@id':origin+'/#organization'},isPartOf:{'@id':origin+'/#website'},mainEntity:{'@id':document['@id']},primaryImageOfPage:image,citation:source,breadcrumb:{'@id':url+'#breadcrumb'}},document,
 {'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:[['Home','/'],['FDA document library','/dscsa-resources/'],[doc.title,doc.path]].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:origin+path}))}];
return '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')+'</script>';}
module.exports={documents,route,schema};
