const { servicePageSchema } = require('../lib/resource-seo');

const seo = {
  title: 'Pharmaceutical Data Exchange Pricing | Trust.med',
  description: 'Exchange serialized product data with zero onboarding fees. Trust.med pricing is based on connection count, with lower rates per connection at higher tiers.',
  canonical: '/pricing/',
  robots: 'max-image-preview:large'
};
module.exports = {
  title: seo.title,
  seo,
  seoSchema: servicePageSchema(seo, {
    label: 'Network pricing',
    service: '/solutions/pharmaceutical-data-exchange/',
    name: 'Pharmaceutical data exchange'
  })
};
