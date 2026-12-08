---
title: "DSCSA requirements for repackagers: preserve the product connection"
seoTitle: "DSCSA Repackager Requirements & Identifier Records"
description: "Trace repackaged output to original manufacturer identifiers, diagnose missing record links, and review DSCSA verification, return, and retrieval responsibilities."
resourcePath: /dscsa-repackager-requirements/
category: "DSCSA requirements"
date: 2026-12-07T12:00:00Z
updated: 2026-12-08T12:00:00Z
image: /assets/img/knowledge/repackager-identifier-links.svg
imageAlt: "Source and output identifier records joined through a repackaging record, with separate downstream transaction links"
imageInContent: true
sections:
  - { id: "role", label: "Which repackager role?" }
  - { id: "requirements", label: "Requirement map" }
  - { id: "connection", label: "Follow the product connection" }
  - { id: "missing-links", label: "Investigate missing links" }
  - { id: "handoff", label: "Downstream handoff" }
  - { id: "requests", label: "Verification and returns" }
  - { id: "retrieval", label: "Test retrieval and archives" }
  - { id: "investigation", label: "Investigations" }
  - { id: "policy", label: "Current policy" }
  - { id: "sources", label: "Sources & review" }
sources:
  - title: "21 U.S.C. §360eee: definitions, including repackager and authorized"
    url: "https://uscode.house.gov/us/usc/119-136/t21/s360eee/"
  - title: "21 U.S.C. §360eee-1: repackager requirements, subsection (e)"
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

When a repackager assigns an output product identifier, its connection to the original manufacturer's identifier must remain retrievable. That connection is the focus of this reference: how to follow a finished package backward to its source and forward to its downstream transaction.

This is an educational reference for covered U.S. prescription-drug activities. The requirement map points to the law; the record guidance and suggested tests are operating ideas, not a prescribed data format or a complete compliance assessment.

<h2 id="role">Start with the activity and ownership arrangement</h2>

