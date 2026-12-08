---
title: "GS1 Company Prefix: lookup, verification, and company-name mismatches"
seoTitle: "GS1 Company Prefix: Lookup & Verification"
description: "Understand GS1 Company Prefix length, check GTIN assignment, and investigate supplier-name mismatches with technical controls and supplier evidence."
category: "Pharmaceutical identifiers"
date: 2026-12-07T12:00:00Z
updated: 2026-12-08T12:00:00Z
sections:
  - { id: "what-is-a-prefix", label: "What a Company Prefix means" }
  - { id: "prefix-boundaries", label: "Prefix length & boundaries" }
  - { id: "verification", label: "Start the lookup" }
  - { id: "lookup-results", label: "Interpret your result" }
  - { id: "mismatch-example", label: "Work through a name mismatch" }
  - { id: "system-controls", label: "Controls for imports & matching" }
  - { id: "handoff", label: "Supplier evidence request" }
  - { id: "identifier-differences", label: "Common identifier questions" }
  - { id: "sources", label: "Sources & review" }
sources:
  - title: "GS1 Finland: How to generate a GTIN (structure and representation)"
    url: "https://gs1.fi/en/customer-support/identifiers-and-barcodes/how-generate-gtin"
  - title: "GS1 US: Check digit calculator and explanation"
    url: "https://www.help.gs1us.org/check-digit-calculator/"
  - title: "GS1: Clarifications on the GS1 Company Prefix"
    url: "https://www.gs1.org/sites/gs1/files/2024-01/gcp-clarifications-20-may-2022-final.pdf"
  - title: "GS1: Glossary"
    url: "https://ref.gs1.org/glossary/"
  - title: "GS1: How to identify the company that assigned a GTIN"
    url: "https://support.gs1.org/support/solutions/articles/43000734115-how-can-i-know-which-company-assigned-a-gs1-gtin-to-a-product-"
  - title: "GS1 US: Company Prefix, barcodes, and identification FAQs"
    url: "https://www.gs1us.org/faqs/gs1-company-prefix-barcodes-and-indentification"
  - title: "FDA: National Drug Code Database Background Information"
    url: "https://www.fda.gov/drugs/development-approval-process-drugs/national-drug-code-database-background-information"
  - title: "GS1: What information is available in Verified by GS1?"
    url: "https://support.gs1.org/support/solutions/articles/43000734119-what-information-is-available-in-verified-by-gs1-"
---

<h2 id="what-is-a-prefix">What is a GS1 Company Prefix?</h2>

