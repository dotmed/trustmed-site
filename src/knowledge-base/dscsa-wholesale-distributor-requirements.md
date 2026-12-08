---
title: "DSCSA requirements for wholesale distributors: an operational reference"
seoTitle: "DSCSA Wholesale Distributor Requirements & Checks"
description: "Connect wholesale-distributor DSCSA duties to receiving, outbound EPCIS checks, saleable-return verification, exception handling, and retrievable evidence."
resourcePath: /dscsa-wholesale-distributor-requirements/
category: "DSCSA requirements"
date: 2026-12-07T12:00:00Z
updated: 2026-12-08T12:00:00Z
image: /assets/img/knowledge/wholesale-return-evidence.svg
imageAlt: "Transaction association and identifier verification feed a separate saleable-return disposition review"
imageInContent: true
sections:
  - { id: "scope", label: "Scope and current policy" }
  - { id: "partners", label: "Licensing and trading partners" }
  - { id: "transactions", label: "Receiving and shipping data" }
  - { id: "data-exceptions", label: "Route data exceptions" }
  - { id: "returns", label: "Saleable returns" }
  - { id: "investigations", label: "Suspect and illegitimate product" }
  - { id: "records", label: "Records and official requests" }
  - { id: "review", label: "Review the operating controls" }
  - { id: "sources", label: "Sources & review" }
sources:
  - title: "21 U.S.C. §360eee: DSCSA definitions"
    url: "https://uscode.house.gov/us/usc/119-136/t21/s360eee/"
  - title: "21 U.S.C. §360eee-1: requirements, especially subsections (c), (g), and (k)"
    url: "https://uscode.house.gov/us/usc/119-149/t21/s360eee-1/"
  - title: "FDA: Annual licensure reporting by wholesale drug distributors and 3PLs"
    url: "https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/annual-licensure-reporting-wholesale-drug-distributors-and-third-party-logistics-providers"
  - title: "FDA: Check licensure of wholesale drug distributors and 3PLs"
    url: "https://www.fda.gov/drugs/drug-supply-chain-integrity/check-licensure-wholesale-drug-distributors-and-third-party-logistics-providers"
  - title: "FDA: Enhanced Drug Distribution Security at the Package Level, January 2024, revision 1"
    url: "https://www.fda.gov/media/171666/download"
  - title: "FDA: Verification Systems Under DSCSA, December 2023"
    url: "https://www.fda.gov/media/117950/download"
  - title: "FDA: Notify FDA of Illegitimate Products"
    url: "https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/notify-fda-illegitimate-products"
  - title: "FDA: Certain trading partner exemption letter, October 9, 2024"
    url: "https://www.fda.gov/media/182584/download"
  - title: "FDA: Small business dispenser exemption letter, August 6, 2026"
    url: "https://www.fda.gov/media/194424/download"
  - title: "FDA: Current DSCSA exemption summary"
    url: "https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act"
---

Wholesale distributors need coordinated controls for trading partners, transaction records, returned product, and investigations. A working data connection is one part of that operating system; it does not establish that every applicable obligation has been met.

This educational reference summarizes selected duties for covered U.S. prescription-drug transactions. **Requirement** paragraphs identify statutory duties. **FDA guidance** paragraphs describe agency recommendations. **Operating check** paragraphs and investigation steps suggest evidence to review with your operations, quality, and compliance teams. They are not additional legal requirements or a substitute for a qualified review of your circumstances.

<h2 id="scope">Establish the role, product, and applicable relief</h2>

Confirm the entity's role and the product and transaction scope using the [statutory definitions in section 581](https://uscode.house.gov/us/usc/119-136/t21/s360eee/). Physical handling, ownership, and wholesale distribution are not interchangeable concepts. A business performing several activities needs to assess the obligations attached to each role. This guide does not replace the definition's exclusions or the applicable licensing rules.

<div class="kb-date-brief">
  <p class="kb-meta">Policy checked December 8, 2026</p>
  <p>The wholesale-distributor relief in FDA's <a href="https://www.fda.gov/media/182584/download">October 9, 2024 letter</a> ended on <strong>August 27, 2025</strong>. The <a href="https://www.fda.gov/media/194424/download">August 6, 2026 letter</a> provides specified relief until <strong>November 27, 2027</strong> for qualifying small dispensers and, where stated, their trading partners. It is not a blanket extension for wholesale distributors.</p>
</div>

