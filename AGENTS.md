# Resource publishing requirements

## Writing style

Do not use em dashes in newly generated or revised content, UI copy, documentation,
metadata, or user-facing responses. Use a comma, colon, parentheses, or a separate
sentence instead. This is a standing user preference.

Balance heading line breaks and check titles, section headings, and card headings
at desktop and mobile widths. Avoid awkward short final lines. Prefer responsive
CSS wrapping and concise wording over forced line breaks or nonbreaking phrases
that can overflow narrow screens.

Table column headings should be concise and stay on one line within their columns.
Balance longer row headings and check table layouts at desktop and mobile widths.
For editable and printable downloads, verify heading fit and column widths; avoid
isolated words or broken tokens at the ends of headings.

## Editorial value and traffic recovery

- Preserve useful historical URLs and their primary search intent when rebuilding
  resources. Keep core definitions discoverable even when changing the format.
- Before drafting, identify the reader's question, desired outcome, distinctive
  practical contribution, and supporting demand evidence. Do not invent search volume.
- Choose the structure for the task. Do not repeat a definition/table/diagram/
  checklist/provider-link formula across resources. Use source-backed explanations, field definitions, decision guidance, or reusable
  artifacts only where they help the reader.
- Add a download only when it serves a specific task with clear inputs and a useful
  output. Do not create a letter or worksheet merely to give every article a download.
- Shared navigation, accessibility, sources, and SEO remain consistent. Map links
  should support a relevant next action rather than appear as a mandatory conclusion.
- Preserve primary-source accuracy. Do not publish fictional cases, invented
  identifiers, simulated records, or fabricated outcomes as teaching examples.
  Use structural rules and clearly identified suggested workflows instead. Blank
  templates may retain bracketed fields for the reader to complete with their own data. Evaluate recovery using post-launch Search Console and engagement data;
  do not promise ranking or traffic gains from formatting changes.

## SEO and structured data requirements

Every new or substantially edited public resource must ship with SEO metadata and
structured data appropriate to its actual content. This is a standing user requirement.

- Knowledge-base references inherit `src/knowledge-base/knowledge-base.11tydata.js`
  and `lib/resource-seo.js`. Supply a unique title, description, category, author,
  and accurate `updated` date. An optional `seoTitle` can shorten the search title.
- Set `publishedDate` only to the actual first publication date of this version,
  when it is deployed. Do not substitute a draft date, file timestamp, or build date.
  Render publication and modification dates consistently in the page and schema.
- Use the appropriate schema: Article plus WebPage for references;
  CollectionPage plus ItemList for libraries; another truthful type for tools.
  Include breadcrumbs, stable canonical-based IDs, author/publisher, language,
  and primary-source citations where applicable. Never invent reviews, ratings,
  credentials, FAQs, or publication dates to fill schema fields.
- Use one canonical URL, descriptive title and meta description, Open Graph and
  Twitter previews, and sitemap inclusion for public indexable resources.
  Article images must represent the content and be visible on the page; title-only
  social cards are not a substitute for a representative Article.image.
- Named authors require an author profile URL and the correct Person/Organization
  type. Editorial images require meaningful imageAlt text.
- Preserve noindex/private routes. Exclude drafts and noindex resources from
  discovery collections and sitemaps. Do not publish unfinished drafts.
- For resources outside the knowledge-base templates, reuse or extend the shared
  helper as appropriate and extend the rendered SEO checks to cover their routes.
- Before delivery: build, run `npm run test:resource-seo`, and run
  `node scripts/check-resource-seo.cjs <build-directory>`. This checks all generated
  knowledge-base references. Verify visible content agrees with markup. Report
  local checks separately from Google's Rich Results Test or live URL Inspection;
  do not claim indexing, rankings, or rich-result eligibility is guaranteed.
