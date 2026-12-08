---
title: "GS1 DataMatrix: read the scan and find the parsing error"
seoTitle: "GS1 DataMatrix: GTIN, Lot, Serial & Scan Parsing"
description: "Read GS1 DataMatrix fields, understand FNC1 and ASCII 29 separators, validate expiration dates, and troubleshoot scanner-to-application parsing errors."
image: /assets/img/knowledge/gs1-datamatrix-anatomy.svg
imageAlt: "GS1 DataMatrix schematic showing the L-shaped finder pattern, alternating timing edges, data region, and quiet zone; no encoded product data."
imageInContent: true
category: "Pharmaceutical identifiers"
date: 2026-12-07T12:00:00Z
updated: 2026-12-08T12:00:00Z
sections:
  - { id: "what-is-gs1-datamatrix", label: "Data Matrix or GS1 DataMatrix?" }
  - { id: "scan-example", label: "Inspect the scan interfaces" }
  - { id: "decoded-fields", label: "Read the four fields" }
  - { id: "expiration-date", label: "Validate the expiration date" }
  - { id: "missing-separator", label: "Find the missing separator" }
  - { id: "investigation", label: "Locate the point of failure" }
  - { id: "acceptance-checks", label: "Test the complete scan route" }
  - { id: "interpretation", label: "What the scan establishes" }
  - { id: "sources", label: "Sources & review" }
sources:
  - title: "GS1 Sweden: Date-format change for regulated healthcare products, effective January 1, 2025"
    url: "https://gs1.se/en/news/change-of-date-format-for-regulated-healthcare-products/"
  - title: "GS1 Sweden: Use GS1 DataMatrix"
    url: "https://gs1.se/en/standards-and-services/use-gs1-datamatrix/"
  - title: "GS1 DataMatrix Guideline, release 2.5.1 (encoding and scanner transmission)"
    url: "https://ref.gs1.org/guidelines/datamatrix/"
  - title: "GS1 Application Identifier 01: GTIN"
    url: "https://ref.gs1.org/ai/01"
  - title: "GS1 Application Identifier reference (including AI 17: expiration date)"
    url: "https://ref.gs1.org/ai/"
  - title: "GS1 Application Identifier 10: batch or lot number"
    url: "https://ref.gs1.org/ai/10"
  - title: "GS1 Application Identifier 21: serial number"
    url: "https://ref.gs1.org/ai/21"
---

<h2 id="what-is-gs1-datamatrix">Data Matrix is the symbol. GS1 supplies the data rules.</h2>

**GS1 DataMatrix** uses the Data Matrix ECC 200 barcode symbology with GS1 data conventions. Application Identifiers (AIs) identify the fields, and an initial FNC1 symbol character signals the GS1 format. A generic Data Matrix can carry other content, so its appearance alone does not establish that it contains a GS1 element string. [GS1 Sweden’s introduction](https://gs1.se/en/standards-and-services/use-gs1-datamatrix/) explains the distinction.

For receiving and integration teams, the important question is what reaches the application after scanning. A successful read of the symbol is only the beginning. Field boundaries must survive the scanner configuration, interface, and parser.

<figure class="kb-datamatrix-anatomy">
  <div class="kb-datamatrix-layout">
    <img src="/assets/img/knowledge/gs1-datamatrix-anatomy.svg" width="480" height="440" loading="lazy" decoding="async" alt="GS1 DataMatrix schematic showing the L-shaped finder pattern, alternating timing edges, data region, and quiet zone; no encoded product data.">
    <dl>
      <div><dt>1. Finder pattern</dt><dd>The solid L-shaped edges help locate and orient the symbol.</dd></div>
      <div><dt>2. Timing pattern</dt><dd>Alternating light and dark modules on the opposite edges establish the grid.</dd></div>
      <div><dt>3. Data region</dt><dd>A real symbol contains encoded data and error-correction information here. The visible pattern is illustrative and does not encode product data.</dd></div>
      <div><dt>4. Quiet zone</dt><dd>Clear space surrounds the symbol, at least one module wide. A module is one small square in the grid.</dd></div>
    </dl>
  </div>
  <figcaption>Single-region schematic, not a scannable barcode. Translucent colors distinguish structural features; they are not printing guidance. GS1 formatting is signaled by the initial FNC1 within the encoded data, not by a different outer shape. Larger symbols can contain multiple data regions. See the <a href="https://ref.gs1.org/guidelines/datamatrix/">GS1 DataMatrix guideline, sections 1.1 and 2.2.1</a>.</figcaption>
</figure>

<h2 id="scan-example">Inspect the label, scanner output, and application input</h2>

The printed label, scanner transmission, and parsed application fields are different representations. Compare them using the actual captured record.

<dl class="kb-event-reading">
<div><dt>Human-readable text</dt><dd>Parentheses identify the AIs on the label. Those parentheses are not encoded as parentheses in the GS1 element string.</dd></div>
<div><dt>Symbology identification</dt><dd>When transmitted by the configured scanner, <code>]d2</code> reports GS1 DataMatrix. It is not part of the GTIN. The initial FNC1 is a symbol-level feature, not the literal word “FNC1” in application text.</dd></div>
<div><dt>Separators</dt><dd>Inspect ASCII 29, hexadecimal <code>1D</code>, in scanner output where a separator is required. A logging display may hide control characters, so preserve raw bytes or an escaped representation.</dd></div>
</dl>

