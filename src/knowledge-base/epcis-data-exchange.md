---
title: "EPCIS data exchange: event fields, partner handoffs, and troubleshooting"
seoTitle: "EPCIS Data Exchange for Pharmaceutical Teams"
description: "Understand EPCIS event fields, capture and query interfaces, validation, and partner acceptance. Trace failed handoffs through the evidence at each stage."
resourcePath: /epcis-data-exchange/
category: "Data exchange & interoperability"
date: 2026-12-07T12:00:00Z
updated: 2026-12-08T12:00:00Z
image: /assets/img/knowledge/epcis-exchange-evidence.svg
imageAlt: "EPCIS handoffs and supporting evidence from capture through receiving reconciliation"
imageInContent: true
sections:
  - { id: "what-is-epcis", label: "What EPCIS communicates" }
  - { id: "shipment", label: "Follow the handoff" }
  - { id: "event", label: "Read the shipping event" }
  - { id: "interface-contract", label: "Define the interface contract" }
  - { id: "investigation", label: "Find the missing handoff" }
  - { id: "partner-agreement", label: "Agree before connecting" }
  - { id: "related-resources", label: "EPCIS guides & related resources" }
  - { id: "sources", label: "Sources & review" }
sources:
  - title: "GS1: EPCIS standard archive and current version"
    url: "https://ref.gs1.org/standards/epcis/archive"
  - title: "GS1: EPCIS 2.0.1 and CBV 2.0.0 specifications and artefacts"
    url: "https://ref.gs1.org/standards/epcis/artefacts"
  - title: "GS1: EPCIS standard, capture and query interfaces"
    url: "https://ref.gs1.org/standards/epcis/2.0.1/"
  - title: "GS1: Core Business Vocabulary 2.0"
    url: "https://ref.gs1.org/standards/cbv/2.0.0/"
  - title: "GS1: EPCIS and CBV Implementation Guideline, March 2023"
    url: "https://ref.gs1.org/guidelines/epcis-cbv/"
  - title: "GS1: ObjectEvent linked data model"
    url: "https://ref.gs1.org/epcis/ObjectEvent"
---

<h2 id="what-is-epcis">What is EPCIS data exchange?</h2>

**EPCIS (Electronic Product Code Information Services)** is a GS1 standard for sharing visibility events across applications and organizations. An event connects identified objects with a time, a place, and business context. In a pharmaceutical supply chain, that can help another system understand which serialized packs were shipped and what happened to them next.

A barcode scan supplies identifiers and other encoded fields. Creating an event adds context about the operation. For the underlying data, start with the [GTIN packaging guide](/knowledge-base/global-trade-item-number-gtin/) and [GS1 DataMatrix walkthrough](/knowledge-base/2d-data-matrix/).

