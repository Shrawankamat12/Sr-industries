const $ = s => document.querySelector(s), app = $('#app'), V = 'https://www.gstatic.com/firebasejs/10.12.2/';
const esc = v => String(v ?? '').replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const F = {
<<<<<<< HEAD
  products: 'name slug sku category brand voltage capacity chemistry price:n gst:n priceWithCharger:c chargers description:t features:l applications:l specs:k imageAlt warranty seoTitle seoDescription:t status:s',
  categories: 'name slug description:t status:s',
  chargers: 'name model sku voltage current chemistry price:n gst:n warranty description:t status:s'
};
const LABEL = { name: 'Name', slug: 'URL slug (blank = auto)', sku: 'SKU', category: 'Category', brand: 'Brand', voltage: 'Voltage', capacity: 'Capacity', chemistry: 'Chemistry', price: 'Price ₹, excl. GST (0 = on enquiry)', gst: 'GST %', priceWithCharger: 'Charger included in price', chargers: 'Optional chargers', description: 'Description', features: 'Features (one per line)', applications: 'Applications (one per line)', specs: 'Specifications (Name: Value, one per line)', imageAlt: 'Image description (for Google)', warranty: 'Warranty', seoTitle: 'SEO title', seoDescription: 'SEO description', status: 'Status', model: 'Model', current: 'Current' };
=======
  products: 'name slug sku category brand voltage capacity chemistry price:n gst:n priceWithCharger:c chargers description:t features:l applications:l specs:k imageAlt warranty seoTitle seoDescription:t availability:a featured:c order:n status:s',
  categories: 'name slug description:t imageAlt order:n hideFromHome:c status:s',
  chargers: 'name model sku voltage current chemistry price:n gst:n warranty description:t status:s'
};
const LABEL = { availability: 'Availability', featured: 'Show in home page popular products', order: 'Sort order (1 shows first)', hideFromHome: 'Hide from home page', name: 'Name', slug: 'URL slug (blank = auto)', sku: 'SKU', category: 'Category', brand: 'Brand', voltage: 'Voltage', capacity: 'Capacity', chemistry: 'Chemistry', price: 'Price ₹, excl. GST (0 = on enquiry)', gst: 'GST %', priceWithCharger: 'Charger included in price', chargers: 'Optional chargers', description: 'Description', features: 'Features (one per line)', applications: 'Applications (one per line)', specs: 'Specifications (Name: Value, one per line)', imageAlt: 'Image description (for Google)', warranty: 'Warranty', seoTitle: 'SEO title', seoDescription: 'SEO description', status: 'Status', model: 'Model', current: 'Current' };
>>>>>>> ae4ca7b (upadtedd)
const TITLE = { products: 'Products', categories: 'Categories', chargers: 'Chargers' };
const MIN = 5, MAX = 8, UP = /^assets\/uploads\/([\w-]+)\.(webp|jpg)$/;
const imagesOf = p => [...new Set([p.image, ...(p.gallery || [])].filter(Boolean))];
const meter = n => `<span class="cells" aria-hidden="true">${[...Array(MIN)].map((_, i) => `<i class="${i < n ? 'f' : ''}"></i>`).join('')}</span>${n}/${MIN} images`;
const toast = m => { $('#toast').textContent = m; clearTimeout(toast.t); toast.t = setTimeout(() => $('#toast').textContent = '', 5000); };
if (!FB.apiKey) app.textContent = 'Setup needed: fill admin/config.js (see SETUP.md).';
else start();
async function start() {
  const { initializeApp } = await import(V + 'firebase-app.js');
  const A = await import(V + 'firebase-auth.js'), D = await import(V + 'firebase-firestore.js');
  const f = initializeApp(FB), auth = A.getAuth(f), db = D.getFirestore(f);
  const all = async c => (await D.getDocs(D.collection(db, c))).docs.map(d => ({ ...d.data(), id: d.id }));
  const safe = fn => async (...a) => { try { await fn(...a); } catch (e) { toast(e.message); } };
  const btn = (parent, text, fn, cls = '') => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.className = cls; b.onclick = safe(fn); parent.append(b); return b; };
  let main;
  // Uploaded images exist on the live site only after publishing, so preview them from the database.
  const show = async (img, src) => {
    if (!src) return void (img.src = '/assets/images/logo.svg');
    const m = src.match(UP);
    if (m) { const d = (await D.getDoc(D.doc(db, 'images', m[1]))).data(); if (d) return void (img.src = d.data); }
    img.src = /^(https?:|data:|\/)/.test(src) ? src : '/' + src;
  };
  const page = (title, key) => {
    document.querySelectorAll('aside button').forEach(b => b.classList.toggle('on', b.dataset.k === key));
    main.innerHTML = `<div class="top"><h1>${esc(title)}</h1><div></div></div>`;
    return main.querySelector('.top div');
  };
  A.onAuthStateChanged(auth, safe(async user => {
    app.removeAttribute('style');
    if (!user) return login();
    if (!(await D.getDoc(D.doc(db, 'settings', 'private')).then(() => true, () => false))) { app.textContent = 'This account is not an admin. '; return void btn(app, 'Log out', () => A.signOut(auth)); }
    app.innerHTML = '<div class="shell"><aside><b>SR <i>Industries</i></b></aside><main></main></div>';
    main = app.querySelector('main');
    const side = app.querySelector('aside');
    const nav = (k, text, fn) => btn(side, text, fn).dataset.k = k;
    nav('dash', 'Dashboard', dash);
    Object.keys(F).forEach(c => nav(c, TITLE[c], () => list(c)));
    nav('pub', 'Publish website', publish); nav('out', 'Log out', () => A.signOut(auth));
<<<<<<< HEAD
=======
    if ((await all('products')).length) await D.setDoc(D.doc(db, 'settings', 'public'), { imported: true });
>>>>>>> ae4ca7b (upadtedd)
    await dash();
  }));
  function login() {
    app.innerHTML = '<form class="card login"><h1>SR Industries admin</h1><label>Email<input type="email" required></label><label>Password<input type="password" required></label><button>Log in</button> </form>';
    const form = app.querySelector('form'), [e, p] = form.querySelectorAll('input');
    form.onsubmit = safe(async ev => { ev.preventDefault(); await A.signInWithEmailAndPassword(auth, e.value, p.value); });
    btn(form, 'Reset password', async () => { await A.sendPasswordResetEmail(auth, e.value); toast('If the account exists, a reset email was sent.'); }, 'sec');
  }
  function row(box, c, r) {
    const d = document.createElement('div'), imgs = imagesOf(r); d.className = 'row';
<<<<<<< HEAD
    d.innerHTML = `${c === 'products' ? '<img class="pic" alt="">' : '<span></span>'}<div><b>${esc(r.name)}</b><br><small>${esc(r.category || r.model || '')}</small></div>${c === 'products' ? `<small>${meter(imgs.length)}</small>` : ''}<span class="tag ${esc(r.status)}">${esc(r.status)}</span>`;
    box.append(d);
    if (c === 'products') safe(show)(d.querySelector('img'), imgs[0]);
=======
    d.innerHTML = `${c !== 'chargers' ? '<img class="pic" alt="">' : '<span></span>'}<div><b>${esc(r.name)}</b><br><small>${esc(r.category || r.model || '')}</small></div>${c === 'products' ? `<small>${meter(imgs.length)}</small>` : ''}<span class="tag ${esc(r.status)}">${esc(r.status)}</span>`;
    box.append(d);
    if (c !== 'chargers') safe(show)(d.querySelector('img'), imgs[0]);
>>>>>>> ae4ca7b (upadtedd)
    btn(d, 'Edit', () => edit(c, r), 'sec');
    return d;
  }
  async function dash() {
    const [p, c, h] = await Promise.all(Object.keys(F).map(all));
    const act = page('Dashboard', 'dash');
<<<<<<< HEAD
    btn(act, 'Add product', () => edit('products', {}));
=======
    btn(act, 'View website', () => window.open('/', '_blank'), 'sec'); btn(act, 'Add category', () => edit('categories', {}), 'sec'); btn(act, 'Add product', () => edit('products', {}));
>>>>>>> ae4ca7b (upadtedd)
    const live = p.filter(x => x.status === 'published').length, low = p.filter(x => imagesOf(x).length < MIN);
    main.insertAdjacentHTML('beforeend', `<div class="stats">${[['Products', p.length], ['Published', live], ['Drafts', p.length - live], ['Need more images', low.length], ['Categories', c.length], ['Chargers', h.length]].map(([t, n]) => `<div class="card"><small>${t}</small><strong>${n}</strong></div>`).join('')}</div>`);
    if (!p.length) return void btn(main, 'Import current website products', importAll);
    const panel = (title, rows) => { const d = document.createElement('div'); d.className = 'card'; d.innerHTML = `<h3>${title}</h3>`; main.append(d); rows.forEach(r => row(d, 'products', r)); };
<<<<<<< HEAD
=======
    const out = p.filter(x => x.availability === 'Out of stock');
    if (out.length) panel('Out of stock', out);
>>>>>>> ae4ca7b (upadtedd)
    panel('Recently updated', [...p].sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || '')).slice(0, 5));
    if (low.length) panel(`Add images (first ${Math.min(5, low.length)} of ${low.length})`, low.slice(0, 5));
  }
  async function importAll() {
    await new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/js/products-seed.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
    for (const n of PRODUCT_CATEGORIES) await D.setDoc(D.doc(db, 'categories', slugify(n)), { name: n, slug: slugify(n), status: 'published' });
    for (const [order, p] of PRODUCTS.entries()) await D.setDoc(D.doc(db, 'products', p.id), { ...p, order, slug: slugify(p.name), brand: 'SR INDUSTRIES', gst: 18, status: 'published', updatedAt: new Date().toISOString() });
<<<<<<< HEAD
    toast('Products imported.'); await dash();
  }
  // Delete uploaded images that no product uses any more.
  async function cleanup(paths) {
    const used = new Set((await all('products')).flatMap(imagesOf));
=======
    await D.setDoc(D.doc(db, 'settings', 'public'), { imported: true }); toast('Products imported.'); await dash();
  }
  // Delete uploaded images that no product uses any more.
  async function cleanup(paths) {
    const used = new Set([...await all('products'), ...await all('categories')].flatMap(imagesOf));
>>>>>>> ae4ca7b (upadtedd)
    for (const p of paths) { const m = p.match(UP); if (m && !used.has(p)) await D.deleteDoc(D.doc(db, 'images', m[1])); }
  }
  async function list(c) {
    const rows = await all(c);
    btn(page(TITLE[c], c), 'Add new', () => edit(c, {}));
    main.insertAdjacentHTML('beforeend', '<div class="filters"><input placeholder="Search by name or category" aria-label="Search"><select aria-label="Status"><option value="">All statuses</option><option>published</option><option>draft</option></select></div><div class="card"></div>');
    const box = main.querySelector('.card'), q = main.querySelector('input'), st = main.querySelector('select');
    const draw = () => {
      box.innerHTML = '';
      rows.filter(r => `${r.name} ${r.category}`.toLowerCase().includes(q.value.toLowerCase()) && (!st.value || r.status === st.value)).forEach(r => {
        btn(row(box, c, r), 'Delete', async () => {
          if (c === 'categories' && (await all('products')).some(p => p.category === r.name)) return toast('Move its products to another category first.');
          if (!confirm('Delete ' + r.name + '?')) return;
          await D.deleteDoc(D.doc(db, c, r.id));
<<<<<<< HEAD
          if (c === 'products') await cleanup(imagesOf(r));
=======
          localStorage.removeItem('sr-live');
          await cleanup(imagesOf(r));
>>>>>>> ae4ca7b (upadtedd)
          await list(c);
        }, 'del');
      });
      if (!box.children.length) box.textContent = 'Nothing found. Use "Add new" or change the search.';
    };
    q.oninput = st.onchange = draw; draw();
  }
  async function compress(file) {
    const bmp = await createImageBitmap(file), cv = document.createElement('canvas');
    let size = 1200, q = .85, data;
    do {
      const k = Math.min(1, size / Math.max(bmp.width, bmp.height));
      cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
      const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(bmp, 0, 0, cv.width, cv.height);
      data = cv.toDataURL('image/webp', q);
      if (!data.startsWith('data:image/webp')) data = cv.toDataURL('image/jpeg', q);
      size *= .85; q -= .05;
    } while (data.length > 300000 && size > 300);
    return { data, width: cv.width, height: cv.height };
  }
