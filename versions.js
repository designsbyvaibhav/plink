// The panel of versions beside a screen. Clicking one plays what changed from the version before it.
// Each version runs in its own frame, so old copies keep their own code. Frames opened from disk can only talk by message.
function showVersions(name, versions) {
  // The panel's own look. Not part of the app.
  document.head.insertAdjacentHTML('beforeend', `<style>
body { display:flex; height:100vh; overflow:hidden; }
.versions { flex:none; width:260px; padding:24px 16px; overflow-y:auto; background:var(--color-surface); }
.versions h2 { padding:0 12px 12px; font:var(--type-title); }
.versions ol { display:flex; flex-direction:column; gap:var(--space-8); margin:0; padding:0; list-style:none; }
.versions button { width:100%; padding:14px 12px 10px; border-radius:var(--radius-16); background:none; text-align:left; }
.versions button:hover { background:var(--color-card); }
.versions button[aria-current] { background:var(--color-action-soft); }
.versions b { display:block; font-weight:700; }
.stage { position:relative; flex:1; min-width:0; }
.stage iframe { position:absolute; inset:0; width:100%; height:100%; border:0; }
@media (max-width:700px) {
  body { flex-direction:column; }
  .versions { width:auto; max-height:30vh; }
}
</style>`);
  const last = versions.length;
  const src = n => `${n === last ? '' : `versions/${name}/${n}/`}${name}-screen.html`;
  document.body.insertAdjacentHTML('afterbegin', `<nav class="versions" aria-label="Versions"><h2>Versions</h2><ol>${versions.map((v, i) =>
    `<li><button data-version="${i + 1}"><b>${i + 1}. ${v.title}</b><span class="small soft">${v.note}</span></button></li>`).reverse().join('')}</ol></nav><main class="stage"></main>`);
  const stage = document.querySelector('.stage');
  let latest = 0;

  const open = n => new Promise(done => {
    const f = document.createElement('iframe');
    f.title = `Version ${n}`; f.style.opacity = 0; f.inert = true;
    f.onload = () => done(f);
    f.src = src(n);
    stage.append(f);
  });
  const ask = (f, message) => new Promise(done => {
    addEventListener('message', function hear(e) {
      if (e.source === f.contentWindow) { removeEventListener('message', hear); done(e.data); }
    });
    f.contentWindow.postMessage(message, '*');
  });

  async function show(n, play) {
    const mine = ++latest, state = play ? versions[n - 1].state : undefined;
    document.querySelectorAll('[data-version]').forEach(b => b.toggleAttribute('aria-current', +b.dataset.version === n));
    const [next, before] = await Promise.all([open(n), play && n > 1 ? open(n - 1) : null]);
    const from = before && mine === latest ? await ask(before, { state }) : null;
    before?.remove();
    if (mine !== latest) return next.remove();
    await ask(next, { state, from });
    if (mine !== latest) return next.remove();
    next.style.opacity = 1; next.inert = false;
    [...stage.children].forEach(f => { if (f !== next && f.style.opacity === '1') f.remove(); });
  }
  document.querySelector('.versions').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) show(+b.dataset.version, true);
  });
  show(last, false);
}
