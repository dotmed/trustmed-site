const { collectionSchema } = require('../lib/resource-seo');

function releases(data) {
  return (data.collections.pressRelease || [])
    .filter(item => !item.data.draft && !item.data.noindex)
    .sort((a, b) => Date.parse(b.data.publishedDate) - Date.parse(a.data.publishedDate));
}

module.exports = {
  seo: {
    title: 'Newsroom | Trust.med Press Releases',
    description: 'Read Trust.med press releases about pharmaceutical supply chain technology, new partnerships and data exchange across the trading partner network.',
    canonical: '/newsroom/'
  },
  eleventyComputed: {
    releases,
    seoSchema: data => collectionSchema(releases(data), data.seo, {
      path: data.seo.canonical,
      title: 'Newsroom',
      listName: 'Trust.med press releases',
      breadcrumbs: [['Home', '/'], ['Newsroom', data.seo.canonical]]
    })
  }
};