<<<<<<< HEAD
  function gallery(box, imgs) {
    box.innerHTML = '<h3>Product images</h3><p class="mut"></p><div class="slots"></div><input type="file" accept="image/*" multiple hidden><label>Or add an image path / URL<input placeholder="https://… then press Enter"></label>';
    const slots = box.querySelector('.slots'), [file, url] = box.querySelectorAll('input');
    const add = safe(async files => {
      for (const x of [...files].filter(x => x.type.startsWith('image/'))) {
        if (imgs.length >= MAX) return toast(`Maximum ${MAX} images.`);
=======
  function gallery(box, imgs, max) {
    box.innerHTML = '<h3>' + (max > 1 ? 'Product images' : 'Category image') + '</h3><p class="mut"></p><div class="slots"></div><input type="file" accept="image/*" multiple hidden><label>Or add an image path / URL<input placeholder="https://… then press Enter"></label>';
    const slots = box.querySelector('.slots'), [file, url] = box.querySelectorAll('input');
    const add = safe(async files => {
      for (const x of [...files].filter(x => x.type.startsWith('image/'))) {
        if (imgs.length >= max) return toast(`Maximum ${max} images.`);
>>>>>>> ae4ca7b (upadtedd)
        imgs.push(await compress(x)); draw();
      }
    });
    function draw() {
<<<<<<< HEAD
      box.querySelector('p').innerHTML = `${meter(imgs.length)}. First image is the cover. Click a box or drop files (up to ${MAX}).`;
      slots.innerHTML = '';
      for (let i = 0; i < Math.min(MAX, Math.max(MIN, imgs.length + 1)); i++) {
=======
      box.querySelector('p').innerHTML = max > 1 ? `${meter(imgs.length)}. First image is the cover. Click a box or drop files (up to ${max}).` : 'Click the box or drop an image. Remove it to replace.';
      slots.innerHTML = '';
      for (let i = 0; i < Math.min(max, Math.max(Math.min(MIN, max), imgs.length + 1)); i++) {
>>>>>>> ae4ca7b (upadtedd)
        const s = document.createElement('div'), x = imgs[i]; s.className = 'slot' + (x ? ' has' : ''); slots.append(s);
        if (!x) { s.tabIndex = 0; s.textContent = `+ Image ${i + 1}`; s.onclick = () => file.click(); s.onkeydown = e => e.key === 'Enter' && file.click(); continue; }
        s.innerHTML = `<img alt="Image ${i + 1}"><small>${i ? 'Image ' + (i + 1) : 'Cover'}</small><div></div>`;
        safe(show)(s.querySelector('img'), x.data || x.path);
        const bar = s.querySelector('div');
        if (i) btn(bar, 'Make cover', () => { imgs.unshift(...imgs.splice(i, 1)); draw(); }, 'sec');
        btn(bar, 'Remove', () => { imgs.splice(i, 1); draw(); }, 'del');
      }
    }
    file.onchange = () => { add(file.files).then(() => file.value = ''); };
    box.ondragover = e => { e.preventDefault(); box.classList.add('drop'); };
    box.ondragleave = () => box.classList.remove('drop');
    box.ondrop = e => { e.preventDefault(); box.classList.remove('drop'); add(e.dataTransfer.files); };
<<<<<<< HEAD
    url.onkeydown = e => { if (e.key !== 'Enter') return; e.preventDefault(); if (url.value.trim() && imgs.length < MAX) { imgs.push({ path: url.value.trim() }); url.value = ''; draw(); } };
    draw();
  }
  async function edit(c, r) {
    const prod = c === 'products';
=======
    url.onkeydown = e => { if (e.key !== 'Enter') return; e.preventDefault(); if (url.value.trim() && imgs.length < max) { imgs.push({ path: url.value.trim() }); url.value = ''; draw(); } };
    draw();
  }
  async function edit(c, r) {
    const prod = c === 'products', pics = c !== 'chargers';
>>>>>>> ae4ca7b (upadtedd)
    const [cats, chargers] = prod ? await Promise.all([all('categories'), all('chargers')]) : [[], []];
    const fields = F[c].split(' ').map(x => x.split(':')), imgs = imagesOf(r).map(path => ({ path }));
    const picked = String(r.chargers || '').split(',').map(s => s.trim());
    page(`${r.id ? 'Edit' : 'Add'} ${c === 'categories' ? 'category' : c.slice(0, -1)}`, c);
<<<<<<< HEAD
    main.insertAdjacentHTML('beforeend', '<form>' + (prod ? '<div class="card" id="media"></div>' : '') + '<div class="card grid">' + fields.map(([k, t]) => {
=======
    main.insertAdjacentHTML('beforeend', '<form>' + (pics ? '<div class="card" id="media"></div>' : '') + '<div class="card grid">' + fields.map(([k, t]) => {
>>>>>>> ae4ca7b (upadtedd)
      let v = r[k] ?? (k === 'gst' ? 18 : '');
      if (t === 'l') v = (r[k] || []).join('\n');
      if (t === 'k') v = Object.entries(r[k] || {}).map(e => e.join(': ')).join('\n');
      if (k === 'chargers') return `<div class="wide"><b>${LABEL[k]}</b>${chargers.map(x => `<label><input type="checkbox" data-charger value="${esc(x.id)}" ${picked.includes(x.id) ? 'checked' : ''}>${esc(x.name)}</label>`).join('') || '<div class="mut">Add chargers first.</div>'}</div>`;
      if (t === 'c') return `<label><input type="checkbox" name="${k}" ${v ? 'checked' : ''}>${LABEL[k]}</label>`;
<<<<<<< HEAD
      const opts = k === 'category' ? [...new Set([v, ...cats.map(x => x.name)])].filter(Boolean) : t === 's' ? ['draft', 'published'] : null;
=======
      const opts = k === 'category' ? [...new Set([v, ...cats.map(x => x.name)])].filter(Boolean) : t === 's' ? ['draft', 'published'] : t === 'a' ? ['In stock', 'Made to order', 'Out of stock'] : null;
>>>>>>> ae4ca7b (upadtedd)
      const wide = t && 'tlk'.includes(t);
      const input = opts ? `<select name="${k}">${opts.map(o => `<option ${o === v ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`
        : wide ? `<textarea name="${k}" rows="4">${esc(v)}</textarea>`
        : `<input name="${k}" ${t === 'n' ? 'type="number" min="0" step="0.01"' : ''} value="${esc(v)}" ${k === 'name' ? 'required' : ''}>`;
      return `<label class="${wide ? 'wide' : ''}">${LABEL[k] || k}${input}</label>`;
    }).join('') + '</div><div class="save"><button>Save</button></div></form>');
    const form = main.querySelector('form'), save = form.querySelector('.save button');
    btn(form.querySelector('.save'), 'Cancel', () => list(c), 'sec');
<<<<<<< HEAD
    if (prod) gallery(form.querySelector('#media'), imgs);
=======
    if (pics) gallery(form.querySelector('#media'), imgs, prod ? MAX : 1);
>>>>>>> ae4ca7b (upadtedd)
    form.onsubmit = safe(async ev => {
      ev.preventDefault(); const el = form.elements, { id, ...old } = r, o = { ...old, updatedAt: new Date().toISOString() };
      for (const [k, t] of fields) {
        if (k === 'chargers') { o[k] = [...form.querySelectorAll('[data-charger]:checked')].map(x => x.value).join(','); continue; }
        const v = el[k].value.trim(), lines = v.split('\n').map(s => s.trim()).filter(Boolean);
        o[k] = t === 'n' ? Number(v) : t === 'c' ? el[k].checked : t === 'l' ? lines : t === 'k' ? Object.fromEntries(lines.map(l => { const i = l.indexOf(':'); return i < 0 ? [l, ''] : [l.slice(0, i).trim(), l.slice(i + 1).trim()]; })) : v;
      }
      if (F[c].includes('slug')) o.slug = slugify(o.slug || o.name);
      if (prod && (await all(c)).some(x => x.id !== id && x.slug === o.slug)) return toast('Another product has this URL slug. Change the name or slug.');
      if (prod && o.status === 'published' && imgs.length < MIN && !confirm(`Only ${imgs.length} of ${MIN} images. Publish anyway?`)) return;
<<<<<<< HEAD
      save.disabled = true;
      try {
        if (prod) {
=======
      if (prod && o.status === 'published' && (!o.category || !imgs.length)) return toast('To publish, add a category and at least one image.');
      save.disabled = true;
      try {
        if (pics) {
>>>>>>> ae4ca7b (upadtedd)
          for (const x of imgs) if (x.data) {
            const ref = D.doc(D.collection(db, 'images'));
            await D.setDoc(ref, { data: x.data, status: 'published' });
            Object.assign(x, { path: `assets/uploads/${ref.id}.${x.data.startsWith('data:image/webp') ? 'webp' : 'jpg'}`, data: null });
          }
          o.gallery = imgs.map(x => x.path); o.image = o.gallery[0] || '';
          if (o.image !== r.image) { delete o.thumb; delete o.imageWidth; delete o.imageHeight; }
        }
        await D.setDoc(D.doc(db, c, id || D.doc(D.collection(db, c)).id), o);
<<<<<<< HEAD
        if (prod) await cleanup(imagesOf(r));
=======
        if (c === 'categories' && r.name && r.name !== o.name)
          for (const p of (await all('products')).filter(p => p.category === r.name)) await D.updateDoc(D.doc(db, 'products', p.id), { category: o.name });
        localStorage.removeItem('sr-live');
        if (pics) await cleanup(imagesOf(r));
>>>>>>> ae4ca7b (upadtedd)
        toast('Saved. Press "Publish website" to make it live.'); await list(c);
      } finally { save.disabled = false; }
    });
  }
  async function publish() {
    const ref = D.doc(db, 'settings', 'private'); let url = (await D.getDoc(ref)).data()?.hook;
    if (!url) { url = prompt('Paste the Netlify build hook URL (saved privately)'); if (!url) return; await D.setDoc(ref, { hook: url }); }
    if (!confirm('Publish now? This uses one Netlify production deploy.')) return;
    await fetch(url, { method: 'POST', mode: 'no-cors' }); toast('Publish requested. Check the Netlify Deploys page.');
  }
}
