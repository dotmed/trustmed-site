const { collectionSchema } = require('../lib/resource-seo');
const topicDescriptions = [
 ['Pharmaceutical identifiers','Understand the codes on products, packages, and company records.'],
 ['DSCSA requirements','Find the requirements, dates, and terminology relevant to your role.'],
 ['Data exchange & interoperability','Understand EPCIS event exchange, investigate partner handoffs, and plan end-to-end tests.'],
 ['Traceability operations','Work through packaging relationships and operational exceptions.'],
 ['Technology selection','Explore providers and evaluate services against your needs.']
];
module.exports = {
  eleventyComputed: {
    knowledgeTopics: data => {
      const articles=data.collections.knowledge||[];
      const topics=[...topicDescriptions];
      for(const category of new Set(articles.map(article=>article.data.category)))if(!topics.some(([name])=>name===category))topics.push([category,'']);
      return topics.map(([title,description])=>({title,description,articles:articles.filter(article=>article.data.category===title)})).filter(topic=>topic.articles.length);
    },
    seoSchema: data => collectionSchema(data.collections.knowledge || [], data.seo, {updated:data.updated})
  }
};