[GS1’s DataMatrix guideline, sections 2.2 and 3.1](https://ref.gs1.org/guidelines/datamatrix/) describes encoding and scanner transmission. Confirm the device's interface and configuration before interpreting its output.

### What should an integration preserve?

Keep the original capture and the decoded fields separately. Record the scanner model, interface, configuration revision, capture time, and parser version when investigating a discrepancy. These are suggested diagnostic records, not additional GS1 label requirements.

Agree whether the interface returns a raw element string, escaped text, or already separated fields. A keyboard-style interface and a device SDK may expose control characters differently. A readable screen value alone is insufficient to establish which bytes reached the application.

If a log renders a separator as <code>\u001d</code> or <code>&lt;GS&gt;</code>, establish whether that is display notation or literal text in the payload. Do not insert the visible notation into production data as a substitute for the control character.

<h2 id="decoded-fields">At the application: four fields, four meanings</h2>

<div class="kb-decoded-fields">
  <section><h3><span>AI 01</span> GTIN</h3><p>Fourteen numeric digits after the AI. Preserve leading zeros. This identifies the trade item, including its packaging context.</p><a href="https://ref.gs1.org/ai/01">GS1 field definition</a></section>
  <section><h3><span>AI 17</span> Expiration date</h3><p>Six digits in YYMMDD format. This is the expiration field, not the manufacturing date.</p><a href="https://ref.gs1.org/ai/">GS1 AI reference</a></section>
  <section><h3><span>AI 10</span> Batch or lot</h3><p>A variable-length value, up to 20 characters. A separator delimits it when followed by another element string.</p><a href="https://ref.gs1.org/ai/10">GS1 field definition</a></section>
  <section><h3><span>AI 21</span> Serial number</h3><p>A variable-length value, up to 20 characters. When it is the final field, the end of the data terminates it.</p><a href="https://ref.gs1.org/ai/21">GS1 field definition</a></section>
</div>

These four AI definitions do not establish a universal field requirement or order for every product or market. Use the GS1 AI definitions and the requirements for the actual application.

<h2 id="expiration-date">Validate the expiration date as a date, not just six digits</h2>

AI (17) uses <code>YYMMDD</code>. Preserve the original six characters and validate the interpreted calendar date, including month length and leap-year handling. Do not pass the value to a locale-dependent date parser or assume that any six digits form a valid date. Use the applicable GS1 year-interpretation rules rather than a hard-coded century.

For regulated healthcare products, GS1 requires a specific day in encoded production and expiration dates from **January 1, 2025**. The day placeholder <code>00</code> is no longer permitted for that use. [GS1 Sweden’s date-format notice](https://gs1.se/en/news/change-of-date-format-for-regulated-healthcare-products/) explains the change and distinguishes encoded data from other human-readable dates on the package.

When an older capture or conflicting label is encountered, retain the source and route the discrepancy through the applicable review process. Do not silently replace a missing day with the first or last day of the month. Parsing the barcode does not authorize changing the manufacturer's expiry information or releasing product.

<h2 id="missing-separator">Investigate a missing field boundary</h2>

When a variable-length lot is followed by another element string, losing the separator can cause the parser to consume subsequent characters as part of the lot. A length check alone may not detect the error if the combined value remains within the field limit.

**Do not repair the message by splitting on every “21.”** Those digits can occur inside a lot value. Recover the boundary from the original capture and supporting label evidence; an isolated damaged string cannot reliably reconstruct it.

### Which fields need a separator?

AI (01) and AI (17) have predefined lengths, allowing the parser to locate the next element from their lengths. AI (10) and AI (21) need a separator when another element follows; the end of the data terminates a final variable-length field.

For a general parser, **fixed length and predefined length are not interchangeable**. Use GS1's predefined-length table and AI definitions rather than deciding solely from a field's maximum length. [The DataMatrix guideline, section 2.2.3](https://ref.gs1.org/guidelines/datamatrix/), explains this distinction. Do not hard-code the four fields in this article as the only permitted AIs or assume they always arrive in the same order.

<h2 id="investigation">Locate the point of failure</h2>

Compare the same capture at the scanner output, integration input, and parser input. Inspect escaped characters or hexadecimal bytes. Check whether ASCII 29 survives each boundary, including text-cleaning and serialization steps.

If the separator is absent at the scanner interface, investigate the symbol and scanner configuration. If it is present there but absent downstream, inspect the intervening transformations. If it reaches the parser, review the parser's field handling. Do not assume a cause from the final merged value alone.

<dl class="kb-event-reading">
<div><dt>No decode or intermittent reads</dt><dd>Inspect the physical symbol, print condition, scanner capability, and configuration. Capture the label and device details. A read failure occurs before an application can parse the fields.</dd></div>
<div><dt>Lot and serial appear merged</dt><dd>Compare the same capture before and after each interface. Identify the first point where the required separator is missing, then inspect that component's transformation rules.</dd></div>
<div><dt>Field boundaries survive, but values change</dt><dd>Compare parsed fields with stored fields. Inspect numeric coercion, trimming, truncation, date conversion, and case handling. Preserve lot and serial as text.</dd></div>
<div><dt>The fields match the capture, but receiving rejects them</dt><dd>Inspect product assignment, packaging-level mapping, expected shipment context, and business rules. A correct decode can still describe an unexpected product or instance.</dd></div>
</dl>

After an approved correction, replay the retained capture in the test environment and compare each field with its source. Preserve leading zeros and retain the original bytes, processing evidence, correction, and observed result.

Include approved test data whose lot contains the digits <code>21</code>. Those digits must remain within the lot until its actual boundary. Exercise the complete scanner-to-application route, including logging and middleware, rather than testing only pasted text.

<h2 id="acceptance-checks">Test the route that staff actually use</h2>

Choose approved test labels and record expected field values before execution. Use the real device, interface, middleware, parser, and receiving screen. These are suggested acceptance checks, not completed test results:

- Confirm that separators survive when lot or serial is followed by another field, and that a final variable-length field ends correctly.
- Check supported field orders and permitted lengths, including lot values containing digits that resemble an AI.
- Verify leading zeros, case, and permitted characters through storage and export, not only in the scanner's preview.
- Exercise valid and invalid calendar dates, leap-day handling, and the regulated-healthcare day requirement.
- Confirm that malformed or unsupported input reaches a visible exception rather than producing a partial record that appears successful.

Retain the expected values, original capture, parsed fields, processing response, and review outcome. A passing test should show that the intended values reached the intended fields. A scanner beep alone does not establish that result.

<h2 id="interpretation">A decoded field is not yet a verified product record</h2>

A parser can separate the fields correctly while the receiving system still maps the GTIN to the wrong packaging level. Continue with the [GTIN packaging guide](/knowledge-base/global-trade-item-number-gtin/) when deciding what one scanned item represents. Preserve the GTIN and serial together when working with an individual serialized instance.

If a lookup returns an unexpected company, use the [Company Prefix verification guide](/knowledge-base/global-company-prefix-gcp/#verification) to investigate the assignment and business relationship. A successful decode alone does not establish product authenticity or authorize a shipment decision.

For an implementation review, ask an [identification and capture provider](/map/?area=capture#explore) to show the raw output and the resulting application fields for this kind of boundary case. The useful evidence is that the values survive the complete handoff, not merely that the device makes a successful scan sound.
