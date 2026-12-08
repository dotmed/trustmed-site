---
title: "National Drug Code: the 12-digit transition and NDC converter"
seoTitle: "12-Digit NDC Converter & FDA 2033 Transition Guide"
description: "Prepare for FDA’s 12-digit NDC transition on March 7, 2033. Convert 10-digit NDCs to 12 or 11 digits and understand the format rules and labeling dates."
pageJs: /assets/js/ndc-converter.js
interactiveTool:
  id: ndc-converter
  name: "10-digit to 11- or 12-digit NDC converter"
  description: "Convert a 10-digit NDC with confirmed segments to 11-digit reimbursement format or the FDA 12-digit format effective March 7, 2033."
category: "Pharmaceutical identifiers"
date: 2026-12-04T12:00:00Z
updated: 2026-12-08T12:00:00Z
sections:
  - { id: "ndc-converter", label: "NDC format converter" }
  - { id: "12-digit-ndc", label: "12-digit NDC dates & preparation" }
  - { id: "what-is-an-ndc", label: "What an NDC identifies" }
  - { id: "segments", label: "The three segments" }
  - { id: "formats", label: "10, 11, and 12 digits" }
  - { id: "examples", label: "Conversion rules" }
  - { id: "lookup", label: "Look up an NDC" }
  - { id: "data-quality", label: "Data-quality checklist" }
  - { id: "conflicting-records", label: "Resolve conflicting records" }
  - { id: "technology", label: "Connect data to systems" }
  - { id: "sources", label: "Sources & review" }
sources:
  - title: "Michigan: Convert National Drug Code from 10 to 11 Digits (published formatting example)"
    url: "https://www.michigan.gov/-/media/Project/Websites/lara/healthsystemslicensing/Folder4/lara_MAPS_NDC_Guidelines.pdf"
  - title: "FDA final rule: NDC format conversion, response 14"
    url: "https://www.govinfo.gov/content/pkg/FR-2026-03-05/html/2026-04368.htm"
  - title: "FDA: National Drug Code Format"
    url: "https://www.fda.gov/drugs/electronic-drug-registration-and-listing-system-edrls/national-drug-code-format"
  - title: "FDA: National Drug Code Directory"
    url: "https://www.fda.gov/drugs/drug-approvals-and-databases/national-drug-code-directory"
  - title: "FDA: National Drug Code Database Background Information (segment definitions)"
    url: "https://www.fda.gov/drugs/development-approval-process-drugs/national-drug-code-database-background-information"
  - title: "CMS: Transparency in Coverage final rule, footnote 168 (11-digit normalization)"
    url: "https://www.cms.gov/CCIIO/Resources/Regulations-and-Guidance/Downloads/CMS-Transparency-in-Coverage-9915F.pdf"
  - title: "FDA: NDC format final regulatory impact analysis"
    url: "https://www.fda.gov/about-fda/economic-impact-analyses-fda-regulations/revising-national-drug-code-format-and-drug-label-barcode-requirements-final-regulatory-impact"
---

