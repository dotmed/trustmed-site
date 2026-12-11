---
title: "EPCIS testing: prove the workflow, not just the file"
seoTitle: "EPCIS Testing: Validation Workflow & Test Matrix"
description: "Test EPCIS structure, identifiers, business rules, and partner acceptance with a practical test matrix and evidence-based acceptance criteria."
resourcePath: /effective-epcis-testing/
category: "Data exchange & interoperability"
templateEngineOverride: njk,md
date: 2026-12-07T12:00:00Z
updated: 2026-12-08T12:00:00Z
sections:
  - { id: "define-success", label: "Define a useful pass" }
  - { id: "checked-examples", label: "Separate validation layers" }
  - { id: "test-baseline", label: "Prepare reproducible evidence" }
  - { id: "test-matrix", label: "Use the test matrix" }
  - { id: "partner-testing", label: "Test with a partner" }
  - { id: "release-review", label: "Review release readiness" }
  - { id: "sources", label: "Sources & review" }
sources:
  - title: "GS1: EPCIS 2.0.1 and CBV 2.0.0 artefacts"
    url: "https://ref.gs1.org/standards/epcis/artefacts"
  - title: "GS1: EPCIS 2.0.1 JSON Schema (Draft 7)"
    url: "https://ref.gs1.org/standards/epcis/2.0.1/epcis-json-schema.json"
  - title: "GS1: EPCIS standard, capture and query interfaces"
    url: "https://ref.gs1.org/standards/epcis/2.0.1/"
  - title: "GS1: Core Business Vocabulary 2.0"
    url: "https://ref.gs1.org/standards/cbv/2.0.0/"
---

<h2 id="define-success">What should EPCIS testing prove?</h2>

An EPCIS test should state **which layer passed, what evidence supports that result, and what remains untested**. Parsing a file, satisfying a schema, matching a shipment, and completing a trading partner's workflow are different outcomes.

Start with one business operation and its intended recipient. Write down the expected identifiers, site, event sequence, and receiving outcome. Then introduce one controlled fault at a time. This guide provides a starter test plan for that approach. For the underlying handoffs, read the [EPCIS data exchange guide](/epcis-data-exchange/).

<dl class="kb-event-reading">
  <div><dt>Document structure</dt><dd>Can the file be parsed, and does it satisfy the selected schema with the intended validation settings?</dd></div>
  <div><dt>Identifiers and context</dt><dd>Do the full object identifiers, locations, and business vocabulary agree with the intended shipment and confirmed master data?</dd></div>
  <div><dt>Business sequence</dt><dd>Do the events describe the expected operation? Can the team explain missing, delayed, repeated, or corrected events?</dd></div>
  <div><dt>Partner outcome</dt><dd>Can the intended recipient process the data, report an exception, and recover without creating duplicate business work?</dd></div>
</dl>

