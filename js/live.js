/* Keeps customer pages in step with the admin, without waiting for a rebuild. */
(() => {
  const FB = window.FB || {}, KEY = "sr-live";
  if (!FB.projectId) return;
  const BASE = `https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents`;
  const val = v => "mapValue" in v ? obj(v.mapValue.fields) : "arrayValue" in v ? (v.arrayValue.values || []).map(val) : "integerValue" in v ? Number(v.integerValue) : Object.values(v)[0];
  const obj = f => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, val(v)]));
  const clean = v => typeof v === "string" ? v.replace(/</g, "‹").replace(/>/g, "›").replace(/"/g, "”") : Array.isArray(v) ? v.map(clean) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clean(x)])) : v;
  const esc = v => clean(String(v ?? ""));

  // Images uploaded after the last build are read from the database.
  document.addEventListener("error", async e => {
    const img = e.target, m = img.tagName === "IMG" && img.src.match(/assets\/uploads\/([\w-]+)\./);
    if (!m) return;
    const r = await fetch(`${BASE}/images/${m[1]}?key=${FB.apiKey}`);
    if (r.ok) img.src = obj((await r.json()).fields).data;
  }, true);

  const list = async col => {
    const r = await fetch(`${BASE}:runQuery?key=${FB.apiKey}`, { method: "POST", body: JSON.stringify({ structuredQuery: { from: [{ collectionId: col }], where: { fieldFilter: { field: { fieldPath: "status" }, op: "EQUAL", value: { stringValue: "published" } } } } }) });
    if (!r.ok) throw new Error(r.status);
    return (await r.json()).filter(x => x.document).map(x => clean({ ...obj(x.document.fields), id: x.document.name.split("/").pop() }));
  };
  const byOrder = (a, b) => (a.order || 999) - (b.order || 999);

  let cache;
  try { cache = JSON.parse(localStorage.getItem(KEY)); } catch {}
  if (cache) apply(cache.data);
  if (!cache || Date.now() - cache.at > 300000) refresh();

  async function refresh() {
    try {
      if (!(await fetch(`${BASE}/settings/public?key=${FB.apiKey}`)).ok) return;
      const [products, categories] = await Promise.all([list("products"), list("categories")]);
      const data = { products: products.sort(byOrder), categories: categories.sort(byOrder) };
      const changed = JSON.stringify(data) !== JSON.stringify(cache && cache.data);
      localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), data }));
      // Reload once to show new data, unless the visitor is typing.
      if (changed && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) location.reload();
    } catch {}
  }

  function apply({ products, categories }) {
    const names = categories.map(c => c.name);
    window.PRODUCTS = products.filter(p => !p.category || names.includes(p.category)).map(p => ({ features: [], applications: [], specs: {}, voltage: "", capacity: "", chemistry: "", description: "", category: "", warranty: "", ...p, image: p.image || "assets/images/logo-full.png" }));
    window.PRODUCT_CATEGORIES = names;
    const link = c => "products.html?category=" + encodeURIComponent(c.name);
    const links = categories.map(c => `<a href="${link(c)}">${esc(c.name)}</a>`);
    document.querySelectorAll(".dropdown-toggle[href='products.html']").forEach(t => { if (t.nextElementSibling) t.nextElementSibling.innerHTML = '<a href="products.html">All Products</a>' + links.join(""); });
    document.querySelectorAll("h4").forEach(h => { if (h.textContent.trim() === "Product Categories" && h.nextElementSibling) h.nextElementSibling.innerHTML = links.map(a => `<li>${a}</li>`).join(""); });
    const card = document.querySelector(".category-card");
    if (card) card.parentElement.innerHTML = categories.filter(c => !c.hideFromHome).map(c => {
      const img = c.image || (window.PRODUCTS.find(p => p.category === c.name) || {}).image || "assets/images/logo-full.png";
      return `<article class="category-card tilt-card"><div class="category-img"><img src="${img}" alt="${c.imageAlt || c.name}" loading="lazy"></div><div class="category-body"><h3>${c.name}</h3><p>${c.description || ""}</p><a href="${link(c)}" class="btn btn-outline btn-sm">Explore Products</a></div></article>`;
    }).join("");
  }
})();
