const origin = 'https://trust.med';
const canonical = '/solutions/pharmaceutical-data-exchange/';
const url = origin + canonical;
const title = 'Pharmaceutical Data Exchange & EPCIS Connectivity | Trust.med';
const description = 'Connect CMOs, 3PLs, distributors and dispensers through Trust.med. Book a 30-minute meeting to plan EPCIS or EDI onboarding, investigate rejected files or change providers.';
const organization = { '@id': origin + '/#organization' };
const graph = [
  { '@type': 'WebSite', '@id': origin + '/#website', url: origin + '/', name: 'Trust.med', inLanguage: 'en', publisher: organization },
  {
    '@type': 'WebPage', '@id': url + '#webpage', url, name: title, description, inLanguage: 'en',
    publisher: organization,
    primaryImageOfPage: { '@type': 'ImageObject', url: origin + '/assets/img/editorial/network-abstract-1280.jpg' },
    isPartOf: { '@id': origin + '/#website' },
    mainEntity: { '@id': url + '#service' }, breadcrumb: { '@id': url + '#breadcrumbs' }
  },
  {
    '@type': 'Service', '@id': url + '#service', name: 'Pharmaceutical data exchange', url,
    serviceType: 'Pharmaceutical trading-partner connectivity and data exchange', provider: organization,
    description: 'Partner onboarding, routing, transformation, delivery and support for EPCIS, EDI, serial numbers and master data.'
  },
  { '@type': 'BreadcrumbList', '@id': url + '#breadcrumbs', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Network', item: origin + '/' },
    { '@type': 'ListItem', position: 2, name: 'Pharmaceutical data exchange', item: url }
  ] }
];
module.exports = {
  title,
  seo: { title, description, canonical, robots: 'max-image-preview:large' },
  seoSchema: '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') + '</script>'
};
