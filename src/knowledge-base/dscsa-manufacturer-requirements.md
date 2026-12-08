---
title: "DSCSA requirements for manufacturers: connect packaging, tracing, and response"
seoTitle: "DSCSA Manufacturer Requirements & Operational Handoffs"
description: "Connect manufacturer DSCSA duties to packaging records, downstream tracing, verification requests, returns, and product investigations with primary-source references."
resourcePath: /dscsa-manufacturer-requirements/
category: "DSCSA requirements"
date: 2026-12-08T12:00:00Z
updated: 2026-12-08T12:00:00Z
sections:
  - { id: "scope", label: "Manufacturer role and scope" }
  - { id: "handoffs", label: "Requirements and handoffs" }
  - { id: "exercise", label: "Test the record connections" }
  - { id: "response", label: "Verification and returns" }
  - { id: "notifications", label: "Investigations and notifications" }
  - { id: "retention", label: "Retention and retrieval" }
  - { id: "policy", label: "Current policy" }
  - { id: "sources", label: "Sources & review" }
sources:
  - title: "21 U.S.C. §360eee: manufacturer and product-identifier definitions"
    url: "https://uscode.house.gov/us/usc/119-136/t21/s360eee/"
  - title: "21 U.S.C. §360eee-1: manufacturer requirements, especially subsection (b)"
    url: "https://uscode.house.gov/us/usc/119-149/t21/s360eee-1/"
  - title: "FDA: Enhanced Drug Distribution Security at the Package Level, January 2024, revision 1"
    url: "https://www.fda.gov/media/171666/download"
  - title: "FDA: Verification Systems Under DSCSA, December 2023"
    url: "https://www.fda.gov/media/117950/download"
  - title: "FDA: Notify FDA of Illegitimate Products"
    url: "https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/notify-fda-illegitimate-products"
  - title: "FDA: Certain trading partner exemption letter, October 9, 2024"
    url: "https://www.fda.gov/media/182584/download"
  - title: "FDA: Current DSCSA exemption summary"
    url: "https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act"
---

A manufacturer needs more than a packaging line that prints serial numbers. The identifier on the package must connect to retained records, the downstream transaction, and the information used to answer a verification request or investigate a product concern.

This educational reference follows those handoffs. The requirement map summarizes selected duties; the suggested evidence and exercise help teams examine their implementation. They are not additional legal requirements or a complete manufacturing-compliance assessment.

<h2 id="scope">Establish the manufacturer role for the product</h2>