The [section 581 definition](https://uscode.house.gov/us/usc/119-136/t21/s360eee/) covers establishments that repack and relabel product for further sale, or for distribution without a further transaction. Those are distinct branches, identified as 581(16)(A) and (B). Do not classify an operation solely from a service description such as “labeling,” “packaging,” or “distribution.”

A relabeling-only service needs its own scope assessment. Moving intact packages between shipping containers is also a different activity from opening and repackaging the product. Document what physically changes, who owns the product, and whether a subsequent ownership transfer occurs. A business performing multiple roles should assess each applicable role.

For manufacturers and repackagers, the statutory definition of **authorized** refers to valid registration under section 510. Wholesale-distributor licensing and reporting are a different authorization pathway. Use the evidence appropriate to the counterparty's role.

<h2 id="requirements">Map the duty before designing the record</h2>

The following selected duties come from [section 582(e)](https://uscode.house.gov/us/usc/119-149/t21/s360eee-1/). Most listed provisions address repackagers under 581(16)(A); the authorized-partner provision covers both branches. Assess exceptions and current relief separately.

<div class="kb-table" tabindex="0" role="region" aria-label="Selected repackager requirements">
<table>
<caption>Selected duties and suggested evidence</caption>
<thead><tr><th scope="col">Legal provision</th><th scope="col">Duty</th><th scope="col">Evidence</th></tr></thead>
<tbody>
<tr><th scope="row" class="kb-table-short-label">582(e)(1)(A)</th><td>Receive and provide applicable tracing records with ownership transfers; retain transaction records for at least six years.</td><td>Incoming and outgoing transaction references, original messages, and retrieval results.</td></tr>
<tr><th scope="row" class="kb-table-short-label">582(e)(2)(A)</th><td>Apply identifiers to packages and homogeneous cases entering transactions; retain identifier information and original-manufacturer identifier associations for the specified six-year periods.</td><td>Output identifier record joined to the original manufacturer identifier through the repackaging record.</td></tr>
<tr><th scope="row" class="kb-table-short-label">582(e)(3)</th><td>Use only authorized trading partners.</td><td>Role-specific authorization evidence, entity match, and review date.</td></tr>
<tr><th scope="row">582(e)(1)(C), as updated by 582(m)</th><td>Answer covered official recall or investigation requests within 24 hours, unless the Secretary sets another reasonable time.</td><td>Request log and timed retrieval from current and archived systems.</td></tr>
</tbody>
</table>
</div>

Read the tracing provisions with section 582(k): the requirement to exchange transaction history ended November 27, 2023. Applicable historical record retention remains relevant.

<h2 id="connection">Follow an output package back to its source</h2>

<figure class="kb-technical-figure">
<div class="kb-diagram-scroll" tabindex="0" role="region" aria-label="Repackager identifier relationship diagram, scroll horizontally on narrow screens">
<img src="/assets/img/knowledge/repackager-identifier-links.svg" alt="Source identifier records and output identifier records join through a repackaging record. Output records also link to onward transactions. The source-to-output association must remain retrievable in both directions." width="640" height="260" loading="lazy" decoding="async">
</div>
<figcaption>Suggested record relationships, not a prescribed database schema or a production example. The association records product origin; aggregation records containment.</figcaption>
</figure>

<dl class="kb-event-reading">
<div><dt>Incoming product</dt><dd>Retain the original manufacturer identifier and its incoming transaction context, including the relevant lot and expiry records.</dd></div>
<div><dt>Repackaging record</dt><dd>Maintain the source-to-output association through the production record. Confirm that the association remains retrievable after closure, migration, and archival.</dd></div>
<div><dt>Output identifier</dt><dd>Retrieve the output's assigned identifier record and the supporting association to the original manufacturer identifier.</dd></div>
<div><dt>Onward transaction</dt><dd>Identify the outputs actually transferred and retain the transaction context. Distinguish transferred inventory from inventory remaining on hand.</dd></div>
</dl>

### Keep identity and context together

**Operating check:** preserve the full source and output identifiers in their recorded representations. Product codes, serials, lot numbers, and internal job references serve different purposes. Do not replace the original identifier with a supplier name or assume that a serial number is unique across every product.

Make the association point to the supporting production record and its revision. If a system stores a normalized identifier, retain the original value and the documented mapping. A lookup should distinguish an exact association from a broader product or lot match. The [NDC guide](/knowledge-base/national-drug-code-ndc/) and [GTIN reference](/knowledge-base/global-trade-item-number-gtin/) explain the underlying identifier distinctions.

### Preserve the actual relationship scope

**Operating check:** retain every supported source-to-output connection without assuming one input produces one output. The record model should represent the actual operation and preserve the evidence for each association. A shared job number alone should not imply that every input contributed to every output.

Quantity, units of measure, yield, expiry assignment, and production release require their own controls. An identifier link does not prove any of those facts. Distinguish created output records from released, transferred, remaining, or otherwise dispositioned output using the organization's actual records and status definitions.

This association also differs from [aggregation](/aggregation-and-exceptions/). Moving intact packs between cases changes containment; it does not establish a new source-product identity. Keep the parent-child container history separate from the source-to-output association.

<h2 id="missing-links">Investigate a broken connection</h2>

Use the following as suggested investigation paths. Preserve the source evidence before changing any mapping, and assign the operational or quality decision to the responsible reviewer.

<dl class="kb-event-reading">
<div><dt>The output exists, but its source cannot be found</dt><dd>Check whether the association was never captured, failed during an interface transfer, or became inaccessible in an archive. Retrieve the production record and original identifier evidence. Leave the link unresolved until supported; do not fill it from a similar product name.</dd></div>
<div><dt>The lookup finds a lot but not the identifier association</dt><dd>Establish what the stored relationship actually identifies. A lot-level search result is not evidence that the required original-manufacturer identifier connection has been retrieved. Locate the underlying record rather than relabeling the search as successful.</dd></div>
<div><dt>The source query returns unexplained outputs</dt><dd>Inspect join rules, reused internal references, and revision history. Determine whether the returned set reflects recorded associations or merely everything processed under the same job. Have the record owner confirm the supported scope.</dd></div>
<div><dt>The association changed after a correction</dt><dd>Retain the previous association, correction basis, approver, and affected records. Check both lookup directions and any downstream views rebuilt from the link. Correcting a record does not establish that a physical operation occurred.</dd></div>
</dl>

<h2 id="handoff">Check the downstream transaction separately</h2>

[FDA's enhanced-security guidance](https://www.fda.gov/media/171666/download) describes secure, interoperable electronic exchange of transaction information and transaction statements, including package-level identifiers, subject to applicable relief. Internal production records and downstream transaction data serve related but different purposes.

Inspect the outbound transaction as the receiver sees it. Does it identify the transferred output packages with the correct transaction context? Can the repackager still retrieve the original-source association internally? Do not assume that every production detail must appear in the outbound message, or that a successful outbound message proves the internal association exists.

Keep evidence of exchange processing separate from the production release decision. The [EPCIS exchange guide](/epcis-data-exchange/) explains why delivery, parsing, and business acceptance are distinct checks.

<h2 id="requests">Prepare for verification requests and saleable returns</h2>

### Requests about the identifier you assigned

[FDA's verification guidance, section III.F](https://www.fda.gov/media/117950/download), explains the 24-hour response duty for covered requests from authorized partners holding product they believe you repackaged, subject to another reasonable time determined by FDA. The requester need not be an immediate customer. A nonmatching identifier triggers the applicable suspect-product investigation.

**Operating check:** distinguish a completed comparison that finds a mismatch from a failed lookup caused by unavailable records. A system outage is not evidence that an identifier matches or does not match. Preserve the request, lookup result, timing, and escalation; an outage does not itself extend the response deadline.

**Suggested drill:** give the response team an approved test output identifier without the job reference. Check whether it can identify the requesting party, locate the assigned identifier data, document the verification result, and escalate a mismatch. Include a request arriving outside the team's routine staffed hours. An automated acknowledgement is not the verification result.

### Saleable returns use the current requirements

The former repackager return-verification provision in section 582(e)(4)(E) sunset under section 582(k)(2). [FDA's verification guidance, section III.G, footnote 78](https://www.fda.gov/media/117950/download), explains the transition to saleable-return association with TI and TS under section 582(g)(1)(F), subject to applicable relief. Do not apply the wholesaler's separate return-verification duty automatically to the repackager role.

**Operating check:** retrieve the returned output's associated transaction records and its recorded disposition. Keep return-condition review and any suspect-product concerns visible. The sunset does not remove other applicable verification or investigation duties. Organizations performing multiple roles must assess the duty attached to each activity.

<h2 id="retrieval">Prove the connection survives retrieval</h2>

Run a controlled exercise with approved records from your own environment. These are proposed checks, not completed tests or additional statutory requirements.

1. **Start with an output identifier.** Retrieve its source association, supporting production record, and incoming transaction context without relying on the original operator's memory.
2. **Start with the source identifier.** Retrieve the supported output set, recorded disposition, and onward transaction references. Explain any limits on the result.
3. **Repeat from the archive.** Use normal support-team permissions after a record has moved out of the live production system. Check attachments, identifier mappings, and revision history.
4. **Introduce an isolated missing link in a test copy.** Confirm that the lookup exposes the gap instead of inferring a relationship. Restore the approved test baseline afterward; preserve production records.

Record the search inputs, evidence returned, unresolved scope, elapsed time, and reviewer. For a failed lookup, identify whether the issue is capture, mapping, permissions, or archival retrieval, then repeat the affected check after correction.

Keep official tracing requests distinct from partner identifier-verification requests. Section 582(m) updates the covered official-request deadline to **24 hours** from November 27, 2023, unless the Secretary determines another reasonable time. Review [sections 582(e)(1)(C) and (m)](https://uscode.house.gov/us/usc/119-149/t21/s360eee-1/) together. The response team should be able to assemble and review the relevant records within the applicable window.

<h2 id="investigation">Use the source connection during an investigation</h2>

FDA's [verification guidance](https://www.fda.gov/media/117950/download) addresses quarantine and prompt investigation of suspect product. The [FDA notification instructions](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/notify-fda-illegitimate-products) require notification to FDA and appropriate immediate trading partners within 24 hours after an illegitimate-product determination.

A source-product inquiry should lead to the associated outputs, their recorded locations, and applicable downstream recipients. An output-product inquiry should lead backward to its source. That is why the connection must work beyond the packaging line.

Use the applicable investigation procedure to determine the affected scope. Do not automatically classify every output from a job as illegitimate because one record has an error. Record the evidence, determination, physical-product controls, notification history, and disposition. Repairing the data association does not by itself close a product investigation.

<h2 id="policy">Apply relief to the specific provision and transaction</h2>

<div class="kb-date-brief">
<p class="kb-meta">Policy checked December 8, 2026</p>
<p>The manufacturer and repackager endpoint in FDA's <a href="https://www.fda.gov/media/182584/download">October 9, 2024 exemption letter</a> was <strong>May 27, 2025</strong>. It is a past endpoint, not an upcoming deadline.</p>
</div>

FDA's [current exemption summary](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act) describes specified small-dispenser and, where applicable, trading-partner relief until November 27, 2027. It does not provide a blanket repackager extension. A pending individual exemption request is not an approval. Use the [DSCSA timeline](/dscsa-timeline/) to review eligibility and source documents before relying on relief.

Use the [FDA DSCSA document library](/dscsa-resources/) to locate the underlying guidance and exemption letters.

Editorial owner: Trust.med. Primary sources checked December 8, 2026. Confirm role, scope, and legal interpretations with a qualified regulatory or legal reviewer before applying this reference to an operating procedure. This guide does not cover the full set of manufacturing, labeling, registration, or quality requirements for repackaging.
