(() => {
  const input = document.querySelector('#glossary-query');
  if (!input) return;
  const groups = [...document.querySelectorAll('.kb-glossary-group')];
  const normalize = text => text.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const entries = groups.flatMap(group => [...group.querySelectorAll('.kb-glossary-term')].map(term => ({
    term, group, text: normalize(`${term.dataset.aliases} ${term.textContent}`)
  })));
  const buttons = [...document.querySelectorAll('[data-group]')];
  const clear = document.querySelector('#glossary-clear');
  let topic = '';
  function render() {
    const words = normalize(input.value).split(/\s+/).filter(Boolean);
    let count = 0;
    entries.forEach(entry => {
      entry.term.hidden = !!((topic && topic !== entry.group.id) || !words.every(word => word.length <= 3 ? entry.text.split(/\s+/).includes(word) : entry.text.includes(word)));
      if (!entry.term.hidden) count++;
    });
    groups.forEach(group => { group.hidden = !entries.some(entry => entry.group === group && !entry.term.hidden); });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.group === topic)));
    document.querySelector('#glossary-count').textContent = `${count} of ${entries.length} terms${words.length || topic ? ' found' : ''}`;
    document.querySelector('.kb-glossary-empty').hidden = count > 0;
    clear.hidden = !input.value;
  }
  function reset() { input.value = ''; topic = ''; render(); }
  function reveal(hash, focus = false) {
    let id;
    try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (!target || !target.closest('#glossary-terms')) return;
    reset();
    requestAnimationFrame(() => {
      if (focus) target.querySelector('h2, h3')?.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    });
  }
  input.addEventListener('input', render);
  clear.addEventListener('click', () => { input.value = ''; render(); input.focus(); });
  document.querySelector('#glossary-reset').addEventListener('click', () => { reset(); input.focus(); });
  buttons.forEach(button => button.addEventListener('click', () => { topic = button.dataset.group; render(); }));
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) reveal(link.getAttribute('href'), true);
  });
  window.addEventListener('hashchange', () => reveal(location.hash));
  document.querySelector('.kb-glossary-controls').hidden = false;
  render();
  if (location.hash) reveal(location.hash);
})();
