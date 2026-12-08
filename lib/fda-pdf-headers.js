// Mirror the Netlify PDF response policy in Eleventy's local preview.
module.exports=function fdaPdfHeaders(req,res,next){
 if(/^\/assets\/downloads\/fda\/[^/?]+\.pdf(?:\?|$)/.test(req.url)){
  res.setHeader('X-Robots-Tag','noindex');
  res.setHeader('Content-Type','application/pdf');
  res.setHeader('Content-Disposition','inline');
  res.setHeader('X-Content-Type-Options','nosniff');
 }
 next();
};
