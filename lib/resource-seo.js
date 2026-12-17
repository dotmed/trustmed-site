const ORIGIN = 'https://trust.med';
const organization = { '@id': `${ORIGIN}/#organization` };
const website = { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'Trust.med', publisher: organization, inLanguage: 'en' };
function absolute(path) { return new URL(path, ORIGIN).href; }
function date(value, field) {
  if (!value) return undefined;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) throw new Error(`Invalid resource ${field}: ${value}`);
  return parsed.toISOString();
}
function jsonld(nodes) {
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c')}</script>`;
}
function breadcrumb(path, entries) {
  return { '@type': 'BreadcrumbList', '@id': `${absolute(path)}#breadcrumb`, itemListElement: entries.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(url) })) };
}
function articleMetadata(data, path) {
  for (const key of ['title', 'description', 'category', 'updated', 'author']) {
    if (!data[key]) throw new Error(`Resource ${path} requires ${key}`);
  }
  const modified = date(data.updated, 'updated');
  const published = date(data.publishedDate, 'publishedDate');
  if (published && published > modified) throw new Error(`Resource ${path}: publishedDate is after updated`);
  return { title: `${data.seoTitle || data.title} | Trust.med`, description: data.description, canonical: path,
    ogTitle: data.title, ogDescription: data.description, ogType: 'article',
    articleModified: modified, articlePublished: published, articleAuthor: data.authorUrl || `${ORIGIN}/`, articleSection: data.category,
    robots: 'max-image-preview:large' };
}
function articleSchema(data, path, { type = 'Article', section = ['Knowledge base', '/knowledge-base/'], sources = data.sources } = {}) {
  const seo = articleMetadata(data, path), url = absolute(path);
  const breadcrumbs = breadcrumb(path, [['Home', '/'], section]);
  const page = { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: data.title, description: data.description,
    inLanguage: 'en', isPartOf: { '@id': website['@id'] }, breadcrumb: { '@id': breadcrumbs['@id'] }, mainEntity: { '@id': `${url}#article` } };
  const author = data.author === 'Trust.med'
    ? { '@type': 'Organization', ...organization, name: data.author, url: `${ORIGIN}/` }
    : { '@type': data.authorType || 'Person', name: data.author, url: data.authorUrl };
  if (data.author !== 'Trust.med' && !data.authorUrl) throw new Error(`Resource ${path} requires authorUrl for a named author`);
  const article = { '@type': type, '@id': `${url}#article`, url, headline: data.title, description: data.description,
    mainEntityOfPage: { '@id': page['@id'] }, isPartOf: { '@id': `${absolute(section[1])}#webpage` },
    inLanguage: 'en', articleSection: data.category, author, publisher: organization,
    dateModified: seo.articleModified, datePublished: seo.articlePublished,
    citation: (sources || []).map(source => ({ '@type': 'CreativeWork', name: source.title, url: source.url })) };
  // Only an editorial image actually shown in the article belongs in Article.image.
  if (data.image) article.image = absolute(data.image);
  const terms = (data.glossary || []).flatMap(group => group.terms);
  const termSet = { '@type': 'DefinedTermSet', '@id': `${url}#terms`, name: data.title,
    url, inLanguage: 'en', hasDefinedTerm: terms.map(term => ({
      '@type': 'DefinedTerm', '@id': `${url}#${term.id}`, url: `${url}#${term.id}`,
      name: term.name, alternateName: term.abbreviation, description: term.definition, inDefinedTermSet: { '@id': `${url}#terms` }
    })) };
  if (terms.length) article.hasPart = { '@id': termSet['@id'] };
  const tool = data.interactiveTool ? {
    '@type': 'WebApplication', '@id': `${url}#${data.interactiveTool.id}`,
    url: `${url}#${data.interactiveTool.id}`, name: data.interactiveTool.name,
    description: data.interactiveTool.description, applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any', browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true, inLanguage: 'en', publisher: organization,
    isPartOf: { '@id': page['@id'] }
  } : null;
  if (tool) article.hasPart = [...(terms.length ? [{ '@id': termSet['@id'] }] : []), { '@id': tool['@id'] }];
  return jsonld([website, page, article, breadcrumbs, ...(terms.length ? [termSet] : []), ...(tool ? [tool] : [])]);
}
function collectionSchema(items, seo, options = {}) {
  const path = options.path || '/knowledge-base/', url = absolute(path);
  const visible = items.filter(item => !item.data.noindex && !item.data.draft);
  const breadcrumbs = breadcrumb(path, options.breadcrumbs || [['Home', '/'], ['Knowledge base', path]]);
  const list = { '@type': 'ItemList', '@id': `${url}#references`, name: options.listName || 'Knowledge-base references',
    numberOfItems: visible.length, itemListOrder: 'https://schema.org/ItemListUnordered',
    itemListElement: visible.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.data.title, url: absolute(item.url),
      ...(item.data.documentImage ? {item:{'@type':'DigitalDocument',name:item.data.title,url:absolute(item.url),image:{
        '@type':'ImageObject',contentUrl:absolute(item.data.documentImage.src),url:absolute(item.data.documentImage.src),
        name:item.data.documentImage.name,description:item.data.documentImage.alt,caption:item.data.documentImage.caption,
        width:item.data.documentImage.width,height:item.data.documentImage.height,encodingFormat:'image/webp',
        isBasedOn:item.data.documentImage.source
      }}} : {}) })) };
  return jsonld([website, { '@type': 'CollectionPage', '@id': `${url}#webpage`, url,
    name: options.title || 'Pharmaceutical Supply Chain Knowledge Base', description: seo.description, inLanguage: 'en',
    dateModified: options.updated ? date(options.updated, 'updated') : undefined,
    publisher: organization, isPartOf: { '@id': website['@id'] }, breadcrumb: { '@id': breadcrumbs['@id'] }, mainEntity: { '@id': list['@id'] }
  }, list, breadcrumbs]);
}
function servicePageSchema(seo, { label, service, name }) {
  const url = absolute(seo.canonical);
  const breadcrumbs = breadcrumb(seo.canonical, [['Home', '/'], [label, seo.canonical]]);
  const subject = { '@type': 'Service', '@id': absolute(service) + '#service',
    url: absolute(service), name, provider: organization };
  return jsonld([website, {
    '@type': 'WebPage', '@id': url + '#webpage', url, name: seo.title,
    description: seo.description, inLanguage: 'en', publisher: organization,
    isPartOf: { '@id': website['@id'] }, breadcrumb: { '@id': breadcrumbs['@id'] },
    mainEntity: { '@id': subject['@id'] }
  }, subject, breadcrumbs]);
}
module.exports = { articleMetadata, articleSchema, collectionSchema, servicePageSchema };
