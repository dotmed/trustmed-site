---
title: "DSCSA terms and definitions: a practical reference"
seoTitle: "DSCSA Glossary: Identifiers, EPCIS & Verification"
description: "Search 26 DSCSA and technical terms. Distinguish NDC, GTIN, SNI, verification, tracing, EPCIS, and return association, with primary sources and practical guides."
resourcePath: /dscsa-terms-and-definitions/
category: "DSCSA requirements"
pageJs: /assets/js/dscsa-glossary.js
templateEngineOverride: njk,md
date: 2026-12-07T12:00:00Z
updated: 2026-12-08T12:00:00Z
sections:
  - { id: "find-a-term", label: "Find a term" }
  - { id: "partners", label: "Trading partners" }
  - { id: "records", label: "Transaction records" }
  - { id: "identification", label: "Product identification" }
  - { id: "exchange", label: "Data exchange" }
  - { id: "investigations", label: "Investigations" }
  - { id: "relief", label: "Regulatory relief" }
  - { id: "sources", label: "Law and FDA sources" }
sources:
  - title: "FDA: National Drug Code Directory"
    url: "https://www.fda.gov/drugs/drug-approvals-and-databases/national-drug-code-directory"
  - title: "GS1: GTIN definition"
    url: "https://support.gs1.org/support/solutions/articles/43000734404-what-is-the-global-trade-item-number-gtin-"
  - title: "GS1: serialization and instance identification"
    url: "https://support.gs1.org/support/solutions/articles/43000734238-how-does-serialisation-differ-from-unique-identification-in-the-gs1-system-"
  - title: "GS1: EPCIS standard and event semantics"
    url: "https://ref.gs1.org/standards/epcis/2.0.1/"
  - title: "GS1: EPCIS validation artefacts"
    url: "https://ref.gs1.org/standards/epcis/artefacts"
  - title: "FDA: Verification Systems Under DSCSA, December 2023"
    url: "https://www.fda.gov/media/117950/download"
  - title: "21 U.S.C. §360eee: definitions (FD&C Act §581)"
    url: "https://uscode.house.gov/us/usc/119-136/t21/s360eee/"
  - title: "21 U.S.C. §360eee-1: requirements (FD&C Act §582)"
    url: "https://uscode.house.gov/us/usc/119-149/t21/s360eee-1/"
  - title: "FDA: Definitions of Suspect Product and Illegitimate Product, March 2023"
    url: "https://www.fda.gov/media/111468/download"
  - title: "FDA: Notify FDA of Illegitimate Products"
    url: "https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/notify-fda-illegitimate-products"
  - title: "FDA: DSCSA waivers, exceptions, and exemptions"
    url: "https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/drug-supply-chain-security-act-dscsa-waivers-exceptions-and-exemptions"
---

[Explore all DSCSA resources](/dscsa-resources/)


These are plain-language summaries of selected Drug Supply Chain Security Act terms, with practical distinctions for people reviewing records, onboarding partners, or investigating an issue. They are not substitutes for the complete definitions, exclusions, and role-specific requirements in the law. Use the linked sources and your regulatory or legal reviewer for decisions about a specific situation.

Entries distinguish legal terms, technical terms, and operational meanings. The practical notes explain what to check; they do not create additional regulatory duties.

For current dates and exemption eligibility, use the [DSCSA timeline](/dscsa-timeline/). For the relationship between drug identifiers and packaging, see the [GTIN packaging guide](/knowledge-base/global-trade-item-number-gtin/).

<h2 id="find-a-term">Find a term or a distinction</h2>

<div class="kb-glossary-controls" hidden>
  <label for="glossary-query">Search terms, abbreviations, or explanations</label>
  <div class="kb-glossary-search"><input type="search" id="glossary-query" placeholder="Try SNI, EPCIS, verification, or returns" autocomplete="off"><button type="button" id="glossary-clear" hidden>Clear</button></div>
  <div class="kb-glossary-filters" role="group" aria-label="Filter glossary by topic">
    <button type="button" data-group="" aria-pressed="true">All topics</button>
    {% for group in glossary %}<button type="button" data-group="{{ group.id }}" aria-pressed="false">{{ group.title }}</button>{% endfor %}
  </div>
  <p id="glossary-count" role="status" aria-live="polite"></p>
</div>

<nav class="kb-glossary-comparisons" aria-label="Common terminology distinctions">
<p>Common distinctions</p>
<ul>
<li><a href="#product-identifier">Product identifier, SNI, NDC, and GTIN</a><span>Separate the trade item, serialized instance, and barcode data.</span></li>
<li><a href="#verification">Verification, validation, and tracing</a><span>Name the question being answered before judging a result.</span></li>
<li><a href="#authorized-trading-partner">Trading partner and authorized partner</a><span>Distinguish the relationship from the authorization evidence.</span></li>
<li><a href="#suspect-product">Suspect and illegitimate product</a><span>Separate the evidentiary thresholds and investigation decisions.</span></li>
<li><a href="#transaction-association">Return association and verification</a><span>Link the records without conflating separate checks.</span></li>
</ul>
</nav>

<div id="glossary-terms">
{% for group in glossary %}
<section class="kb-glossary-group" id="{{ group.id }}" aria-labelledby="{{ group.id }}-title">
  <h2 id="{{ group.id }}-title" tabindex="-1">{{ group.title }}</h2>
  {% for term in group.terms %}
  <section class="kb-glossary-term" id="{{ term.id }}" data-aliases="{{ term.aliases | escape }}" aria-labelledby="{{ term.id }}-title">
    <p class="kb-term-kind">{{ term.kind }}</p>
    <h3 id="{{ term.id }}-title" tabindex="-1"><a href="#{{ term.id }}">{{ term.name }}{% if term.abbreviation %} ({{ term.abbreviation }}){% endif %}</a></h3>
    <p class="kb-term-definition">{{ term.definition }}</p>
    <p class="kb-term-distinction"><strong>Keep the distinction:</strong> {{ term.distinction }}</p>
    <p class="kb-term-guide"><a href="{{ term.guide }}">{{ term.guideLabel }}</a></p>
    <p class="kb-term-source"><a href="{{ term.source }}">{{ term.sourceLabel }}</a>{% if term.additionalSource %} · <a href="{{ term.additionalSource }}">{{ term.additionalSourceLabel }}</a>{% endif %}</p>
    <p class="kb-term-related">Compare: {% for relatedId in term.related %}{% for otherGroup in glossary %}{% for other in otherGroup.terms %}{% if other.id == relatedId %}<a href="#{{ other.id }}">{{ other.name }}</a>{% endif %}{% endfor %}{% endfor %}{% if not loop.last %} · {% endif %}{% endfor %}</p>
  </section>
  {% endfor %}
</section>
{% endfor %}
</div>
<div class="kb-glossary-empty" hidden><h3>No matching terms</h3><p>Try a broader phrase or clear the topic filter.</p><button type="button" id="glossary-reset">Show all terms</button></div>

Editorial owner: Trust.med. Sources reviewed December 8, 2026. Operational distinctions are explanatory notes; cited legal definitions and FDA instructions remain controlling. [Send a correction or newer primary source](/contact/).