The [GS1 artefacts directory](https://ref.gs1.org/standards/epcis/artefacts) provides separate JSON Schema, XML XSD, and JSON-LD SHACL resources. Select the artefact for the document and version you actually exchange. Record the exact schema revision and validator configuration used in each test. JSON, XML, JSON-LD expansion, and SHACL checks have different scopes.

<h2 id="checked-examples">Separate structural validation from business acceptance</h2>

A schema can check document structure without establishing whether a destination belongs to the intended recipient or an object belongs to the expected shipment. Those questions need confirmed master data and business context.

<dl class="kb-event-reading">
<div><dt>Missing required fields</dt><dd>Confirm that the selected schema rejects the missing field and reports its location. Preserve the actual validator output.</dd></div>
<div><dt>Timestamp formats</dt><dd>Confirm that date-time validation is enabled and detects invalid dates. Record the validator's configuration, not just its name.</dd></div>
<div><dt>Destination assignment</dt><dd>A structurally acceptable identifier still needs reconciliation with the intended destination and approved site master.</dd></div>
<div><dt>Shipment membership</dt><dd>Compare the full object identifiers with the expected shipment. Correct field structure does not establish that the correct objects were supplied.</dd></div>
</dl>

The [GS1 JSON Schema](https://ref.gs1.org/standards/epcis/2.0.1/epcis-json-schema.json) uses the <code>date-time</code> format for timestamps. Include a controlled invalid-date test to establish whether your validator enforces it. Retain tool version, schema revision, enabled checks, and actual results. A pass covers only the checks performed.

<h2 id="test-baseline">Make the test reproducible</h2>

Build a small evidence package before execution. The input must be partner-approved test data, with an agreed recipient and environment. Keep production identifiers and confidential records out of shared test reports unless their use is explicitly authorized.

- **Input manifest:** preserve the exact payload, a file hash, expected event set, master-data revision, and each controlled change.
- **Configuration:** record application build, mapping revision, schema and vocabulary versions, partner profile, validator settings, and interface limits.
- **Acceptance contract:** name the expected result at each stage and the person responsible for confirming it. Define timing limits with the partner rather than borrowing an arbitrary timeout.
- **Execution trail:** record request, message, event, and capture references where available, plus actual responses and downstream records. Keep timestamps with their meanings.

A file hash identifies the bytes used in a run. It is not a business-event identifier or proof that the content is correct. Preserve the original and transformed payloads separately when a mapping changes the document.

<h2 id="test-matrix">A starter matrix for the whole workflow</h2>

All {{ testMatrix | length }} entries are planning prompts, not reported test results. Adapt them to the agreed interface contract. Use “not run,” “passed,” “failed,” or “blocked” for each execution, and keep the observed result separate from the expected result.

Use the cases in groups: [baseline and validation](#T01), [partner acceptance and recovery](#T06), and [history, access, and regression](#T09). Mark a case not applicable only with a documented reason and reviewer.

<p id="matrix-scroll-help" class="kb-matrix-help">On smaller screens, scroll across the table to compare outcomes and evidence.</p>
<div class="kb-table kb-epcis-matrix" tabindex="0" role="region" aria-label="EPCIS starter test matrix" aria-describedby="matrix-scroll-help">
<table>
<caption>14 proposed tests, with expected outcomes and evidence</caption>
<colgroup><col class="kb-matrix-case"><col><col><col></colgroup>
<thead><tr><th scope="col">Test case</th><th scope="col">Input / change</th><th scope="col">Expected outcome</th><th scope="col">Evidence</th></tr></thead>
<tbody>
{% for test in testMatrix %}
<tr id="{{ test.id }}">
<th scope="row"><a href="#{{ test.id }}">{{ test.id }}</a><strong>{{ test.title }}</strong><span>{{ test.layer }}</span></th>
<td>{{ test.change }}</td><td>{{ test.expected }}</td><td>{{ test.evidence }}</td>
</tr>
{% endfor %}
</tbody>
</table>
</div>

A deliberately invalid test passes only when the system detects the intended fault at the expected stage. A missing-field test that fails because authentication is broken has not demonstrated missing-field handling. Record it as blocked, resolve access, and rerun it.

<h2 id="partner-testing">Move from local checks to partner evidence</h2>

Before sending anything, agree a sandbox, test identifiers, permitted operations, profile revision, and escalation contact. Create partner-approved test payloads and preserve the baseline, controlled changes, and version history so results can be reproduced.

Use the [Core Business Vocabulary](https://ref.gs1.org/standards/cbv/2.0.0/) when reviewing business-step and disposition meanings. Add cases for the operations you actually perform, such as packing relationships, partial receipts, or corrections. Agree the expected sequence with the operations team; do not infer it from file arrival order alone.

The [EPCIS standard](https://ref.gs1.org/standards/epcis/2.0.1/) defines capture and query interfaces. Your test evidence should also cover the surrounding integration: correlate the sender's request with the receiver's processing result and the downstream business record. A transport acknowledgement alone does not prove that downstream work completed.

When using [Trust.med for EPCIS data exchange](/solutions/pharmaceutical-data-exchange/), include the connected sending and receiving applications in the test scope so the result covers the complete business workflow.

For a failed test, retain the original input, error details, correlation references, and relevant master-data version. Record the responsible owner and correction, then rerun both the failed case and a nearby successful case. For retries and replay, inspect downstream operation counts as well as responses.

Close a test cycle with explicit unresolved items and their owners. A passing schema or integration test does not establish product authenticity, identifier assignment, or DSCSA compliance. Use the [DSCSA reference](/dscsa-terms-and-definitions/) for regulatory terminology and your organization's review process for acceptance decisions.

<h2 id="release-review">Turn results into a release decision</h2>

The integration owner should assemble the evidence; the receiving operations owner should confirm that the resulting workflow is usable. Security and quality reviewers participate where the tested scope requires them. A green dashboard without traceable results is insufficient evidence for this review.

<div class="kb-table" tabindex="0" role="region" aria-label="Suggested EPCIS release review gates">
<table>
<caption>Suggested release gates to agree before testing</caption>
<thead><tr><th scope="col">Gate</th><th scope="col">Evidence</th><th scope="col">Unresolved when</th></tr></thead>
<tbody>
<tr><th scope="row" class="kb-table-short-label">Data accuracy</th><td>Baseline and intended rejection cases have reproducible results.</td><td>Only schema checks passed, or a failure occurred at the wrong stage.</td></tr>
<tr><th scope="row" class="kb-table-short-label">Workflow</th><td>The receiver confirms the intended record and reconciles the relevant identifiers.</td><td>Delivery succeeded but downstream processing remains unverified.</td></tr>
<tr><th scope="row" class="kb-table-short-label">Recovery</th><td>Retry, replay, correction, and applicable partial-failure cases show no duplicate business work.</td><td>Recovery requires an unexplained manual edit or loses the original evidence.</td></tr>
<tr><th scope="row" class="kb-table-short-label">Limitations</th><td>Remaining issues have owners, due dates, accepted scope, and reviewer decisions.</td><td>A critical case is blocked, unrun, or outside the evidence supplied.</td></tr>
</tbody>
</table>
</div>

Record the accepted build and profile, decision, reviewers, unresolved items, and conditions that require retesting. Do not turn a blocked test into a pass to meet a release date. A limited release decision must identify its excluded operations and the person accepting that limitation.

After a change, choose regression cases by impact: a site mapping affects destination acceptance; a query change affects completeness; a retry-policy change affects duplicate handling. Retain the previous baseline so the comparison is reviewable.

Editorial owner: Trust.med. Review the schema version, partner profile, and test expectations whenever the integration changes.
