const { articleMetadata, articleSchema } = require('../../lib/resource-seo');
const format = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });
const canonical = data => `/newsroom/${data.page.fileSlug}/`;

module.exports = {
  layout: 'layouts/press-release.njk',
  pageCss: '/assets/css/newsroom.css',
  tags: ['pressRelease'],
  author: 'Trust.med',
  category: 'Press release',
  eleventyComputed: {
    permalink: canonical,
    displayDate: data => format.format(new Date(data.publishedDate)),
    seo: data => ({
      ...articleMetadata(data, canonical(data)),
      image: data.image, imageAlt: data.imageAlt, imageHeight: data.imageHeight
    }),
    seoSchema: data => articleSchema(data, canonical(data), {
      type: 'NewsArticle', section: ['Newsroom', '/newsroom/'],
      sources: [{ title: 'EIN Presswire', url: data.wireUrl }]
    })
  }
};
