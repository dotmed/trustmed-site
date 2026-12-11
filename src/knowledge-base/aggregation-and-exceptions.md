---
title: "Aggregation and exceptions: follow what is inside the container"
seoTitle: "Pharmaceutical Aggregation & Exceptions: EPCIS Guide"
description: "Reconstruct EPCIS container membership, investigate partial shipments and late events, and distinguish physical disaggregation from corrections to erroneous records."
resourcePath: /aggregation-and-exceptions/
category: "Traceability operations"
templateEngineOverride: njk,md
date: 2026-12-07T12:00:00Z
updated: 2026-12-08T12:00:00Z
image: /assets/img/knowledge/epcis-aggregation-review.svg
imageAlt: "Nested pallet, case, and pack relationships with separate scopes for removing a case or a pack"
imageInContent: true
sections:
  - { id: "aggregation", label: "What aggregation records" }
  - { id: "container-history", label: "Follow the container history" }
  - { id: "partial-shipments", label: "Partial shipments & nested containers" }
  - { id: "missing-event", label: "Find the missing relationship change" }
  - { id: "exceptions", label: "Distinguish the exception" }
  - { id: "resolution", label: "Document the resolution" }
  - { id: "sources", label: "Sources & review" }
sources:
  - title: "GS1: EPCIS 2.0.1 standard, AggregationEvent and error declarations"
    url: "https://ref.gs1.org/standards/epcis/2.0.1/"
  - title: "GS1: EPCIS and CBV Implementation Guideline, sections 5.1 and 5.9"
    url: "https://ref.gs1.org/guidelines/epcis-cbv/"
  - title: "GS1: Core Business Vocabulary 2.0, packing and unpacking"
    url: "https://ref.gs1.org/standards/cbv/2.0.0/"
  - title: "GS1: EPCIS AggregationEvent linked data model"
    url: "https://ref.gs1.org/epcis/AggregationEvent"
---

<h2 id="aggregation">What does pharmaceutical aggregation record?</h2>

Aggregation records a physical parent-child relationship: identified packs placed inside an identified container, or identified cases placed on a pallet. It lets a system connect an outer handling unit with the objects inside it. That relationship must change when the physical contents change.

This differs from a product's packaging configuration. The defined quantity of packs in a case describes a trade-item configuration. “This particular shipping container holds these particular serialized packs” describes an aggregation. The [GTIN packaging guide](/knowledge-base/global-trade-item-number-gtin/) explains the first distinction; this article follows the second.