The [GS1 archive](https://ref.gs1.org/standards/epcis/archive) lists **EPCIS 2.0.1**, published July 1, 2025, as the current version at this review. The accompanying [artefacts page](https://ref.gs1.org/standards/epcis/artefacts) lists CBV 2.0.0. This guide uses the EPCIS 2.0 family of concepts. A partner's supported version, format, and implementation profile must still be confirmed. A current standard does not establish what a particular endpoint accepts.

<h2 id="shipment">Trace the handoffs separately</h2>

<figure class="kb-technical-figure">
<div class="kb-diagram-scroll" tabindex="0" role="region" aria-label="Technical diagram, scroll horizontally on narrow screens">
<img src="/assets/img/knowledge/epcis-exchange-evidence.svg" alt="Four connected EPCIS handoffs: capture, exchange, downstream processing, and physical reconciliation, each with evidence to retain." width="640" height="330" loading="lazy" decoding="async">
</div>
<figcaption>Trace each handoff using its own evidence. One service may cover several stages; delivery alone does not establish downstream acceptance.</figcaption>
</figure>

<ol class="kb-checklist" role="list">
<li><div><strong>Capture the operation</strong><p>Retain the event created from the physical operation and the capture result. Confirm which application created it and which repository retained it.</p></div></li>
<li><div><strong>Exchange the data</strong><p>Retain the intended recipient, exchanged payload, correlation reference, and transport response. Establish what the response actually acknowledges.</p></div></li>
<li><div><strong>Check downstream processing</strong><p>Locate the receiving application's processing result. Storage of an incoming message does not establish successful mapping or business acceptance.</p></div></li>
<li><div><strong>Reconcile with receiving</strong><p>Compare the relevant full identifiers and transaction references with physical receiving observations. Assign unresolved discrepancies to an owner.</p></div></li>
</ol>

[Trust.med’s network](/solutions/pharmaceutical-data-exchange/) handles EPCIS data movement between pharmaceutical trading partners. The handoff distinctions below help define what needs to happen on either side of that exchange.

Capture, storage, and exchange are separate responsibilities. A capture application creates events from operations. A repository retains events and supports query access. An exchange connection makes selected data available to another party. The [EPCIS standard](https://ref.gs1.org/standards/epcis/2.0.1/) defines capture and query interfaces; confirm which responsibilities each service covers.

<h2 id="event">Read event fields in their business context</h2>

Use the [GS1 ObjectEvent model](https://ref.gs1.org/epcis/ObjectEvent) for formal field definitions. The following explains selected fields; it is not a complete implementation profile.

<dl class="kb-event-reading">
<div><dt><code>type</code> and <code>action</code></dt><dd>Identify the event model and its action. An ObjectEvent with OBSERVE records an observation; the action alone does not establish whether ownership changed.</dd></div>
<div><dt><code>epcList</code></dt><dd>Contains instance identifiers. A bare serial number or product GTIN alone does not identify the same serialized instance.</dd></div>
<div><dt><code>eventTime</code></dt><dd>Describes when the operation occurred. Preserve the applicable time-zone information. A repository's <code>recordTime</code> describes recording time, which is a different fact.</dd></div>
<div><dt><code>readPoint</code></dt><dd>Identifies the observation location. Do not substitute a destination address merely because that is where the shipment is going.</dd></div>
<div><dt><code>bizStep</code> and <code>disposition</code></dt><dd>Describe the business operation and resulting condition. Check their meanings and representations against the agreed vocabulary and binding.</dd></div>
<div><dt><code>destinationList</code></dt><dd>Describes transfer destinations with their types. Location, owning party, and possessing party are distinct concepts; validate the type as well as the identifier.</dd></div>
</dl>

The [Core Business Vocabulary](https://ref.gs1.org/standards/cbv/2.0.0/) supplies shared meanings. Receiving a data message is not the CBV business step <code>receiving</code>, which concerns objects received at a location and added to inventory. Review the [implementation guideline](https://ref.gs1.org/guidelines/epcis-cbv/) with the partner's profile.

<h2 id="interface-contract">Define the interface contract before exchanging events</h2>

“Supports EPCIS” is not a complete integration specification. Record the supported version, document representation, interface, validation artefacts, business profile, and operational acceptance criteria separately.

### Match the validation artefact to the document

GS1 publishes JSON Schema, XML XSDs, a JSON-LD context, SHACL resources, and interface definitions in its [EPCIS artefacts directory](https://ref.gs1.org/standards/epcis/artefacts). These serve different purposes. A JSON Schema check does not demonstrate JSON-LD processing, and an XML document needs the applicable XML schema. Record the precise revisions and validator settings used.

Separate the standard's structural checks from additional partner requirements. A destination can be structurally acceptable while missing from the receiver's site master. An object identifier can fit the expected syntax while referring to an object outside the intended shipment. The [EPCIS testing guide](/effective-epcis-testing/) explains how to test those layers independently.

### Specify what each acknowledgement establishes

Use the following as an acceptance discussion, not a set of universal response labels. Each interface must define its own response semantics.

<div class="kb-table" tabindex="0" role="region" aria-label="EPCIS handoff acceptance evidence">
<table>
<caption>Evidence to request at each stage</caption>
<thead><tr><th scope="col">Stage</th><th scope="col">Evidence</th><th scope="col">Open question</th></tr></thead>
<tbody>
<tr><th scope="row" class="kb-table-short-label">Transport</th><td>Request reference, recipient, response, and time.</td><td>Was the content accepted for processing, or merely delivered?</td></tr>
<tr><th scope="row" class="kb-table-short-label">Validation and capture</th><td>Validation details and capture outcome, including later results if processing is asynchronous.</td><td>Can the downstream business application use the event?</td></tr>
<tr><th scope="row" class="kb-table-short-label">Processing</th><td>Mapping results, exception details, and the resulting business record.</td><td>Does that record reconcile with the intended shipment and physical observations?</td></tr>
<tr><th scope="row" class="kb-table-short-label">Reconciliation</th><td>Identifier comparison, discrepancy disposition, and responsible reviewer.</td><td>Are any unresolved issues still preventing the intended operation?</td></tr>
</tbody>
</table>
</div>

### Read an asynchronous capture result

For the EPCIS 2.0 REST capture interface, `202 Accepted` starts a job; it does not prove storage. Follow `/capture/{captureID}` to completion. Check `running`, `success`, and error details. With `rollback`, a failed job rejects all events; with `proceed`, some may have been captured. These are interface-specific semantics from [GS1 section 12.6](https://ref.gs1.org/standards/epcis/2.0.1/).

For operations, the practical question is whether the expected objects are available to the receiving workflow. For engineering, retain the submitted event set, capture ID, final job result, and per-event errors. Reconcile accepted and rejected events before replaying. If the connection uses a different interface, document its equivalent evidence instead of assuming these endpoints exist.

### Make retrieval reproducible

When a partner retrieves events, record the query, authorization scope, time filters, pagination state, and retrieval time. Agree how to detect an interrupted retrieval and resume it without duplicating downstream work. A successful first page is not evidence that the complete requested history was retrieved.

Use separate tests for late-arriving events and corrections. A recurring query based only on recent operation times may overlook an older operation recorded later. Select the supported retrieval strategy with the repository owner and prove its behavior with the [test matrix](/effective-epcis-testing/#T11).

### Keep event identity separate from delivery attempts

An event, a message carrying events, and a retry attempt are different things to track. Preserve event identifiers where supplied, message or request correlation references, and attempt outcomes. A new filename is not sufficient evidence of a new business operation.

Before enabling retries, agree how duplicates are recognized and how an uncertain result is investigated. Replaying a message must not silently repeat a downstream receiving or inventory operation. Test that behavior under the actual partner contract rather than assuming the repository or transport will handle every duplicate.

### Keep three clocks visible

Operational investigations need the time of the event, the repository recording time, and the integration's receipt or processing time. Store each with its meaning. A slow handoff and a late source record can produce the same apparent delay but have different owners. Preserve original offsets and document any normalization used for comparison. When timestamps cannot establish sequence, request additional source evidence rather than ordering by filenames.

### Preserve meaning through transformations

If middleware changes the representation, retain the original payload, transformed payload, mapping version, and processing result. Compare full identifiers, vocabulary meanings, locations, and event times. A syntactically valid output can still contain an incorrect destination or business step.

Do not use message arrival order as a substitute for operation time. For containment, retrieve the relevant relationship history rather than treating an outer-container shipping event as a complete list of children. The [aggregation guide](/aggregation-and-exceptions/) addresses that history and its exceptions.

<h2 id="investigation">Find the handoff that failed</h2>

Treat a “delivered” status according to the evidence behind it. It may acknowledge transport without establishing downstream acceptance. These are suggested troubleshooting steps, not GS1-mandated status labels.

### Preserve the original reference

Keep the sender's payload, correlation reference, intended recipient, and response together. Compare full object identifiers with the receiver's records and scans. A matching filename alone does not establish a matching shipment.

### Locate the processing result

Trace the correlation reference through intake and the receiving integration. Identify the last successful stage and first supported error. Distinguish a rejected message from a stored message that has not completed downstream processing. Do not infer a site-mapping failure without the processing evidence.

### Investigate the reported discrepancy

For a location discrepancy, compare identifier type, assignment, and intended facility with confirmed partner master data. For an object discrepancy, compare the complete identifier sets and shipment context. Keep unfamiliar values unresolved rather than assigning the nearest matching name.

### Recover and reconcile

Have the authorized owner approve any correction and use the supported replay or recovery procedure. Retain the original evidence, change, and subsequent processing result. Confirm the receiving workflow can use the corrected data and that recovery has not duplicated business work. Product disposition remains subject to the organization's procedures.

<h2 id="partner-agreement">What should teams agree before connecting?</h2>

Use these questions in an onboarding conversation. Ask for an example and an accountable owner for each answer.

- **What will you accept?** Confirm the EPCIS version, XML or JSON representation, vocabulary rules, partner profile, extensions, and required master data. Record the exact specification revisions.
- **How will data move?** Confirm endpoint or retrieval method, authentication, authorized recipients, file or event limits, and expected delivery timing.
- **What does each response mean?** Identify the evidence for transport delivery, event capture, and downstream business processing. Agree how the sender learns of a later rejection.
- **How do we recover?** Agree retry handling, duplicate detection, corrections, replay permissions, and an escalation contact. Demonstrate a failed handoff as well as a successful one.
- **How will we reconcile?** Select shipment and event references that both teams can trace. Decide how unresolved identifiers, missing events, and physical/data discrepancies reach an owner.

For a provider discussion, use the [Integrate & Exchange area of the Pharmatech Map](/map/?area=exchange#explore). Bring the handoff questions above and ask the provider to show exactly where each status and exception would be visible.

This guide explains event exchange. It does not establish DSCSA compliance from a successful transfer or a valid document. For the regulatory context, use the [DSCSA terminology reference](/dscsa-terms-and-definitions/) and [maintained timeline](/dscsa-timeline/).

<h2 id="related-resources">Continue through the EPCIS knowledgebase resources</h2>

- **[EPCIS testing and test matrix](/effective-epcis-testing/):** define expected results, record observed outcomes, and exercise rejection and recovery.
- **[Aggregation and exceptions](/aggregation-and-exceptions/):** reconstruct container relationships and investigate missing or incorrect changes.
- **[GTIN and serialized identifiers](/knowledge-base/global-trade-item-number-gtin/):** distinguish a trade item, an instance, and a logistics unit.
- **[GS1 DataMatrix parsing](/knowledge-base/2d-data-matrix/):** preserve the fields captured before they become part of an event.

All of these resources are available in the [knowledgebase](/knowledge-base/).