The [DSCSA manufacturer definition](https://uscode.house.gov/us/usc/119-136/t21/s360eee/) is product-specific. It includes the approved application or license holder, qualifying co-licensed partners and affiliates, and, for products without such approval or license, the person manufacturing the product. A packaging-service contract or a company name alone does not establish the statutory role.

Confirm the covered product, transaction, legal entity, and activities before assigning responsibilities. Manufacturers and repackagers use a registration-based authorization definition; other trading-partner roles have different authorization criteria. A company performing multiple roles needs to assess all applicable duties.

**Suggested operating record:** identify the entity responsible for each obligation, the team doing the work, any contracted service provider, and who can retrieve the evidence. Include an escalation contact when a handoff fails. A vendor's ability to store data is separate from your team's ability to obtain it in time.

<h2 id="handoffs">Map requirements to evidence crossing team boundaries</h2>

The legal references below are in [section 582](https://uscode.house.gov/us/usc/119-149/t21/s360eee-1/). Team names and evidence examples are suggestions, not prescribed organizational roles.

<div class="kb-table" tabindex="0" role="region" aria-label="Manufacturer requirements and operational handoffs">
<table>
<caption>Selected requirements and evidence to review</caption>
<thead><tr><th scope="col">Requirement</th><th scope="col">Team handoff</th><th scope="col">Evidence</th></tr></thead>
<tbody>
<tr><th scope="row"><strong class="kb-table-row-title">Product identifiers</strong><span class="kb-table-row-note">582(b)(2): identify each package and homogeneous case entering transactions; retain identifier information.</span></th><td>Packaging to the team maintaining identifier records</td><td>Assigned identifier, lot and expiry data, packaging outcome, and the record used for later verification.</td></tr>
<tr><th scope="row"><strong class="kb-table-row-title">Transaction records</strong><span class="kb-table-row-note">582(b)(1): provide applicable tracing records by ownership transfer; retain transaction records.</span></th><td>Distribution to the downstream trading partner</td><td>Transaction reference, transferred packages, original outbound records, and exchange results.</td></tr>
<tr><th scope="row"><strong class="kb-table-row-title">Authorized partners</strong><span class="kb-table-row-note">582(b)(3): transact only with authorized trading partners.</span></th><td>Partner approval to order processing</td><td>Legal entity match, role-specific authorization evidence, reviewer, and review date.</td></tr>
<tr><th scope="row"><strong class="kb-table-row-title">Official requests</strong><span class="kb-table-row-note">582(b)(1)(B), as updated by 582(m): respond to covered official recall or investigation requests within 24 hours, unless the Secretary determines another reasonable time.</span></th><td>Request intake to the records owner</td><td>Received request, retrieval history, response approval, and delivery evidence.</td></tr>
</tbody>
</table>
</div>

Read the tracing duties with [FDA's enhanced-security guidance](https://www.fda.gov/media/171666/download): secure, interoperable electronic transaction information and statements include package-level identifiers, subject to applicable relief. Section 582(k) ended transaction-history exchange requirements; applicable historical retention remains relevant.

The [product-identifier definition](https://uscode.house.gov/us/usc/119-136/t21/s360eee/) includes the standardized numerical identifier, lot, and expiration date in human-readable and machine-readable forms. Use the [NDC](/knowledge-base/national-drug-code-ndc/), [GTIN](/knowledge-base/global-trade-item-number-gtin/), and [DataMatrix](/knowledge-base/2d-data-matrix/) references when reviewing those mappings. A serial number by itself is not the entire product identifier.

<h2 id="exercise">Run one package through three record lookups</h2>

This suggested exercise tests whether the teams can connect their evidence. Use a controlled test environment or an approved read-only review of existing records. It is not a product-release procedure.

<ol class="kb-wholesale-review">
<li><strong>Start at packaging.</strong> Select one package identifier from a completed job. Retrieve the assigned data and the recorded packaging outcome. Confirm the verification team can find the record without relying on an operator's memory or a screenshot.</li>
<li><strong>Follow the transaction.</strong> Locate the ownership-transfer record and the tracing data sent for that package. Compare the recipient and package reference across systems. Preserve the original exchange result and any correction history.</li>
<li><strong>Start again from the recipient's question.</strong> Give the response team the identifier and transaction reference without the packaging job number. Ask it to reconstruct the evidence and identify any unresolved gap.</li>
</ol>

The exercise becomes more useful when it crosses a system boundary: a contract packaging site, a separate warehouse, an external exchange provider, or an archive. Choose a boundary your operation actually uses.

For a controlled negative test, make one test record unavailable to the response team. The result should identify missing evidence and an escalation owner. It should not turn “record unavailable” into either “verified” or “counterfeit.” If an actual verification result shows a mismatch, the suspect-product requirements described below apply.

Use the [EPCIS testing guide](/effective-epcis-testing/) for exchange-specific tests. A successful message transfer does not prove all three lookups work, and passing this exercise does not establish full DSCSA compliance.

<h2 id="response">Handle verification requests and saleable returns distinctly</h2>

[FDA's verification guidance, section III.F](https://www.fda.gov/media/117950/download), describes responding to covered requests from authorized trading partners within **24 hours**, or another reasonable time determined by FDA. The requester need not be an immediate customer. Identifier mismatches must be treated as suspect product and investigated; a response should clearly state the verification result.

**Suggested response record:** requester identity and authorization, receipt time, identifier submitted, records consulted, result, response time, and any investigation reference. Include requests arriving through a supported manual channel. A verification service's availability dashboard does not demonstrate that every request received a substantive answer.

Section III.G, footnote 78, of the same guidance explains that the manufacturer return-verification provision in section 582(b)(4)(E) sunset under section 582(k)(2). Saleable-return association with TI and TS is addressed by section 582(g)(1)(F), subject to applicable relief. Keep that association separate from quality and disposition review; other applicable verification and investigation duties remain.

<h2 id="notifications">Include the manufacturer's additional notification duty</h2>

[FDA's verification guidance](https://www.fda.gov/media/117950/download) addresses quarantine and prompt investigation of suspect product, coordination with trading partners, and handling of cleared or illegitimate product. Keep the product-control record connected to the investigation, not just to an integration support ticket.

<div class="kb-case">
<h3>Two notification triggers to distinguish</h3>
<p><strong>Illegitimate product:</strong> FDA's notification instructions require notice to FDA and appropriate immediate trading partners within 24 hours after the determination.</p>
<p><strong>High risk of illegitimacy:</strong> manufacturers have an additional notification duty within 24 hours after determining, or being notified by FDA or a trading partner, that a product is at high risk of illegitimacy. This can concern product manufactured by, or purported to be manufactured by, the manufacturer.</p>
</div>

Use [FDA's notification instructions](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/notify-fda-illegitimate-products) and the guidance linked there to assess the trigger and recipients. FDA prefers the 3911 platform in CDER NextGen and provides an email alternative. Illegitimate product must be quarantined and dispositioned to prevent further distribution.

**Suggested incident handoff:** preserve the triggering evidence and times, the determination, affected-product assessment, partner notifications, FDA incident reference, and disposition records. Identify who evaluates high-risk notifications even when the product is outside your physical possession. A corrected serial record is not, by itself, a reason to close an investigation or terminate a notification.

<h2 id="retention">Retain records that remain usable after systems change</h2>

[Section 582(b)](https://uscode.house.gov/us/usc/119-149/t21/s360eee-1/) specifies at least six years after the transaction for transaction and identifier information. [FDA's verification guidance](https://www.fda.gov/media/117950/download) distinguishes six-year periods measured from the conclusion of an investigation or illegitimate-product disposition.

**Suggested archive review:** select a record from a previous platform or service provider. Check that the identifier, transaction context, original evidence, and subsequent corrections are readable and connected. Time the retrieval and include any vendor support dependency. Record which retention clock applies instead of treating every record as having the same deletion date.

<h2 id="policy">Check relief against the actual activity</h2>

<div class="kb-date-brief">
<p class="kb-meta">Policy checked December 8, 2026</p>
<p>The manufacturer endpoint in FDA's <a href="https://www.fda.gov/media/182584/download">October 9, 2024 exemption letter</a> was <strong>May 27, 2025</strong>. It is a past endpoint.</p>
</div>

FDA's [current exemption summary](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act) describes specified small-dispenser and trading-partner relief until November 27, 2027. It is not a blanket extension for manufacturers. Identify the covered provision and transaction before relying on it; a pending individual exemption request is not approval. The [DSCSA timeline](/dscsa-timeline/) provides the shared policy reference.

Editorial owner: Trust.med. Primary sources checked December 8, 2026. Confirm scope, interpretations, and current relief with a qualified regulatory or legal reviewer before applying this reference. Manufacturing, labeling, registration, and quality obligations extend beyond this DSCSA overview.
