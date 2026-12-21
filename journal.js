const finder = document.querySelector('.finder');
if (finder) {
  const input = document.querySelector('#query');
  const entries = [...document.querySelectorAll('.entry')];
  const index = entries.map(el => el.textContent + ' ' + (el.dataset.tags || ''));
  let loading, partial = false;
  function filterPosts() {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    entries.forEach((el, i) => {
      el.hidden = !words.every(word => index[i].toLowerCase().includes(word));
      if (!el.hidden) count++;
    });
    document.querySelector('#count').textContent = (loading === true ? 'Searching…' :
      count ? count + (count === 1 ? ' post' : ' posts') : 'No matches. Try another term.') +
      (words.length && partial ? ' Full text unavailable for some posts.' : '');
  }
  input.oninput = async () => {
    if (loading !== undefined || !input.value.trim()) return filterPosts();
    loading = true;
    filterPosts();
    await Promise.all(entries.map(async (el,i) => {
      try {
        const url = new URL(el.querySelector('h2 a').href);
        if (url.origin !== location.origin) throw Error();
        const res = await fetch(url);
        if (!res.ok) throw Error();
        const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
        index[i] += ' ' + doc.querySelector('.essay, main').textContent;
      } catch { partial = true; }
    }));
    loading = false;
    filterPosts();
  };
  document.querySelector('#clear').onclick = () => {input.value = ''; filterPosts(); input.focus();};
  document.addEventListener('keydown', e => {
    if (e.key==='/' && !e.ctrlKey && !e.metaKey && !e.altKey && document.activeElement !== input) {
      e.preventDefault(); input.focus();
    }
  });
  finder.hidden = false;
  window.addEventListener('pageshow',input.oninput);
  input.oninput();
}

const lab = document.getElementById('lab');
if (lab) {
  const get = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const tests = get('tests'), rate = get('rate');
  if (params.has('tests')) tests.value = params.get('tests');
  if (params.has('rate')) rate.value = params.get('rate');
  let seed = Number(params.get('seed')) >>> 0 || 42;
  const canvas = lab.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  function draw() {
    const n = Number(tests.value), p = Number(rate.value)/100;
    get('n').textContent = n.toLocaleString('en-US');
    get('pct').textContent = rate.value + '%';
    get('mean').textContent = Number((n*p).toFixed(2));
    let state = seed, hits = 0;
    ctx.clearRect(0,0,512,280);
    for (let i=0;i<n;i++) {
      state = (Math.imul(state,1664525) + 1013904223) >>> 0;
      const hit = state / 4294967296 < p;
      if (hit) hits++;
      ctx.fillStyle = hit ? '#0000cd' : '#dfdff4';
      ctx.fillRect(i%128*4,Math.floor(i/128)*4,3,3);
    }
    get('hits').textContent = hits;
    get('copied').textContent = '';
  }
  tests.oninput = rate.oninput = draw;
  get('rerun').onclick = () => {seed = Math.floor(Math.random()*4294967295)+1; draw();};
  get('reset').onclick = () => {seed=42; tests.value=8960; rate.value=5; draw();};
  get('share').onclick = async () => {
    const url = new URL(location.href);
    url.search = new URLSearchParams({tests:tests.value,rate:rate.value,seed});
    url.hash = 'lab';
    try {await navigator.clipboard.writeText(url.href); get('copied').textContent = 'Run link copied.';}
    catch {get('copied').textContent = url.href;}
  };
  lab.hidden = false;
  draw();
  if (location.hash === '#lab') lab.scrollIntoView();
}
