const origin='https://trust.med';
const path='/solutions/pharmaceutical-data-exchange/';
module.exports={seoSchema:'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':[
 {'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'Trust.med',inLanguage:'en',publisher:{'@id':origin+'/#organization'}},
 {'@type':'WebPage','@id':origin+path+'#webpage',url:origin+path,name:'Pharmaceutical Data Exchange & EPCIS Connectivity | Trust.med',description:'Connect pharmaceutical trading partners, coordinate EPCIS exchange, and plan onboarding or system changes with Trust.med’s data-exchange network.',inLanguage:'en',publisher:{'@id':origin+'/#organization'},mainEntity:{'@id':origin+path+'#service'},breadcrumb:{'@id':origin+path+'#breadcrumbs'}},
 {'@type':'Service','@id':origin+path+'#service',name:'Pharmaceutical data exchange',serviceType:'Pharmaceutical trading-partner connectivity and data exchange',url:origin+path,provider:{'@id':origin+'/#organization'},description:'Partner connectivity, onboarding, routing, transformation, and delivery of pharmaceutical supply-chain data.'},
 {'@type':'BreadcrumbList','@id':origin+path+'#breadcrumbs',itemListElement:[{'@type':'ListItem',position:1,name:'Network',item:origin+'/'},{'@type':'ListItem',position:2,name:'Pharmaceutical data exchange',item:origin+path}]}
]}).replace(/</g,'\\u003c')+'</script>'};
