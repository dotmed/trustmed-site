---
title: "GTIN in pharmaceutical supply chains: match the right packaging level"
seoTitle: "GTIN Guide: Formats, Check Digits & Packaging Levels"
description: "Compare GTIN-12, GTIN-13, and GTIN-14, understand check digits and serial numbers, and resolve pharmaceutical packaging-level mismatches."
category: "Pharmaceutical identifiers"
date: 2026-12-07T12:00:00Z
updated: 2026-12-08T12:00:00Z
sections:
  - { id: "what-is-a-gtin", label: "What a GTIN identifies" }
  - { id: "packaging-example", label: "Follow the packaging" }
  - { id: "receiving-mismatch", label: "Resolve a receiving mismatch" }
  - { id: "identifier-roles", label: "GTIN, serial, lot, or SSCC?" }
  - { id: "formats", label: "Formats and leading zeros" }
  - { id: "check-digit", label: "Check the final digit" }
  - { id: "system-controls", label: "Validate an import" }
  - { id: "ndc-relationship", label: "Connect GTIN and NDC records" }
  - { id: "sources", label: "Sources & review" }
sources:
  - title: "GS1 UK: What is a check digit?"
    url: "https://www.gs1uk.org/knowledge-hub/standards/what-is-a-check-digit"
  - title: "GS1 US: Check Digit Calculator"
    url: "https://www.gs1us.org/tools/check-digit-calculator"
  - title: "GS1 US: What is a GTIN?"
    url: "https://www.gs1us.org/upcs-barcodes-prefixes/what-is-a-gtin"
  - title: "GS1 Healthcare GTIN Allocation Rules, release 11.0, July 2026"
    url: "https://ref.gs1.org/standards/gtin-allocation-healthcare/"
  - title: "GS1: GTIN uniqueness and 14-digit representation"
    url: "https://support.gs1.org/support/solutions/articles/43000734386-are-all-gtins-unique-numbers-"
  - title: "GS1 Application Identifier 01: GTIN"
    url: "https://ref.gs1.org/ai/01"
  - title: "GS1 Application Identifier 21: serial number"
    url: "https://ref.gs1.org/ai/21"
  - title: "GS1 Application Identifier 10: batch or lot number"
    url: "https://ref.gs1.org/ai/10"
  - title: "GS1 Application Identifier 00: SSCC"
    url: "https://ref.gs1.org/ai/00"
---

<h2 id="what-is-a-gtin">What is a Global Trade Item Number?</h2>