The **12-digit National Drug Code (NDC)** uses a **6–4–2 format**: six labeler digits, four product digits, and two package digits. FDA has finalized the conversion rules, with an effective date of **March 7, 2033**. Its labeling transition ends **March 6, 2036**. [FDA’s format guidance](https://www.fda.gov/drugs/electronic-drug-registration-and-listing-system-edrls/national-drug-code-format) explains the schedule.

Use the [NDC converter](#ndc-converter) to convert a confirmed 10-digit source to 12 digits for transition preparation, or to the 11-digit reimbursement representation. For implementation work, review the [transition dates and system checks](#12-digit-ndc). The [format comparison](#formats) explains where each representation belongs.

<section class="ndc-tool" aria-labelledby="ndc-converter">
<h2 id="ndc-converter">Convert a 10-digit NDC to 11 or 12 digits</h2>
<p>Enter the NDC with its source hyphens, or enter 10 digits and confirm the source structure. Choose the output format you need.</p>
<div class="ndc-example">
<p class="ndc-help"><strong>Want to try?</strong></p>
<p class="ndc-help">Copy <code id="ndc-example-value">50242-040-62</code> and paste it below. This example comes from <a href="https://www.michigan.gov/-/media/Project/Websites/lara/healthsystemslicensing/Folder4/lara_MAPS_NDC_Guidelines.pdf">Michigan’s NDC conversion guidance</a>. It is for testing the format, not a verified current product listing.</p>
</div>
<form id="ndc-form" hidden novalidate autocomplete="off">
  <label for="ndc-input">10-digit NDC</label>
  <input id="ndc-input" type="text" spellcheck="false" autocapitalize="off" aria-describedby="ndc-input-help ndc-error">
  <p id="ndc-input-help" class="ndc-help">Keep leading zeros. Use standard hyphens when the source provides segment boundaries.</p>
  <label for="ndc-format">Confirmed source structure</label>
  <select id="ndc-format" aria-describedby="ndc-format-help ndc-error">
    <option value="">Use the hyphens in my input</option>
    <option value="4-4-2">4–4–2: labeler 4, product 4, package 2</option>
    <option value="5-3-2">5–3–2: labeler 5, product 3, package 2</option>
    <option value="5-4-1">5–4–1: labeler 5, product 4, package 1</option>
  </select>
  <p id="ndc-format-help" class="ndc-help">Without hyphens, confirm the structure from the label or source record before selecting it. Do not choose a format by trial and error.</p>
  <label for="ndc-target">Convert to</label>
  <select id="ndc-target" aria-describedby="ndc-target-help">
    <option value="11">11 digits: reimbursement format (5–4–2)</option>
    <option value="12">12 digits: FDA format (6–4–2), effective 2033</option>
  </select>
  <p id="ndc-target-help" class="ndc-help">FDA has finalized the 12-digit conversion rules, effective March 7, 2033. You can use them now to prepare for the transition. This change does not replace the 11-digit reimbursement format. <a href="https://www.govinfo.gov/content/pkg/FR-2026-03-05/html/2026-04368.htm">FDA final rule, response 14</a>.</p>
  <div class="ndc-actions"><button type="submit">Convert NDC</button><button type="reset" class="ndc-secondary">Clear</button></div>
  <p id="ndc-error" class="ndc-error" role="alert"></p>
</form>
<noscript><p>Enable JavaScript to use the converter. The <a href="#examples">conversion rules below</a> are available without JavaScript.</p></noscript>
<div id="ndc-result" class="ndc-result" tabindex="-1" aria-labelledby="ndc-result-title" hidden>
  <h3 id="ndc-result-title">Your converted representation</h3>
  <p id="ndc-result-context" class="ndc-help"></p>
  <label for="ndc-output">Copyable result, without hyphens</label>
  <div class="ndc-copy-row"><input id="ndc-output" type="text" readonly spellcheck="false"><button id="ndc-copy" type="button">Copy result</button></div>
  <p id="ndc-copy-status" role="status" class="ndc-help"></p>
  <dl class="ndc-result-details"><div><dt>Segmented source</dt><dd id="ndc-source"></dd></div><div><dt id="ndc-result-format">Converted result</dt><dd><code id="ndc-segmented"></code></dd></div></dl>
  <p id="ndc-rule"></p>
  <p class="ndc-help">Highlighted zeros show every added digit. This is a format conversion, not verification of assignment, product identity, or FDA approval.</p>
</div>
<p class="ndc-tool-note">Conversion runs in your browser without a product lookup. This tool accepts 10-digit inputs only. It does not accept 11- or 12-digit inputs or reverse a conversion. <a href="#examples">Read the conversion rules</a>.</p>
</section>

<h2 id="12-digit-ndc">When does the 12-digit NDC take effect?</h2>

The rule is final, rather than a proposal awaiting adoption. Distinguish the system-readiness date from the labeling transition window:

<div class="kb-table" tabindex="0" role="region" aria-label="FDA 12-digit NDC transition dates">
<table>
<caption>12-digit NDC implementation schedule</caption>
<thead><tr><th scope="col">Date</th><th scope="col">What changes</th></tr></thead>
<tbody>
<tr><th scope="row" class="kb-table-short-label">Before March 7, 2033</th><td>FDA continues assigning 10-digit NDCs. Use this period to prepare systems and processes.</td></tr>
<tr><th scope="row" class="kb-table-short-label">March 7, 2033</th><td>The rule takes effect. FDA begins 12-digit assignments and converts existing 10-digit NDCs in its listing files.</td></tr>
<tr><th scope="row">March 7, 2033 through March 6, 2036</th><td>The labeling transition allows time to update labels and deplete old labeling stock. Systems need to accommodate both formats during this period.</td></tr>
</tbody>
</table>
</div>

FDA describes these dates and the scope of its labeling enforcement policy in its [transition guidance](https://www.fda.gov/drugs/electronic-drug-registration-and-listing-system-edrls/national-drug-code-format). The labeling window does not move the rule's effective date to 2036.

### Does the 12-digit NDC replace the 11-digit billing format?

This FDA rule does not change the HIPAA 11-digit reimbursement format. Keep the FDA-assigned identifier and reimbursement representation distinct in interface specifications. A calculated 12-digit value does not establish that a payer or trading partner accepts it today. See [FDA’s explanation of the rule’s scope](https://www.fda.gov/drugs/electronic-drug-registration-and-listing-system-edrls/national-drug-code-format).

### What should a supply-chain team test before the transition?

The following are suggested implementation checks, rather than additional regulatory requirements:

- **Storage and interfaces:** inventory field lengths, validation rules, API contracts, spreadsheet imports, and exports. Confirm that identifiers remain strings and retain leading zeros.
- **Product matching:** preserve the original 10-digit value, confirmed segment boundaries, converted value, and evidence for the relationship. A new representation should not silently create a duplicate product record.
- **Mixed-format operations:** test whether receiving, inventory, and reporting workflows can reconcile the same package across old and new representations without losing the source record.
- **Partner acceptance:** document which format each endpoint accepts and when that changes. Record actual processing results, including rejection and recovery behavior.
- **Labels and scanning:** review label generation, scanner output, parsing, and downstream field mapping together. A longer database field does not prove that the physical-label workflow is ready.

The converter handles the arithmetic of zero-padding. Follow the [record comparison steps](#conflicting-records) when two records disagree, and the [EPCIS test matrix](/effective-epcis-testing/) to document expected and observed integration outcomes.

<h2 id="what-is-an-ndc">What is a National Drug Code?</h2>

A National Drug Code, or NDC, is the FDA’s three-segment identifier for a drug. The segments identify the labeler, product, and package. It gives teams a shared reference when working with product listings and package information. An NDC assignment or directory entry does **not** establish FDA approval. [FDA’s NDC Directory overview](https://www.fda.gov/drugs/drug-approvals-and-databases/national-drug-code-directory) explains the distinction.

For a supply-chain team, the practical question is often: “Are these two records describing the same package?” Answering that requires both the complete identifier and an understanding of how each system represents it.

<h2 id="segments">How to read the three segments</h2>

The **labeler segment** identifies the firm, which may be a manufacturer, repackager, or relabeler. The **product segment** identifies a particular strength, dosage form, and formulation for that labeler. The **package segment** distinguishes package sizes and types. Current 10-digit configurations are **4–4–2**, **5–3–2**, and **5–4–1**. [FDA’s segment definitions](https://www.fda.gov/drugs/development-approval-process-drugs/national-drug-code-database-background-information) describe these structures.

<figure class="kb-anatomy">
  <div class="kb-segments" role="group" aria-label="NDC segments: labeler, product, and package">
    <div><strong>Labeler</strong><span>Firm</span></div>
    <div><strong>Product</strong><span>Strength, form, formulation</span></div>
    <div><strong>Package</strong><span>Size and type</span></div>
  </div>
  <figcaption>Preserve each segment and its boundary when comparing representations.</figcaption>
</figure>

When comparing records, retain all three segments. Matching only the labeler and product portions leaves the package unresolved. A receiving workflow should check the package description as well as the code before treating two records as interchangeable.

<h2 id="formats">Why you encounter 10, 11, and 12 digits</h2>

These formats belong to different contexts. Record the context rather than treating the digit count as a universal validity test.

<div class="kb-table" tabindex="0" role="region" aria-label="NDC format comparison">
<table>
<caption>NDC formats at a glance</caption>
<thead><tr><th scope="col">Context</th><th scope="col">Structure</th><th scope="col">Distinction</th></tr></thead>
<tbody>
<tr><th scope="row" class="kb-table-short-label">Current FDA assignment</th><td>10 digits: 4–4–2, 5–3–2, or 5–4–1</td><td>Preserve the segment boundaries.</td></tr>
<tr><th scope="row" class="kb-table-short-label">HIPAA reimbursement</th><td>11 digits: 5–4–2</td><td>Use the receiving transaction’s requirements.</td></tr>
<tr><th scope="row" class="kb-table-short-label">Future FDA assignment</th><td>12 digits: 6–4–2</td><td>The final rule takes effect March 7, 2033.</td></tr>
</tbody>
</table>
</div>

FDA will continue assigning 10-digit NDCs before the effective date. The announced labeling transition runs from **March 7, 2033 through March 6, 2036**. FDA’s rule does not change the HIPAA 11-digit reimbursement format. See [FDA’s transition guidance](https://www.fda.gov/drugs/electronic-drug-registration-and-listing-system-edrls/national-drug-code-format), the [final rule’s 6–4–2 structure](https://www.fda.gov/about-fda/economic-impact-analyses-fda-regulations/revising-national-drug-code-format-and-drug-label-barcode-requirements-final-regulatory-impact), and [CMS’s 11-digit explanation, footnote 168](https://www.cms.gov/CCIIO/Resources/Regulations-and-Guidance/Downloads/CMS-Transparency-in-Coverage-9915F.pdf).

For implementation planning, inventory every place that assumes a fixed length: database fields, spreadsheets, API contracts, matching rules, imports, exports, and partner test fixtures. A longer database column alone will not resolve an integration that still rejects an unfamiliar format.

<h2 id="examples">Convert only when the source segmentation is known</h2>

The 11-digit reimbursement representation uses a 5–4–2 structure. Add a leading zero to the short segment, not automatically to the complete value. [CMS’s format explanation, footnote 168](https://www.cms.gov/CCIIO/Resources/Regulations-and-Guidance/Downloads/CMS-Transparency-in-Coverage-9915F.pdf) describes this normalization.

<div class="kb-table" tabindex="0" role="region" aria-label="NDC segment conversion rules">
<table>
<caption>Conversion from a confirmed 10-digit structure to 5–4–2</caption>
<thead><tr><th scope="col">Source structure</th><th scope="col">Segment to pad</th><th scope="col">Operation</th></tr></thead>
<tbody>
<tr><th scope="row" class="kb-table-short-label">4–4–2</th><td>Labeler</td><td>Prepend one zero to the labeler segment.</td></tr>
<tr><th scope="row" class="kb-table-short-label">5–3–2</th><td>Product</td><td>Prepend one zero to the product segment.</td></tr>
<tr><th scope="row" class="kb-table-short-label">5–4–1</th><td>Package</td><td>Prepend one zero to the package segment.</td></tr>
</tbody>
</table>
</div>

### How do you convert a 10-digit NDC to 12 digits?

FDA's final rule specifies padding the existing segments to **6–4–2**. For a confirmed 4–4–2 source, add two leading zeros to the labeler segment. For 5–3–2, add one to the labeler and one to the product. For 5–4–1, add one to the labeler and one to the package. These rules are finalized in [response 14 of the final rule](https://www.govinfo.gov/content/pkg/FR-2026-03-05/html/2026-04368.htm).

The 12-digit output supports preparation for the **March 7, 2033** effective date. It does not establish that a receiving system accepts the format today. Keep the source value and its confirmed segmentation with the converted value.

**A bare 10-digit string does not identify its segment boundaries.** Obtain the segmented value from a reliable source record before selecting a rule. If that evidence is unavailable, leave the conversion unresolved. Removing hyphens before recording the boundaries discards information needed for the conversion.

The reverse operation also needs evidence. Do not remove the first zero you encounter in an 11-digit value: a zero may belong to the assigned identifier. Resolve the original structure against the source listing and package record.

### Suggested implementation pattern

Store identifiers as strings throughout the import, database, API, and export. A numeric column or spreadsheet conversion can remove leading zeros before your validator sees the value. Casting the damaged value back to text does not recover them.

Keep the original value, declared representation, confirmed segments, source reference, and retrieval date. Store a derived representation separately, together with the transformation rule and its version. Distinguish an FDA-assigned NDC from a reimbursement representation in your field definitions, even when both are displayed under an “NDC” heading.

Apply checks in order:

1. **Input contract:** identify the sending field and expected representation. Reject unexpected characters or separators according to the agreed interface, rather than silently deleting them.
2. **Structure:** verify segment lengths and numeric characters against the declared format. Digit count alone cannot confirm segmentation or assignment.
3. **Transformation:** apply the segment-specific rule only after the structure is established. Whether the output contains hyphens is a separate destination requirement.
4. **Identity:** reconcile the labeler, product, and package against supporting records. Successful formatting is not evidence that two records describe the same package.
5. **Disposition:** retain unresolved mappings with an owner and reason. Do not let an import overwrite a confirmed record merely because normalization produced a matching string.

For verification, test leading-zero preservation through the complete round trip, all three supported source structures, missing segmentation, unexpected input characters, and conflicting package descriptions. Record the expected result before running each check. These are suggested data-engineering controls, not an FDA-prescribed software design.

<h2 id="lookup">Look up an NDC without overinterpreting the result</h2>

Use the [FDA NDC Directory](https://www.accessdata.fda.gov/scripts/cder/ndc/index.cfm) to inspect listing information. Compare the labeler, product, and package details against the record you are investigating. Save the source and retrieval date with your reconciliation notes.

The directory contains labeler-submitted information and does not include every listed drug. A listing is not proof of FDA approval or reimbursement eligibility; FDA also cautions that inclusion does not mean it has verified the submitted information. Read the [directory’s scope and limitations](https://www.fda.gov/drugs/drug-approvals-and-databases/national-drug-code-directory) before using a search result as a decision rule.

<h2 id="data-quality">A practical NDC data-quality checklist</h2>

Use this checklist when designing a product import or investigating a failed match:

<ol class="kb-checklist" role="list">
  <li><div><strong>Capture the source</strong><p>Retain the original field, sending system, format declaration, and receipt date.</p></div></li>
  <li><div><strong>Preserve leading zeros</strong><p>Treat identifiers as strings. Test spreadsheet exports as well as database storage.</p></div></li>
  <li><div><strong>Confirm segmentation before conversion</strong><p>Do not silently repair an ambiguous value.</p></div></li>
  <li><div><strong>Check the package</strong><p>Compare package descriptions, not just the shared product portion.</p></div></li>
  <li><div><strong>Separate format checks from record checks</strong><p>A correctly shaped string still needs to be reconciled to the intended product record.</p></div></li>
  <li><div><strong>Make transformations auditable</strong><p>Store the normalization rule and resulting value; keep the original intact.</p></div></li>
  <li><div><strong>Test the handoff</strong><p>Include accepted, rejected, and ambiguous cases in partner testing. Agree on who investigates a mismatch.</p></div></li>
</ol>

These are implementation practices for maintaining understandable data. They are not a certification of a product, transaction, or system.

<h2 id="conflicting-records">What to check when two NDC records disagree</h2>

Keep both original values and their source references before making changes. Then check:

1. **Representation:** confirm each record's format and segment boundaries. If the boundaries are unknown, obtain the source record rather than guessing a conversion.
2. **Product and package:** compare the labeler, strength, dosage form, package size, and package type. Matching normalized codes does not resolve conflicting package information.
3. **Evidence and decision:** record any supported transformation, the evidence reviewed, and the approved correction in your existing issue or change record. Keep unsupported mappings unresolved with an owner and next action.

<h2 id="technology">Connect the identifier to the systems using it</h2>

For the GS1 side of identifier assignment, see our [Company Prefix reference](/knowledge-base/global-company-prefix-gcp/), including the distinction between a prefix and a complete identifier.

For a pack-versus-case mismatch, follow the [GTIN packaging guide](/knowledge-base/global-trade-item-number-gtin/). It explains how to reconcile packaging levels, units, and quantities.

Keep NDC, GTIN, lot, and serial information in explicitly named fields rather than a single undifferentiated “product code” column. Document any mapping between identifiers with its source, packaging context, and applicable rules. Do not assume that adding or removing a digit creates a valid mapping between identifier systems.

When evaluating a provider, ask it to demonstrate a specific mismatch: a source record with known segmentation, a destination with a different representation, and a package-level discrepancy. Look for an explanation of the transformation, an exception workflow, and evidence that the source value survives the round trip.

Explore [identification and capture providers](/map/?area=capture#explore) or [integration and data-exchange providers](/map/?area=exchange#explore) in the Pharmatech Map. Use their profiles to identify capabilities worth discussing; a listing does not establish suitability for a particular implementation.