For transactions involving a qualifying small dispenser, identify the exact provision and transaction covered by the letter. Other obligations remain applicable. Keep that analysis separate from any individual FDA waiver, exception, or exemption. A pending request is not an approval; FDA describes its expectations on the [current exemption page](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act).

**Operating check:** retain the partner's stated basis for reliance, the source document, covered requirements, duration, and your review decision. Use the [DSCSA timeline](/dscsa-timeline/) for eligibility details and the [glossary](/dscsa-terms-and-definitions/) for definitions. Recheck the source before applying relief to a different activity or transaction.

<h2 id="partners">Keep licensing and partner authorization distinct</h2>

**Requirement:** wholesale distributors must transact only with authorized trading partners under [section 582(c)(3)](https://uscode.house.gov/us/usc/119-149/t21/s360eee-1/). FDA also states that wholesale distributors need appropriate licensure and annual licensure reporting to be authorized trading partners. See its [annual reporting instructions](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/annual-licensure-reporting-wholesale-drug-distributors-and-third-party-logistics-providers).

For a wholesale-distributor or 3PL counterparty, FDA's [licensure-check page](https://www.fda.gov/drugs/drug-supply-chain-integrity/check-licensure-wholesale-drug-distributors-and-third-party-logistics-providers) directs readers to check applicable state licensing information and the FDA annual reporting database. Use the appropriate authorization evidence for other partner roles; the wholesale-distributor reporting database is not a universal trading-partner register.

FDA cautions that appearing in its reporting database does not establish FDA approval, licensure, or compliance. Each database row represents a license for a facility, so a facility can appear more than once.

**Operating check:** match the legal entity and facility to the business record being approved. Retain the licensing and reporting evidence, retrieval date, reviewer, and next review trigger. Assign responsibility for your own annual submission and for changes affecting partner authorization. A saved company name alone is not a sufficient review record.

<h2 id="transactions">Connect receiving and shipping to the transaction records</h2>

**Requirement:** section 582(c)(1) ties receipt of applicable tracing information to acceptance of ownership and provision of that information to onward transactions. Section 582(c)(2) addresses product identifiers, subject to applicable exceptions. Read these provisions with the enhanced requirements and [FDA's package-level guidance](https://www.fda.gov/media/171666/download).

The enhanced system requires secure, interoperable electronic exchange of transaction information (TI) and transaction statements (TS), including package-level product identifiers in TI, subject to applicable relief. It also requires systems for verification, tracing requests, and saleable-return association. Section 582(k)(1) ended the requirement to provide and receive transaction history (TH) from November 27, 2023; that does not remove applicable retention duties for historical records. See [sections 582(g) and (k)](https://uscode.house.gov/us/usc/119-149/t21/s360eee-1/).

**FDA guidance:** sections V.B through V.D of the [package-level guidance](https://www.fda.gov/media/171666/download) recommend reconciling outbound records with shipped product, confirming incoming TI and TS apply to received product, and resolving discrepancies with the selling partner. These checks connect the data to the physical operation.

### Receiving: establish what reached each system

**Operating check:** start with the purchase or shipment reference, the seller, and the receiving facility. Keep the physical receipt time, ownership timing, event time, and message-processing time distinct. A warehouse scan does not establish when ownership transferred or when the tracing data became available.

Follow the record through three boundaries:

1. **Connection:** locate the actual incoming payload and its sender, recipient, and message reference. If it is absent, establish whether the sender generated and transmitted it.
2. **Application:** inspect validation, capture, mapping, and business-processing results. A stored file may still have been rejected by the receiving application.
3. **Product:** compare complete instance identifiers and the applicable lot, expiration, quantity, and transaction context. Use the relevant aggregation history when inferring contents from a parent scan.

Do not use a serial number alone as a universal lookup key. Preserve the product identity that accompanies it. The [GTIN guide](/knowledge-base/global-trade-item-number-gtin/) explains product and instance identity; the [DataMatrix guide](/knowledge-base/2d-data-matrix/) explains the fields captured by a scan.

### Shipping: check the actual outbound set

**Operating check:** compare the final picked and packed objects with the outbound transaction record. An order quantity can agree while the individual objects differ. Review both the expected count and the complete identifiers, including changes introduced by substitutions, partial shipments, or repacking.

Confirm the intended buyer and destination mapping, TI and TS availability, and exchange result. Retain the outbound payload and its link to the shipment. If the receiving partner reports a discrepancy, use that retained version to investigate instead of exporting a newly changed record and assuming it matches what was sent.

When recovery requires replay, preserve the first attempt and correlate the later result. Confirm that replay did not create a second business transaction. The [EPCIS exchange guide](/epcis-data-exchange/) separates delivery, capture, and downstream acceptance; the [aggregation guide](/aggregation-and-exceptions/) addresses changed container contents.

<h2 id="data-exceptions">Route the exception using the evidence</h2>

These are suggested triage paths. Assign actual roles through your procedures, and route any product-integrity concern to the responsible quality or compliance reviewer promptly.

<div class="kb-table" tabindex="0" role="region" aria-label="Wholesale distributor data exception triage">
<table>
<caption>Distinguish the symptom before choosing a correction</caption>
<thead><tr><th scope="col">Finding</th><th scope="col">Next check</th><th scope="col">First owner</th></tr></thead>
<tbody>
<tr><th scope="row" class="kb-table-short-label">Missing record</th><td>Was the payload generated, sent to the correct recipient, and received? Trace the same message reference across both parties.</td><td>Trading-partner contact and integration support</td></tr>
<tr><th scope="row" class="kb-table-short-label">Processing failure</th><td>Locate the actual error and mapping revision. Confirm whether the failure affected the whole message or selected events.</td><td>Receiving integration owner</td></tr>
<tr><th scope="row" class="kb-table-short-label">Content mismatch</th><td>Compare complete identifiers, scan evidence, and relationship history at the relevant operation time. Equal quantities do not resolve different objects.</td><td>Warehouse operations with the data owner</td></tr>
<tr><th scope="row" class="kb-table-short-label">Product concern</th><td>Preserve product and records for assessment under the suspect-product procedure. A successful retransmission does not resolve the concern.</td><td>Designated quality or compliance reviewer</td></tr>
</tbody>
</table>
</div>

**FDA guidance:** section V.D recommends resolving potential clerical errors or other tracing discrepancies within **10 business days** and not selling affected product onward until the discrepancy is documented and resolved. This is not a ten-day permission to distribute unresolved product. Suspect or illegitimate determinations require the applicable statutory response. See [FDA's discrepancy guidance](https://www.fda.gov/media/171666/download).

**Operating check:** retain the original evidence, confirmed cause, correction, partner agreement, and result of reprocessing. Close the operational exception only when the responsible reviewer can explain what changed and why the resulting record corresponds to the product. Keep any product investigation linked and separately tracked.

<h2 id="returns">Review saleable returns through two separate questions</h2>

<figure class="kb-technical-figure">
<div class="kb-diagram-scroll" tabindex="0" role="region" aria-label="Saleable-return evidence diagram, scroll horizontally on narrow screens">
<img src="/assets/img/knowledge/wholesale-return-evidence.svg" alt="Transaction association and product-identifier verification are separate evidence paths into disposition review. Neither automatically authorizes redistribution." width="640" height="230" loading="lazy" decoding="async">
</div>
<figcaption>Suggested evidence arrangement. Association and verification answer different questions; neither replaces the disposition decision.</figcaption>
</figure>

<div class="kb-wholesale-returns">
  <section><h3>Can the return be associated with its records?</h3><p>Under section 582(g)(1)(F), saleable returns may be accepted only when associated with their TI and TS, subject to applicable relief. The earlier return provision in 582(c)(1)(B)(i) sunset under 582(k)(2).</p></section>
  <section><h3>Has the product identifier been verified?</h3><p>Before further distribution, section 582(c)(4)(D) requires verification of the product identifier, including the standardized numerical identifier, on each sealed homogeneous case or, when not in such a case, on each package.</p></section>
</div>

The legal bases are in [section 582(c)](https://uscode.house.gov/us/usc/119-149/t21/s360eee-1/); FDA's [verification guidance, section III.G](https://www.fda.gov/media/117950/download), explains the verification requirement. A scan that decodes successfully is not, by itself, evidence that the identifier has been verified. The small-dispenser letter does not provide a general exemption from a wholesaler's separate section 582(c)(4)(D) duty.

**Operating check:** retain the returned item's identity, the associated transaction records, the verification request and response, any exception, and the disposition decision. Define who handles an unavailable response or a mismatch. Keep saleable-return and nonsaleable-return workflows distinct, and apply the relevant procedure rather than treating every return as eligible for redistribution.

### Preserve the verification result, not just a status label

**Operating check:** link the scanned fields to the exact request submitted and its response. Retain the responding source or service, request reference, response time, result, and any reason code. Document what the provider's response actually establishes. A local label such as “verified” should lead back to reviewable evidence.

Keep a timeout or unavailable service distinct from a negative verification response. Neither establishes successful verification. Investigate the captured fields, request routing, and response according to the supported process; do not alter the submitted identity merely to obtain a positive result. FDA's [saleable-return guidance, section III.G](https://www.fda.gov/media/117950/download), addresses unresolved verification and possible suspect-product investigation.

Before recording disposition, review transaction association, identifier verification, and other applicable return-condition or product-integrity findings together. A positive identifier response does not resolve an unrelated quality concern. Retain the decision, reviewer, supporting evidence, and any remaining restrictions.

<h2 id="investigations">Separate suspect-product investigation from illegitimate-product notification</h2>

**Requirement:** when a product is determined to be suspect, applicable wholesale-distributor duties include quarantine and prompt investigation, with trading-partner coordination and package-level verification as required. FDA's [verification guidance](https://www.fda.gov/media/117950/download) explains these systems and the distinction between suspect and illegitimate product.

After determining that a product is illegitimate, the distributor must notify FDA and appropriate immediate trading partners within **24 hours**. Product must be quarantined and dispositioned to prevent further distribution. FDA's [notification instructions](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/notify-fda-illegitimate-products) identify the 3911 platform in CDER NextGen as the preferred submission method and describe the email alternative.

**Operating check:** ensure the investigation owner can reach the physical product, transaction evidence, verification results, and relevant partner contacts. Record determination times separately from the first alert or data error. Use those recorded determinations to manage the applicable notifications and follow-up; a general integration ticket should not hide the investigation's status.

Retain the FDA incident reference and partner-notification evidence where applicable. Closure, disposition, and any request to terminate a notification need the appropriate review and FDA process. A corrected data field alone does not establish that a product investigation is closed.

<h2 id="records">Make retained records retrievable</h2>

**Requirement:** applicable transaction records must be maintained for at least six years after the transaction. Suspect-product investigation records have a separate six-year period measured from investigation completion. Illegitimate-product disposition records must also be kept for at least six years after disposition concludes under section 582(c)(4)(B)(v). For covered recall or suspect/illegitimate-product requests from appropriate officials, section 582(m) updates the response limit under 582(c)(1)(C) to 24 hours, unless the Secretary determines another reasonable time. See [sections 582(c) and (m)](https://uscode.house.gov/us/usc/119-149/t21/s360eee-1/).

**Operating check:** run a controlled retrieval exercise using an authorized record from your own systems. Start with the identifiers and transaction reference that a requester would actually supply. Have the person responsible for responses retrieve the evidence through normal access permissions, including any archived or prior-system records.

Record the start time, search path, missing items, provider dependencies, and time the reviewed response package is ready. Confirm that attachments can be opened and refer to the same product and transaction. Measure readiness for a complete response, not just the time to find a filename. Assign an owner to gaps and rerun the affected retrieval after correction.

Keep retention periods and request-response deadlines separate in the procedure. Contractual storage by a service provider does not demonstrate that your team can retrieve a complete response within the required time. Test that handoff, including any dependency on a vendor support ticket.

<h2 id="review">Use an operating review to expose gaps</h2>

These are suggested review prompts, not a compliance score. For each, record the responsible owner, evidence location, last review date, and unresolved actions.

<ul class="kb-wholesale-review">
  <li><strong>Role and scope:</strong> Can the team explain the product, transaction, and entity roles it has assessed?</li>
  <li><strong>Authorization:</strong> Can it retrieve the relevant licensing and partner-authorization evidence?</li>
  <li><strong>Tracing:</strong> Can it follow a transaction from received records through processing and onward exchange?</li>
  <li><strong>Returns:</strong> Can it distinguish transaction association, identifier verification, and the disposition decision?</li>
  <li><strong>Investigations:</strong> Can it locate quarantined product and show the investigation and notification history?</li>
  <li><strong>Retention and retrieval:</strong> Can it produce the applicable records from current and historical systems?</li>
  <li><strong>Relief:</strong> Can it identify the exact FDA document and provision supporting any exemption applied?</li>
</ul>

The [FDA DSCSA document library](/dscsa-resources/) brings the underlying guidance and exemption letters together for review.

Use the [EPCIS testing matrix](/effective-epcis-testing/#test-matrix) for the technical exchange tests within that review. It does not cover the full set of licensing, verification, investigation, or regulatory obligations.

Editorial owner: Trust.med. Primary sources checked December 8, 2026. Review this reference when FDA policy changes and before applying it to a specific operating procedure. Applicability and legal interpretations should be confirmed with a qualified regulatory or legal reviewer.