In the [EPCIS AggregationEvent model](https://ref.gs1.org/epcis/AggregationEvent), the parent and child identifiers identify the objects involved. The action describes whether children were added, removed, or observed in an aggregation. A shipping event for a parent does not, by itself, supply a verified inventory of its children.

The [GS1 implementation guideline, section 5.1](https://ref.gs1.org/guidelines/epcis-cbv/), explains inference from aggregation history. A reader interpreting an outer-container event needs the relevant packing information and changes to the relationship. An old packing record is insufficient when contents have since changed.

<h2 id="container-history">Reconstruct the container relationship history</h2>

<figure class="kb-technical-figure">
<div class="kb-diagram-scroll" tabindex="0" role="region" aria-label="Technical diagram, scroll horizontally on narrow screens">
<img src="/assets/img/knowledge/epcis-aggregation-review.svg" alt="Pallet contains case, case contains serialized packs. Removing a case from a pallet differs from removing a pack from a case." width="640" height="330" loading="lazy" decoding="async" style="width:100%;height:auto">
</div>
<figcaption>Conceptual containment only, not a shipment record or a prescribed pack count. Each relationship has its own history.</figcaption>
</figure>

Start with the actual parent identifier, relevant child identifiers, and the operation time under review. Retrieve the applicable relationship history and corrections before inferring contents from an outer-container scan.

<dl class="kb-event-reading">
<div><dt>ADD</dt><dd>Establishes the specified aggregation relationships. Retain the parent, children, event time, and business context.</dd></div>
<div><dt>DELETE</dt><dd>Removes aggregation relationships according to the event's scope. It does not destroy the products or erase their identities. Inspect the complete event before deciding which relationships changed.</dd></div>
<div><dt>OBSERVE</dt><dd>Records an observation without establishing or removing the relationships. It does not replace missing relationship-change evidence.</dd></div>
</dl>

The [EPCIS standard](https://ref.gs1.org/standards/epcis/2.0.1/) defines these actions. The [Core Business Vocabulary](https://ref.gs1.org/standards/cbv/2.0.0/) supplies business-step meanings such as packing and unpacking. Interpret the action and business context together.

### Read the full removal scope

In an AggregationEvent with `DELETE`, named children are removed from the parent. If both `childEPCs` and `childQuantityList` are empty, **all children are disaggregated**. Treating an empty child list as “nothing changed” can leave an incorrect container inventory. This rule is defined in [GS1 EPCIS section 7.4.3](https://ref.gs1.org/standards/epcis/2.0.1/).

When reviewing a serialized-pack workflow, distinguish an explicit instance list from class-level quantities. A quantity alone cannot identify the individual serials. Record whether your conclusion is supported at instance or class level; do not manufacture a serial list to fill a gap.

<h2 id="partial-shipments">Partial shipments and nested containers</h2>

A shipment split and a physical unpacking operation answer different questions. First establish whether the container's contents actually changed. Shipping an intact handling unit as part of a larger order does not itself establish disaggregation. Removing objects from that unit does require the relationship history to reflect what actually happened.

For a nested hierarchy, review each relevant edge: pallet to case, then case to pack. Evidence that a case left a pallet does not mean the packs left that case. Likewise, a pack's absence from one case is not evidence that it entered another. Obtain the source evidence for each changed relationship.

Use this investigation sequence for partial shipments:

1. **Fix the scope.** Identify the shipment reference, parent, packaging level, and operation time being reviewed.
2. **Separate quantities from instances.** Compare expected quantities and complete instance identifiers independently. Equal counts can conceal different objects.
3. **Follow only supported relationships.** Apply relevant additions, removals, and corrections at each nesting level. Investigate conflicting membership or circular relationships.
4. **State the remaining uncertainty.** Identify the exact relationship or interval that lacks evidence. An incomplete trace should remain visibly incomplete.

These are suggested reconciliation controls, not additional EPCIS event types. Use the [exchange guide](/epcis-data-exchange/) to investigate where missing history stopped moving.

<h2 id="missing-event">Locate a missing relationship change</h2>

A difference between expected contents and physical observations can reflect a physical discrepancy, incomplete data, or incorrect processing. The disagreement alone does not identify the cause.

### Compare the evidence at each handoff

Preserve source events, exchanged messages, receiver processing results, and receiving observations. Establish whether the relevant change exists at the source, was made available through the agreed exchange, and was applied downstream. An omitted message, rejected message, and incorrect relationship calculation need different corrections.

Moving the relevant EPCIS events between partners is part of [Trust.med’s data-exchange role](/solutions/pharmaceutical-data-exchange/). Reconciliation still needs the source history and evidence of how the receiving application processed it.

### Reconstruct the relationship at the operation time

Compare event times with receipt and processing times. A late-arriving event can describe an earlier physical change. Use the applicable history and corrections rather than treating message arrival order as physical operation order.

Do not create a new physical-movement record merely to make two screens agree. Establish the supported history and correction first. The [EPCIS exchange guide](/epcis-data-exchange/#investigation) separates delivery from downstream processing.

<h2 id="exceptions">Similar symptoms can require different responses</h2>

The following are suggested investigation questions. Use your organization's procedures to determine disposition, escalation, and release.

<dl class="kb-event-reading">
  <div><dt>The relationship change is missing</dt><dd>Find the source event and the exchange and processing evidence. If the record is accurate but unavailable downstream, resolve that handoff through the supported recovery process.</dd></div>
  <div><dt>The pack appears in two containers</dt><dd>Check whether an old relationship was removed, whether identifiers were mapped correctly, and whether a repeated or erroneous event was applied. For a direct case-to-pack relationship, investigate conflicting simultaneous membership. Nested pallet-to-case relationships need to be interpreted at their own level.</dd></div>
  <div><dt>The recorded removal names the wrong pack</dt><dd>Compare the scan and handling evidence with the event. A correctable data error is different from a later physical movement. Do not invent another unpacking operation to conceal an earlier incorrect record.</dd></div>
  <div><dt>A scan does not match the expected contents</dt><dd>Confirm the identifier and packaging level, then compare the physical observation with the relevant relationship history. Keep both a physical discrepancy and a data discrepancy open until evidence resolves them.</dd></div>
</dl>

EPCIS provides error declarations for erroneous event assertions. A genuine later disaggregation uses the appropriate relationship-change event; correcting an event that was wrong when recorded uses the supported correction mechanism. Review the [GS1 guideline's error-handling section 5.9](https://ref.gs1.org/guidelines/epcis-cbv/) and your partner profile before applying a correction. Preserve the original evidence and make the correction visible to affected consumers.

### Deliver corrections as a coherent history

The [GS1 guideline, section 5.9.5](https://ref.gs1.org/guidelines/epcis-cbv/), recommends capturing an error declaration and associated corrective events together. A consumer that sees a correction without the declaration can retain contradictory assertions.

Agree who can issue the correction, how affected recipients receive it, and how their derived container view is rebuilt. Retain the original record and its correction relationship. Verify that the corrected view changes only the intended scope, including any downstream inference from the parent. Test this with [matrix case T10](/effective-epcis-testing/#T10).

<h2 id="resolution">Close the issue with a supported relationship history</h2>

Record the parent and disputed child identifiers, relevant source events, confirmed cause, approved recovery action, and resulting relationship history. Reconcile that history with physical receiving evidence and document any unresolved scope.

Before closure, confirm that the recovery has not created duplicate downstream work or changed unrelated container relationships. Record who reviewed the result and any remaining limits. A successful data correction is evidence for the operational review, not automatic authorization to release product.

When testing an integration, plan checks for a complete history, a missing removal, a wrong-child removal, and a delayed message. The [EPCIS testing guide and matrix](/effective-epcis-testing/) explain how to distinguish expected results from observed outcomes. Record actual results from the system under test; the investigation guidance here is not a completed test or a certification.

Editorial owner: Trust.med. This is an operational explanation, not a determination of DSCSA obligations. For regulatory terminology and current policy context, see the [DSCSA reference](/dscsa-terms-and-definitions/) and [timeline](/dscsa-timeline/).
