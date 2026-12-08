const {documents,schema}=require('../../../lib/fda-document-pages');
module.exports={
 layout:'layouts/base.njk',fdaDocuments:documents,
 pagination:{data:'fdaDocuments',size:1,alias:'doc',addAllPagesToCollections:true},
 tags:['resourceHub'],updated:'2026-12-08T12:00:00Z',pageCss:'/assets/css/fda-document.css',pageJs:'/assets/js/fda-pdf-reader.js',
 eleventyComputed:{
  permalink:data=>data.doc.path,
  title:data=>data.doc.title+' | Trust.med',
  seo:data=>({title:data.doc.title+' | Trust.med',description:data.doc.summary+' Read the scope, related references, and FDA source.',canonical:data.doc.path,robots:'max-image-preview:large',image:data.doc.cover.src,imageAlt:data.doc.cover.alt,imageWidth:800,imageHeight:1040,imageType:'image/webp'}),
  seoSchema:data=>schema(data.doc)
 }
};
