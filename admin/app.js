const $ = s => document.querySelector(s), app = $('#app'), V = 'https://www.gstatic.com/firebasejs/10.12.2/';
const esc = v => String(v ?? '').replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const F = {
  products: 'name slug sku category brand voltage capacity chemistry price:n gst:n priceWithCharger:c chargers description:t features:l applications:l specs:k image imageAlt warranty seoTitle seoDescription:t status:s',
  categories: 'name slug description:t status:s',
  chargers: 'name model sku voltage current chemistry price:n gst:n warranty description:t status:s'
};
const LABEL = { price: 'Price in ₹, excluding GST (0 = on enquiry)', gst: 'GST %', chargers: 'Optional charger IDs (comma separated)', image: 'Image path or URL', features: 'Features (one per line)', applications: 'Applications (one per line)', specs: 'Specifications (one per line, Name: Value)' };
if (!FB.apiKey) app.textContent = 'Setup needed: fill admin/config.js (see SETUP.md).';
else start();
async function start() {
  const { initializeApp } = await import(V + 'firebase-app.js');
  const A = await import(V + 'firebase-auth.js'), D = await import(V + 'firebase-firestore.js');
  const f = initializeApp(FB), auth = A.getAuth(f), db = D.getFirestore(f);
  const all = async c => (await D.getDocs(D.collection(db, c))).docs.map(d => ({ ...d.data(), id: d.id }));
  const safe = fn => async (...a) => { try { await fn(...a); } catch (e) { alert(e.message); } };
  const btn = (parent, text, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.onclick = safe(fn); parent.append(b, ' '); };
  A.onAuthStateChanged(auth, safe(async user => {
    $('#nav').innerHTML = '';
    if (!user) return login();
    if (!(await D.getDoc(D.doc(db, 'settings', 'private')).then(() => true, () => false))) { app.textContent = 'This account is not an admin.'; return btn(app, 'Logout', () => A.signOut(auth)); }
    Object.keys(F).forEach(c => btn($('#nav'), c, () => list(c)));
    btn($('#nav'), 'Dashboard', dash); btn($('#nav'), 'Publish website', publish); btn($('#nav'), 'Logout', () => A.signOut(auth));
    await dash();
  }));
  function login() {
    app.innerHTML = '<form><h2>Login</h2><input type="email" placeholder="Email" required><input type="password" placeholder="Password" required><button>Login</button></form>';
    const [e, p] = app.querySelectorAll('input');
    app.querySelector('form').onsubmit = safe(async ev => { ev.preventDefault(); await A.signInWithEmailAndPassword(auth, e.value, p.value); });
    btn(app, 'Reset password', async () => { await A.sendPasswordResetEmail(auth, e.value); alert('If the account exists, a reset email was sent.'); });
  }
  async function dash() {
    const [p, c, h] = await Promise.all(Object.keys(F).map(all));
    const recent = [...p].sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || '')).slice(0, 5);
    app.innerHTML = `<h2>Dashboard</h2><p>Products: ${p.length} · Published: ${p.filter(x => x.status === 'published').length} · Draft: ${p.filter(x => x.status !== 'published').length} · Categories: ${c.length} · Chargers: ${h.length}</p><p>Recently updated: ${recent.map(x => esc(x.name)).join(', ')}</p>`;
    if (!p.length) btn(app, 'Import current website products', importAll);
  }
  async function importAll() {
    await new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/js/products-seed.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
    for (const n of PRODUCT_CATEGORIES) await D.setDoc(D.doc(db, 'categories', slugify(n)), { name: n, slug: slugify(n), status: 'published' });
    for (const [order, p] of PRODUCTS.entries()) await D.setDoc(D.doc(db, 'products', p.id), { ...p, order, slug: slugify(p.name), brand: 'SR INDUSTRIES', gst: 18, status: 'published', updatedAt: new Date().toISOString() });
    alert('Imported.'); await dash();
  }
  async function list(c) {
    const rows = await all(c);
    app.innerHTML = `<h2>${c}</h2><input placeholder="Search name, category or status"><div></div>`;
    btn(app, 'Add new', () => edit(c, {}));
    const box = app.querySelector('div'), q = app.querySelector('input');
    const draw = () => { box.innerHTML = ''; rows.filter(r => `${r.name} ${r.category} ${r.status}`.toLowerCase().includes(q.value.toLowerCase())).forEach(r => {
      const d = document.createElement('div'); d.className = 'row'; d.innerHTML = `<span>${esc(r.name)} <small>(${esc(r.status)}) ID: ${esc(r.id)}</small></span><span></span>`; box.append(d);
      btn(d.lastChild, 'Edit', () => edit(c, r));
      btn(d.lastChild, 'Delete', async () => {
        if (c === 'categories' && (await all('products')).some(p => p.category === r.name)) return alert('Move its products to another category first.');
        if (confirm('Delete ' + r.name + '?')) { await D.deleteDoc(D.doc(db, c, r.id)); await list(c); }
      });
    }); };
    q.oninput = draw; draw();
  }
  async function edit(c, r) {
    const cats = c === 'products' ? await all('categories') : [];
    const fields = F[c].split(' ').map(x => x.split(':'));
    app.innerHTML = `<form><h2>${r.id ? 'Edit' : 'Add'}</h2>` + fields.map(([k, t]) => {
      let v = r[k] ?? (k === 'gst' ? 18 : '');
      if (t === 'l') v = (r[k] || []).join('\n');
      if (t === 'k') v = Object.entries(r[k] || {}).map(e => e.join(': ')).join('\n');
      const opts = k === 'category' ? cats.map(x => x.name) : t === 's' ? ['draft', 'published'] : null;
      const input = opts ? `<select name="${k}">${opts.map(o => `<option ${o === v ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`
        : t === 'c' ? `<input type="checkbox" name="${k}" ${v ? 'checked' : ''}><br>`
        : 'tlk'.includes(t || '-') ? `<textarea name="${k}" rows="4">${esc(v)}</textarea>`
        : `<input name="${k}" ${t === 'n' ? 'type="number" min="0" step="0.01"' : ''} value="${esc(v)}" ${k === 'name' ? 'required' : ''}>`;
      return `<label>${LABEL[k] || (k === 'priceWithCharger' ? 'Charger included in price' : k)}${input}</label>`;
    }).join('') + '<button>Save</button></form>';
    app.querySelector('form').onsubmit = safe(async ev => {
      ev.preventDefault(); const el = ev.target.elements, o = { updatedAt: new Date().toISOString() };
      for (const [k, t] of fields) {
        const v = el[k].value.trim(), lines = v.split('\n').map(s => s.trim()).filter(Boolean);
        o[k] = t === 'n' ? Number(v) : t === 'c' ? el[k].checked : t === 'l' ? lines : t === 'k' ? Object.fromEntries(lines.map(l => { const i = l.indexOf(':'); return i < 0 ? [l, ''] : [l.slice(0, i).trim(), l.slice(i + 1).trim()]; })) : v;
      }
      if (F[c].includes('slug')) o.slug = slugify(o.slug || o.name);
      await D.setDoc(D.doc(db, c, r.id || D.doc(D.collection(db, c)).id), o, { merge: false });
      await list(c);
    });
  }
  async function publish() {
    const ref = D.doc(db, 'settings', 'private'); let url = (await D.getDoc(ref)).data()?.hook;
    if (!url) { url = prompt('Paste the Netlify build hook URL (saved privately)'); if (!url) return; await D.setDoc(ref, { hook: url }); }
    if (!confirm('Publish now? This uses one Netlify production deploy.')) return;
    await fetch(url, { method: 'POST', mode: 'no-cors' }); alert('Publish requested. Check the Netlify Deploys page.');
  }
}
