const {load,esc}=require('../lib/atlas');
module.exports=class {
 data(){return {permalink:'/sitemap.xml',eleventyExcludeFromCollections:true};}
 render({collections}){
  const skip=/^\/(?:404(?:\.html|\/)|map\/(?:update-profile|submit-company)\/)/;
  const urls=new Set(['/', '/map/', ...load().providers.map(r=>r.url)]);
  const modified=new Map();
  const libraryImages=Object.values(require('../lib/content/fda-document-covers.json'));
  for(const item of collections.all){
   const url=item.data.seo?.canonical||item.url;
   if(url?.startsWith('/')&&url.endsWith('/')&&!skip.test(url)&&!item.data.noindex&&!item.data.draft){
    urls.add(url);
    if((url.startsWith('/blog/')||url.startsWith('/knowledge-base/')||item.data.tags?.includes('knowledge')||item.data.tags?.includes('resourceHub'))&&item.data.updated)modified.set(url,new Date(item.data.updated).toISOString());
   }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${[...urls].sort().map(u=>`  <url><loc>https://trust.med${esc(u)}</loc>${modified.has(u)?`<lastmod>${modified.get(u)}</lastmod>`:''}${u==='/dscsa-resources/'?libraryImages.map(image=>`<image:image><image:loc>https://trust.med${esc(image.src)}</image:loc></image:image>`).join(''):''}</url>`).join('\n')}\n</urlset>`;
 }
};
