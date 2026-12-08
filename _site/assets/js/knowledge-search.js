(() => {
  const input = document.querySelector('#kb-query');
  if (!input) return;
  const groups = [...document.querySelectorAll('.kb-topic-group')];
  const entries = groups.flatMap(group => [...group.querySelectorAll('.kb-directory-card')].map(card => ({
    card, group, topic: group.dataset.topic,
    text: `${group.dataset.topic} ${card.dataset.search}`.toLocaleLowerCase()
  })));
  const buttons = document.querySelector('#kb-topic-buttons');
  const clear = document.querySelector('#kb-clear');
  let topic = '';
  function render() {
    const terms = input.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    entries.forEach(entry => {
      entry.card.hidden = !!((topic && topic !== entry.topic) || !terms.every(term => entry.text.includes(term)));
      if (!entry.card.hidden) count++;
    });
    groups.forEach(group => { const visible=entries.filter(entry => entry.group === group && !entry.card.hidden).length; group.hidden=visible===0; group.querySelector('.kb-topic-count').textContent=`${visible} ${visible===1?'reference':'references'}`; });
    buttons.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.topic === topic)));
    document.querySelector('#kb-result-count').textContent = `${count} ${count === 1 ? 'reference' : 'references'}${terms.length || topic ? ' found' : ''}`;
    document.querySelector('.kb-empty').hidden = count > 0;
    clear.hidden = !input.value;
    document.querySelector('#kb-clear-filters').hidden = !input.value && !topic;
  }
  ['', ...new Set(entries.map(entry => entry.topic))].forEach(value => {
    const button = document.createElement('button');
    button.type = 'button'; button.dataset.topic = value;
    const label=document.createElement('span');label.textContent=value||'All references';
    const count=document.createElement('span');count.className='kb-topic-button-count';count.textContent=entries.filter(entry=>!value||entry.topic===value).length;
    button.append(label,count);
    button.addEventListener('click', () => { topic = value; render(); });
    buttons.append(button);
  });
  input.addEventListener('input', render);
  document.querySelectorAll('[data-kb-query]').forEach(button=>button.addEventListener('click',()=>{topic='';input.value=button.dataset.kbQuery;render();input.focus();}));
  document.querySelector('#kb-clear-filters').addEventListener('click',()=>{topic='';input.value='';render();});
  clear.addEventListener('click', () => { input.value = ''; render(); input.focus(); });
  document.querySelector('#kb-reset').addEventListener('click', () => { topic = ''; input.value = ''; render(); input.focus(); });
  document.querySelector('.kb-search').hidden = false;
  document.querySelector('#kb-topic-nav').hidden = false;
  render();
})();