A **Global Trade Item Number (GTIN)** is a GS1 identifier for a trade item: a product or service that may be priced, ordered, or invoiced. In pharmaceutical data, the packaging configuration matters. A saleable pack and an orderable case of those packs are separate trade items, even when their product descriptions look alike. [GS1 US’s GTIN overview](https://www.gs1us.org/upcs-barcodes-prefixes/what-is-a-gtin) introduces the identifier.

A useful first question when records disagree is: **“What exactly does one of these mean in each system?”** One pack, one case, and one shipping unit are not interchangeable quantities.

<h2 id="packaging-example">Identify the packaging level before mapping a record</h2>

<dl class="kb-identifier-roles">
<dt>Saleable pack</dt><dd>Confirm the trade item and its package configuration. Define what “each” means in the source record; do not assume it means a dose, bottle, or carton.</dd>
<dt>Orderable case</dt><dd>Confirm the case-level GTIN, contained trade-item GTIN, and contained quantity from the applicable master data. Similar descriptions do not establish the relationship.</dd>
<dt>Physical logistics unit</dt><dd>An SSCC identifies the individual logistics unit. Its contents require shipment or aggregation records; the identifier alone does not establish inventory.</dd>
</dl>

A pallet can also be a trade item with its own GTIN when ordered or invoiced as a defined configuration. That GTIN and the SSCC for a physical pallet serve different purposes. [GS1’s healthcare allocation rules, sections 2.2.3 and 2.2.8](https://ref.gs1.org/standards/gtin-allocation-healthcare/) distinguish these roles. Do not infer an identifier's role from the shape of the container.

### Does the first digit tell me how many packs are in a case?

No. The GTIN-14 indicator is not a quantity or a universal packaging-level code. Obtain the contained GTIN and quantity from the packaging record. Changing a predefined pack or case quantity requires a new GTIN at the changed level and impacted levels above. See [GS1’s healthcare allocation rules, section 2.2.7 and section 4](https://ref.gs1.org/standards/gtin-allocation-healthcare/).

Keep the packaging definition separate from the contents of a particular shipment. A shortage or partial receipt needs operational investigation; it does not, by itself, redefine the trade item.

<h2 id="receiving-mismatch">Reconcile a packaging-level mismatch</h2>

Retain the incoming identifier, quantity, and unit together. Compare them with the receiving system's mapped item and inventory unit. A product-description match cannot establish that the quantity has the same meaning in both systems.

### Confirm the conversion relationship

Obtain the packaging record linking the source trade item to the destination trade item. Check the contained quantity and whether the record applies to the received configuration. Leave the conversion unresolved when the relationship is missing or conflicts with the package evidence.

### Calculate in the receiving system's unit

<div class="kb-quantity-resolution"><p><strong>Received case quantity × verified packs per case = equivalent pack quantity</strong></p><p>Use this relationship only when the confirmed source unit is the case and the destination unit is its contained pack.</p></div>

Keep the original quantity and unit alongside the derived quantity, conversion factor, and supporting record. If inventory is maintained in cases, preserve the case-level identifier and quantity. Do not substitute a pack identifier while leaving an unconverted case quantity.

### Close with evidence

Record the source mapping, destination mapping, applicable packaging relationship, calculation, reviewer, and resulting reconciliation. Follow the receiving team's controls for any inventory correction.

Test supported conversions and missing or conflicting relationships in the agreed test environment. An unresolved relationship should reach an exception owner. Ask an [integration provider](/map/?area=exchange#explore) to show the source record, conversion evidence, and audit history.

<h2 id="identifier-roles">Which question is each identifier answering?</h2>

<dl class="kb-identifier-roles">
  <dt>GTIN: which trade item?</dt><dd>Identifies the defined product and packaging configuration. GS1 Application Identifier <a href="https://ref.gs1.org/ai/01">(01)</a> introduces its 14-digit representation in a GS1 element string.</dd>
  <dt>GTIN plus serial number: which individual instance?</dt><dd>The serial distinguishes an individual instance within the GTIN’s scope. Preserve the pair, rather than treating a serial as a globally unique product key by itself. GS1 identifies the serial field with <a href="https://ref.gs1.org/ai/21">AI (21)</a>.</dd>
  <dt>GTIN plus lot: which batch of that trade item?</dt><dd>A lot can be shared by multiple packs. It does not distinguish one serialized pack from another. The batch or lot field uses <a href="https://ref.gs1.org/ai/10">AI (10)</a>.</dd>
  <dt>SSCC: which logistics unit?</dt><dd>Identifies the physical unit assembled for transport or storage. Its contents need an associated record; the number alone is not a list of the products inside. The SSCC uses <a href="https://ref.gs1.org/ai/00">AI (00)</a>.</dd>
</dl>

For the rules governing these field boundaries, see the [GS1 DataMatrix walkthrough](/knowledge-base/2d-data-matrix/). It explains how to investigate separator loss between scanner output and application input.

The application identifiers shown in parentheses are field labels, not part of the GTIN itself. Keep identifier types and their values in distinct fields when parsing a scan or exchanging records.

### How should a system store a serialized product identifier?

For a GTIN-based serialized instance, use the **GTIN and serial number together**. The GTIN identifies the trade item; the serial distinguishes an instance within its scope. A different lot or expiry is additional context, not a replacement for that pair.

[AI (21)](https://ref.gs1.org/ai/21) permits a variable-length serial of up to twenty characters. Treat serials as text: preserve leading zeros, case, and permitted characters. Avoid numeric conversion or case-insensitive matching that can collapse distinct source values. Keep the GTIN and serial in separate fields or use an unambiguous composite representation.

These are suggested implementation practices. The partner's agreed identifier syntax and exchange profile still determine how the pair is transmitted.

<h2 id="formats">Different lengths do not always mean different trade items</h2>

GTIN structures can contain 8, 12, 13, or 14 digits. Where a system requires a uniform 14-digit representation, shorter GTINs are padded on the left with zeros. This changes the representation, not the trade item. [GS1’s explanation of GTIN uniqueness](https://support.gs1.org/support/solutions/articles/43000734386-are-all-gtins-unique-numbers-) covers this rule.

<div class="kb-table" tabindex="0" role="region" aria-label="GTIN representation lengths">
<table>
<caption>Representing a complete GTIN in a fourteen-digit field</caption>
<thead><tr><th scope="col">Source structure</th><th scope="col">Fill zeros</th><th scope="col">Result</th></tr></thead>
<tbody>
<tr><th scope="row" class="kb-table-short-label">GTIN-8</th><td>Six</td><td>Same GTIN in fourteen positions</td></tr>
<tr><th scope="row" class="kb-table-short-label">GTIN-12</th><td>Two</td><td>Same GTIN in fourteen positions</td></tr>
<tr><th scope="row" class="kb-table-short-label">GTIN-13</th><td>One</td><td>Same GTIN in fourteen positions</td></tr>
<tr><th scope="row" class="kb-table-short-label">GTIN-14</th><td>None</td><td>Already fourteen positions</td></tr>
</tbody>
</table>
</div>

Apply this only to a complete GTIN, including its check digit, with an established identifier type. Do not pad an incomplete value merely to reach an accepted length. Preserve the source value and record the normalization rule.

**A fourteen-digit representation is not necessarily the GTIN-14 data structure.** Fill zeros do not create a new trade item. Constructing a GTIN-14 for a trade-item grouping is an assignment operation with a recalculated check digit, not simply padding an existing value. [GS1’s healthcare allocation rules, section 4](https://ref.gs1.org/standards/gtin-allocation-healthcare/) distinguish these operations.

### Is the Application Identifier part of the GTIN?

No. [AI (01)](https://ref.gs1.org/ai/01) identifies a field whose value is fourteen numeric digits. Its two AI digits and the parentheses printed around them are not part of the GTIN. A complete barcode capture may also contain lot, serial, or expiry data. Parse those fields using the applicable GS1 rules before validating the GTIN; do not simply take the first fourteen characters of a scan.

<h2 id="check-digit">What does the GTIN check digit verify?</h2>

The final digit is calculated from the preceding digits. It can reveal some transcription errors, but it does not establish assignment, package identity, or product authenticity. A check-digit failure should prompt a source-record check rather than an automatic replacement of the final digit.

To calculate the expected digit for a complete GTIN:

1. Set aside the final digit supplied in the record.
2. Starting at the rightmost remaining digit, apply alternating weights of three and one, moving left.
3. Add the weighted values. The expected check digit is the amount needed to reach the next multiple of ten, or zero if the sum is already a multiple of ten.
4. Compare the expected digit with the supplied digit.

In implementation notation: <code>checkDigit = (10 - (weightedSum % 10)) % 10</code>. This expresses the calculation described by [GS1 UK](https://www.gs1uk.org/knowledge-hub/standards/what-is-a-check-digit). Keep the input as a string and convert only individual digits during arithmetic.

For a manual check, use the [GS1 US Check Digit Calculator](https://www.gs1us.org/tools/check-digit-calculator). Follow its instructions for entering the value without its check digit. After the calculation, use the [Company Prefix verification guide](/knowledge-base/global-company-prefix-gcp/#verification) to investigate assignment and the returned company.

<h2 id="system-controls">Validate an import without silently changing its meaning</h2>

Use separate outcomes for structural validation, assignment lookup, package matching, and serialized-instance matching. These suggested controls help explain which stage failed:

<dl class="kb-event-reading">
<div><dt>Wrong type or incomplete value</dt><dd>Retain the received field and its declared type. An NDC, internal SKU, prefix, or barcode payload must not become a GTIN merely because a padding function accepts it.</dd></div>
<div><dt>Unexpected characters or check-digit failure</dt><dd>Compare with the source capture or file. Reject or route the discrepancy for review under the interface contract instead of stripping characters or recalculating a replacement identifier.</dd></div>
<div><dt>Matching normalized value, conflicting package details</dt><dd>Keep both records and the disagreement visible. A numeric match does not explain incompatible package descriptions or units.</dd></div>
<div><dt>Different GTINs, matching descriptions</dt><dd>Investigate the assigned trade items and packaging hierarchy. Do not merge records on brand name or remove an indicator digit to force equality.</dd></div>
<div><dt>Matching GTIN, different serials</dt><dd>The records can describe different instances of the same trade item. Preserve the serial comparison separately from the product match.</dd></div>
</dl>

Test leading-zero preservation through import and export, each supported source length, invalid check digits, missing packaging relationships, and serials that differ by case or leading zeros. Record expected outcomes before execution and retain actual results. No successful format check should silently approve an inventory correction.

<h2 id="ndc-relationship">Connect GTIN and NDC records through the package</h2>

When a file includes both an NDC and a GTIN, preserve them as separate, named fields. For each proposed mapping, record the identifier formats, the product and package descriptions, and the source supporting their relationship. Do not assume that padding a code or removing digits proves a valid crosswalk.

Use the [NDC reference](/knowledge-base/national-drug-code-ndc/) to investigate NDC segmentation and representation. For the FDA format change, see the [12-digit NDC transition dates and converter](/knowledge-base/national-drug-code-ndc/#12-digit-ndc). Its [record comparison steps](/knowledge-base/national-drug-code-ndc/#conflicting-records) explain what to check when NDC records disagree. For the GTIN side, start with the packaging relationship described here: identify the trade item first, then decide whether a representation change or a quantity conversion is actually needed.

For changes to the contents of an individually identified shipping container, follow the [aggregation and exceptions walkthrough](/aggregation-and-exceptions/). It distinguishes a packaging configuration from the history of specific parent-child relationships.