A **GS1 Company Prefix (GCP)** is a licensed number used to create GS1 identification keys, including GTINs, GLNs, and SSCCs. GS1 Member Organisations issue prefixes to licensees, and prefix lengths vary from four to twelve digits. The prefix is not itself a company identifier; a GLN can identify a company within the GS1 system. [GS1’s Company Prefix clarification](https://www.gs1.org/sites/gs1/files/2024-01/gcp-clarifications-20-may-2022-final.pdf) explains this distinction.

In practice, the question is often more specific: **“This GTIN returns a different company name from the supplier in our system. What should we check?”**

Start with the complete identifier and the evidence behind the business relationship. This guide walks through that investigation. It includes a supplier request you can reuse when the lookup alone does not resolve the question.

<h2 id="prefix-boundaries">Prefix length is part of the assignment, not something to guess</h2>

A Company Prefix is a component used when constructing an identifier. It is not interchangeable with the complete GTIN for a trade item or the GLN used to identify a party or location. Keep those roles separate when designing a supplier or product record.

For a GTIN-13 constructed from a Company Prefix, the structure is:

<div class="kb-investigation-note">
<p><strong>GS1 Company Prefix + item reference + check digit = GTIN-13</strong></p>
<p>The prefix and item reference occupy twelve digits together. The final digit is calculated from those digits. A longer prefix leaves fewer positions for the item reference.</p>
</div>

[GS1’s GTIN construction guidance](https://gs1.fi/en/customer-support/identifiers-and-barcodes/how-generate-gtin) describes that relationship. It does not make the prefix boundary discoverable from the complete number alone. Confirm the assigned prefix and its length from licensing or assignment records before splitting it in software.

### What changes when a GTIN is represented with fourteen digits?

A shorter GTIN can be left-padded with zeros where an application requires fourteen digits. That is a representation change, not evidence of a new prefix or a different trade item. Preserve the source representation and identifier type; do not treat a fixed number of characters at the beginning of every fourteen-digit field as the Company Prefix. GS1’s [representation guidance](https://gs1.fi/en/customer-support/identifiers-and-barcodes/how-generate-gtin) covers this padding convention.

A check digit cannot resolve the prefix boundary either. It checks a numeric relationship across the identifier, not the licensing record. The [GS1 US check digit calculator](https://www.help.gs1us.org/check-digit-calculator/) is useful for that structural check. It does not replace an assignment lookup.

<h2 id="verification">Start with the identifier you actually have</h2>

For a product lookup, use the complete GTIN in [Verified by GS1](https://www.gs1.org/services/verified-by-gs1/). The service can return information about the company, organisation, or person that assigned the GTIN, plus product information where available. It also explains when the number is not found or is not a GS1 GTIN. See [GS1’s lookup guidance](https://support.gs1.org/support/solutions/articles/43000734115-how-can-i-know-which-company-assigned-a-gs1-gtin-to-a-product-).

If your question is which package a GTIN identifies, see the [GTIN packaging guide](/knowledge-base/global-trade-item-number-gtin/). It separates pack and case records from the physical shipping pallet.

Before searching, save the value exactly as received, including leading zeros. Record whether it came from a product label, a scan, a supplier file, or a manual entry. If you have only a claimed Company Prefix, request the licensing record and a complete identifier relevant to the transaction. Do not invent an item reference to turn a prefix into a searchable product number.

<div class="kb-table" tabindex="0" role="region" aria-label="GTIN verification checks and their limits">
<table>
<caption>Three checks that answer different questions</caption>
<thead><tr><th scope="col">Check</th><th scope="col">Evidence</th><th scope="col">Open question</th></tr></thead>
<tbody>
<tr><th scope="row" class="kb-table-short-label">Structure</th><td>Identifier type, expected length, characters, and check digit.</td><td>A structurally correct value may still be unassigned or refer to the wrong product.</td></tr>
<tr><th scope="row" class="kb-table-short-label">Assignment</th><td>GS1 lookup response and relevant licensing or assignment records.</td><td>The returned party's relationship to the supplier and shipment needs separate evidence.</td></tr>
<tr><th scope="row" class="kb-table-short-label">Product and package</th><td>Available product details, package description, and supporting supplier records.</td><td>A product-record match alone does not establish the authenticity or disposition of a physical shipment.</td></tr>
</tbody>
</table>
</div>

GS1 distinguishes company information from product information in the service. A company result does not imply that a complete product record is available. [GS1’s description of available information](https://support.gs1.org/support/solutions/articles/43000734119-what-information-is-available-in-verified-by-gs1-) helps set that expectation.

<h2 id="lookup-results">What did the lookup return?</h2>

Choose the situation closest to your result. The actions below are a suggested data-reconciliation process, not a GS1 certification or a decision about whether to release a shipment.

<details class="kb-result" open>
  <summary>The company name matches the expected party</summary>
  <div>
    <p><strong>Compare the product next.</strong> Where product information is available, check the description and packaging context against your source record. A matching company name does not establish that you selected the intended trade item.</p>
    <p><strong>Record:</strong> the identifier, lookup date, returned company information, product details checked, and any remaining gaps.</p>
    <p><strong>Do not infer:</strong> shipment authenticity or trading-partner regulatory status from this result alone.</p>
  </div>
</details>

<details class="kb-result">
  <summary>The company name differs from the supplier record</summary>
  <div>
    <p><strong>Investigate the relationship before changing the mapping.</strong> A trading name, distribution relationship, or corporate change is a possible explanation to investigate, not a conclusion to assume.</p>
    <p>Ask the supplier to identify the legal entities involved, who assigned the identifier, and the records supporting the relationship. If the discrepancy concerns licensing or assignment, ask the relevant GS1 Member Organisation to clarify it.</p>
    <p><strong>Record:</strong> the discrepancy, supporting evidence, reviewer, and the decision about the specific mapping. Keep unresolved fields marked as unresolved.</p>
    <p><strong>Do not:</strong> replace the prefix or merge company records just to make the names agree.</p>
  </div>
</details>

<details class="kb-result">
  <summary>The identifier is not found or the response is inconclusive</summary>
  <div>
    <p><strong>Read the actual response.</strong> Missing product details and an identifier that cannot be found are different situations. Save the response rather than reducing both to “invalid.”</p>
    <p>Compare the entered value with the original source. Check whether a spreadsheet removed a leading zero or whether someone supplied an NDC, internal SKU, or prefix instead of the complete GTIN. Request a corrected source record if needed.</p>
    <p>If the value is confirmed but the result remains inconclusive, request supporting assignment information and escalate to the data owner or relevant GS1 Member Organisation.</p>
    <p><strong>Do not infer:</strong> that an absent product record proves the product is counterfeit.</p>
  </div>
</details>

<details class="kb-result">
  <summary>Company information is returned, but product details are missing</summary>
  <div>
    <p><strong>Keep the company result and the product gap separate.</strong> Save what the service returned, then request the product and packaging record for the complete GTIN from the data owner.</p>
    <p>Compare available description, net content, and unit-of-measure information with the intended package. Do not replace missing details with information from another GTIN merely because its prefix or brand looks similar.</p>
    <p><strong>Record:</strong> which product attributes remain unconfirmed and who will supply the evidence.</p>
  </div>
</details>

<h2 id="mismatch-example">Document a company-name mismatch</h2>

A supplier account and the company associated with an identifier can represent different business roles. Establish the relationship from evidence before changing either record.

<dl class="kb-event-reading">
<div><dt>Retain both records</dt><dd>Save the supplier account details, complete GTIN, exact lookup response, and retrieval date. Keep the source names intact.</dd></div>
<div><dt>Request the relationship evidence</dt><dd>Ask who assigned the identifier and how that entity relates to the supplier. Obtain the relevant product and packaging record and documentation supporting the explanation.</dd></div>
<div><dt>Record a supported decision</dt><dd>Identify which entity serves each role, the evidence reviewed, reviewer, and review date. Keep unsupported relationships unresolved with a follow-up owner.</dd></div>
</dl>

A statement that a supplier distributes another firm's products does not, by itself, reconcile a specific GTIN. Likewise, a similar company name does not justify merging records. Ask an [integration provider](/map/?area=exchange#explore) to demonstrate how it preserves separate entity roles, source values, and unresolved mappings.

<h2 id="system-controls">Technical controls for imports and record matching</h2>

The following are suggested implementation practices. They are not a prescribed GS1 database schema.

### Preserve the input before normalization

Store the complete identifier as text, together with its declared type, source system, and record reference. Store any normalized representation separately with the applied rule. Spreadsheet or numeric-field coercion can remove leading zeros before a lookup begins; investigate the source instead of inventing replacement digits.

If the input is a barcode capture, extract the GTIN using the applicable Application Identifier rules before submitting a product lookup. A complete scan can also contain lot, serial, and date data. The [GS1 DataMatrix reference](/knowledge-base/2d-data-matrix/) explains those field boundaries.

### Keep outcomes separate

Record the structural validation result, lookup response and time, product comparison, and relationship review independently. An unavailable lookup service should remain a lookup failure, not become an “unassigned identifier” conclusion. Likewise, missing product details should not erase a usable company response.

Retain the exact returned company name alongside the internal supplier account. A supported relationship can connect those records without overwriting either entity. If you store an extracted Company Prefix, retain its confirmed length and the source supporting that boundary.

### Test the failure paths before automating a mapping

Check that the import preserves leading zeros, rejects malformed identifiers without silently repairing them, and keeps missing product details distinguishable from a failed lookup. Confirm that a supplier-name mismatch creates a reviewable exception rather than an automatic company merge. Test service failures and retries as well as successful responses, retaining enough evidence to explain each decision.

For ongoing automated lookups, confirm the access method and permitted usage with GS1. A public lookup page does not by itself establish an integration contract or a bulk-data entitlement.

<h2 id="handoff">Request evidence that resolves the discrepancy</h2>

When a lookup leaves an assignment, product, or supplier-relationship question unanswered, send the supplier the original identifier and the specific discrepancy. Request the complete GTIN, the product and packaging configuration it identifies, the entity responsible for assignment, and that entity's relationship to the supplier in your record.

Ask for the assignment or licensing records and product or business records supporting the explanation. If a correction is needed, establish who owns it and when it will be completed. Retain the response with the original values and discrepancy record, use an agreed channel for confidential information, and leave the mapping unresolved until the evidence has been reviewed.

<h2 id="identifier-differences">Common questions before you change a record</h2>

<h3 id="prefix-structure">Can I take the first seven digits of a GTIN as the prefix?</h3>

No universal seven-digit boundary applies. Prefix length varies. A GTIN-13 combines a Company Prefix, item reference, and check digit, as described in the [GS1 glossary](https://ref.gs1.org/glossary/). The prefix and item-reference lengths vary together within that structure. The total identifier length does not establish their boundary. Obtain the prefix information from authoritative records when you need it.

<h3>Is the prefix an NDC labeler code?</h3>

The two fields have different roles. The NDC labeler code is the FDA-assigned first segment of an NDC; the Company Prefix is used within GS1 identifier assignment. Follow the assignment rules for the relevant identifier rather than substituting one field for another. See [FDA’s segment definitions](https://www.fda.gov/drugs/development-approval-process-drugs/national-drug-code-database-background-information) and our [NDC reference](/knowledge-base/national-drug-code-ndc/).

<h3>Does the prefix tell me where a product was manufactured?</h3>

No. GS1 says a Company Prefix cannot establish where an item was produced or distributed. Use the appropriate product and business records for origin information. [GS1’s clarification](https://www.gs1.org/sites/gs1/files/2024-01/gcp-clarifications-20-may-2022-final.pdf) explains why.

<h3 id="capacity">Does every GTIN require my company to license a prefix?</h3>

Not necessarily. GS1 US offers individually licensed GTINs as well as Company Prefix licenses with different capacities. Confirm the appropriate route for your pharmaceutical use case with the relevant GS1 Member Organisation. The [GS1 US identification FAQs](https://www.gs1us.org/faqs/gs1-company-prefix-barcodes-and-indentification) explain the licensing options.
