/* Browser-local conversion; this module performs no lookup or persistence. */
(function () {
  'use strict';
  const shapes = { '4-4-2': [4, 4, 2], '5-3-2': [5, 3, 2], '5-4-1': [5, 4, 1] };
  function convertNdc(raw, declared = '', target = '11') {
    if (target !== '11' && target !== '12') return { error: 'Choose an 11-digit or 12-digit output.', field: 'target' };
    const input = String(raw).trim();
    if (!input) return { error: 'Enter the 10-digit NDC from your source record.' };
    if (!/^[0-9-]+$/.test(input)) return { error: 'Use digits and standard hyphens only. Check the original record rather than deleting unexpected characters.' };
    const digits = input.replace(/-/g, '');
    if (digits.length === 11) return { error: 'This value contains 11 digits. This tool converts 10-digit inputs only. Confirm the existing representation with your source.' };
    if (digits.length === 12) return { error: 'This value contains 12 digits. This tool does not convert 12-digit NDCs. Use the format guidance below.' };
    if (digits.length !== 10) return { error: 'Enter exactly 10 digits. Do not add or remove digits to force a match.' };
    if (declared && !Object.hasOwn(shapes, declared)) return { error: 'Select a supported source structure.' };
    let segments, shape;
    if (input.includes('-')) {
      segments = input.split('-');
      shape = segments.map(s => s.length).join('-');
      if (!Object.hasOwn(shapes, shape)) return { error: 'The hyphen positions must establish 4-4-2, 5-3-2, or 5-4-1 segments. Check the source record.' };
      if (declared && declared !== shape) return { error: 'The selected structure conflicts with the hyphens. Resolve the source structure before converting.', field: 'format' };
    } else {
      if (!declared) return { error: 'The digits alone do not establish segment boundaries. Select a source structure only after confirming it from the label or source record.', field: 'format' };
      shape = declared;
      let offset = 0;
      segments = shapes[shape].map(length => { const segment = input.slice(offset, offset + length); offset += length; return segment; });
    }
    const widths = target === '12' ? [6, 4, 2] : [5, 4, 2];
    const addedZeros = segments.map((value, i) => widths[i] - value.length);
    const converted = segments.map((value, i) => value.padStart(widths[i], '0'));
    const changes = addedZeros.flatMap((count, i) => count ? [(count === 1 ? 'one leading zero' : 'two leading zeros') + ' to the ' + ['labeler', 'product', 'package'][i] + ' segment'] : []);
    return { source: segments.join('-'), shape, target, targetShape: widths.join('-'), segments: converted, addedZeros,
      explanation: 'Added ' + changes.join(' and ') + ' (' + shape + ' to ' + widths.join('-') + ').',
      digits: converted.join(''), formatted: converted.join('-') };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { convertNdc };
  if (typeof document === 'undefined') return;
  const form = document.getElementById('ndc-form');
  if (!form) return;
  const input = document.getElementById('ndc-input'), format = document.getElementById('ndc-format');
  const error = document.getElementById('ndc-error'), result = document.getElementById('ndc-result');
  const output = document.getElementById('ndc-output'), status = document.getElementById('ndc-copy-status');
  const copy = document.getElementById('ndc-copy'), target = document.getElementById('ndc-target');
  let revision = 0;
  function clearResult() {
    revision++;
    result.hidden = true;
    output.value = '';
    error.textContent = '';
    status.textContent = '';
    input.removeAttribute('aria-invalid');
    format.removeAttribute('aria-invalid');
    target.removeAttribute('aria-invalid');
  }
  form.hidden = false;
  form.addEventListener('input', clearResult);
  form.addEventListener('change', clearResult);
  form.addEventListener('reset', clearResult);
  form.addEventListener('submit', event => {
    event.preventDefault();
    clearResult();
    const conversion = convertNdc(input.value, format.value, target.value);
    if (conversion.error) {
      error.textContent = conversion.error;
      const field = conversion.field === 'target' ? target : conversion.field === 'format' ? format : input;
      field.setAttribute('aria-invalid', 'true');
      field.focus();
      return;
    }
    output.value = conversion.digits;
    document.getElementById('ndc-source').textContent = conversion.source;
    document.getElementById('ndc-rule').textContent = conversion.explanation;
    document.getElementById('ndc-result-title').textContent = 'Your ' + conversion.target + '-digit representation';
    document.getElementById('ndc-result-format').textContent = conversion.targetShape + ' result';
    document.getElementById('ndc-result-context').textContent = conversion.target === '12'
      ? 'FDA 6–4–2 format, effective March 7, 2033. Use this result for transition preparation; it does not replace today’s 11-digit reimbursement representation.'
      : '5–4–2 reimbursement representation. Confirm the receiving system’s requirements before use.';
    const visual = document.getElementById('ndc-segmented');
    visual.replaceChildren();
    conversion.segments.forEach((segment, index) => {
      if (index) visual.append(document.createTextNode('-'));
      if (conversion.addedZeros[index]) {
        const added = document.createElement('mark');
        added.textContent = '0'.repeat(conversion.addedZeros[index]);
        visual.append(added, document.createTextNode(segment.slice(conversion.addedZeros[index])));
      } else visual.append(document.createTextNode(segment));
    });
    result.hidden = false;
    result.focus();
  });
  copy.addEventListener('click', async () => {
    const value = output.value, currentRevision = revision;
    if (result.hidden || !value) return;
    try {
      await navigator.clipboard.writeText(value);
      if (revision === currentRevision) status.textContent = 'Copied ' + value.length + ' digits without hyphens.';
    } catch (_) {
      if (revision !== currentRevision) return;
      output.focus();
      output.select();
      status.textContent = 'Automatic copy is unavailable. The result is selected so you can copy it manually.';
    }
  });
})();
