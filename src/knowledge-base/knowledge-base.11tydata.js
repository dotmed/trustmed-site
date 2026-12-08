const { articleMetadata, articleSchema } = require('../../lib/resource-seo');
function canonical(data) { return data.resourcePath || `/knowledge-base/${data.page.fileSlug}/`; }
module.exports = {
  layout: 'layouts/knowledge-article.njk',
  tags: ['knowledge'],
  pageCss: '/assets/css/knowledge.css',
  author: 'Trust.med',
  eleventyComputed: {
    permalink: canonical,
    seo: data => articleMetadata(data, canonical(data)),
    seoSchema: data => articleSchema(data, canonical(data))
  }
};
