import fs from "node:fs";
import vm from "node:vm";
const SITE = "https://srindustriesbattery.com/",
  read = (f) => fs.readFileSync(f, "utf8");
const ctx = { window: {} };
vm.runInNewContext(read("admin/config.js") + read("js/products.js"), ctx);
const { FB, PRODUCTS, PRODUCT_CATEGORIES } = ctx.window;
const val = (v) =>
  "mapValue" in v
    ? obj(v.mapValue.fields)
    : "arrayValue" in v
      ? (v.arrayValue.values || []).map(val)
      : "integerValue" in v
        ? Number(v.integerValue)
        : Object.values(v)[0];
const obj = (f) =>
  Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, val(v)]));
async function published(col) {
  if (!FB.projectId) return [];
  const r = await fetch(
    `https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents:runQuery?key=${FB.apiKey}`,
    {
      method: "POST",
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: col }],
          where: {
            fieldFilter: {
              field: { fieldPath: "status" },
              op: "EQUAL",
              value: { stringValue: "published" },
            },
          },
        },
      }),
    },
  );
  if (!r.ok)
    throw new Error(
      "Database read failed, keeping the old website: " + r.status,
    );
  return (await r.json())
    .filter((x) => x.document)
    .map((x) => ({
      ...obj(x.document.fields),
      id: x.document.name.split("/").pop(),
    }));
}
const [db, cats, chargers] = [
  await published("products"),
  await published("categories"),
  await published("chargers"),
];
const live = (await fetch(`https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/settings/public?key=${FB.apiKey}`)).ok;
cats.sort((a, b) => (a.order || 999) - (b.order || 999));
const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const items = (
  live || db.length ? db.filter((p) => !p.category || cats.some((c) => c.name === p.category)).sort((a, b) => (a.order || 999) - (b.order || 999)) : PRODUCTS
).map((p) => ({
  features: [],
  applications: [],
  specs: {},
  voltage: "",
  capacity: "",
  chemistry: "",
  description: "",
  category: "",
  warranty: "",
  ...p,
  slug: p.slug || slugify(p.name),
  image: p.image || "assets/images/logo-full.png",
}));
if (new Set(items.map((p) => p.slug)).size !== items.length)
  throw new Error("Two products have the same slug");
fs.rmSync("dist", { recursive: true, force: true });
fs.mkdirSync("dist");
for (const f of fs.readdirSync("."))
  if (
    /\.(html|xml|txt)$/.test(f) ||
    ["assets", "css", "js", "admin"].includes(f)
  )
    fs.cpSync(f, "dist/" + f, { recursive: true });
fs.copyFileSync("js/products.js", "dist/js/products-seed.js");
// Turn images uploaded in the admin into real files.
fs.mkdirSync("dist/assets/uploads", { recursive: true });
<<<<<<< HEAD
for (const path of new Set(items.flatMap((p) => [p.image, ...(p.gallery || [])]))) {
=======
for (const path of new Set([...items, ...cats].flatMap((p) => [p.image, ...(p.gallery || [])]))) {
>>>>>>> ae4ca7b (upadtedd)
  const m = String(path).match(/^assets\/uploads\/([\w-]+)\.(webp|jpg)$/);
  if (!m) continue;
  const r = await fetch(
    `https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/images/${m[1]}?key=${FB.apiKey}`,
  );
  if (!r.ok)
    throw new Error("Image read failed, keeping the old website: " + path);
  const data = obj((await r.json()).fields).data;
  fs.writeFileSync("dist/" + path, Buffer.from(data.split(",")[1], "base64"));
}
<<<<<<< HEAD
const categories = cats.length ? cats.map((c) => c.name) : PRODUCT_CATEGORIES;
=======
const categories = live || cats.length ? cats.map((c) => c.name) : PRODUCT_CATEGORIES;
>>>>>>> ae4ca7b (upadtedd)
fs.appendFileSync(
  "dist/js/products.js",
  `\nwindow.PRODUCTS=${JSON.stringify(items)};\nwindow.PRODUCT_CATEGORIES=${JSON.stringify(categories)};\nwindow.priceNote=p=>p&&p.price?(p.priceWithCharger?"with Charger ":"")+"+ GST "+(p.gst??18)+"%":"";\n`,
);
for (const f of fs.readdirSync("dist"))
  if (f.endsWith(".html")) {
    const file = "dist/" + f;
    fs.writeFileSync(file, read(file).replace('<script src="js/products.js"></script>', '$&<script src="admin/config.js"></script><script src="js/live.js"></script>'));
  }
const esc = (v) =>
  String(v ?? "").replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const sub = (s, a, b) => {
  if (!(typeof a === "string" ? s.includes(a) : a.test(s)))
    throw new Error("Template changed: " + a);
  return s.replace(a, () => b);
};
const tpl = read("dist/product-details.html");
for (const p of items) {
  const url = `${SITE}products/${p.slug}/`,
    title = p.seoTitle || `${p.name} | SR INDUSTRIES`,
    desc = p.seoDescription || p.description.slice(0, 160);
  const img = new URL(p.image, SITE).href,
    gst = p.gst ?? 18,
    total = Math.round(p.price * (100 + gst)) / 100;
  const price = p.price
    ? `₹${p.price.toLocaleString("en-IN")} + ${gst}% GST = ₹${total.toLocaleString("en-IN")}${p.priceWithCharger ? " (charger included)" : ""}`
    : "Price on enquiry";
  const body = `<h2>${esc(p.name)}</h2><img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.name)}" style="max-width:100%;height:auto"><p>${esc(p.description)}</p><p>${price}</p><p>Category: ${esc(p.category)}. Warranty: ${esc(p.warranty)}</p><table class="spec-table">${Object.entries(
    p.specs,
  )
    .map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`)
    .join("")}</table>`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: img,
    url,
    category: p.category,
    brand: { "@type": "Brand", name: p.brand || "SR INDUSTRIES" },
    ...(p.price && {
      offers: { "@type": "Offer", price: total, priceCurrency: "INR", url },
    }),
  };
  let h = sub(tpl, "<head>", '<head>\n<base href="/">');
  h = sub(h, /<title>.*?<\/title>/, `<title>${esc(title)}</title>`);
  for (const [attr, v] of [
    ['name="description"', desc],
    ['property="og:title"', title],
    ['property="og:description"', desc],
    ['property="og:url"', url],
    ['property="og:image"', img],
    ['name="twitter:title"', title],
    ['name="twitter:description"', desc],
    ['name="twitter:image"', img],
  ])
    h = sub(
      h,
      new RegExp(`<meta ${attr} content="[^"]*"`),
      `<meta ${attr} content="${esc(v)}"`,
    );
  h = sub(
    h,
    /<link rel="canonical" href="[^"]*"/,
    `<link rel="canonical" href="${url}"`,
  );
  h = sub(
    h,
    'const pUrl = SITE + "product-details.html?id=" + encodeURIComponent(p.id);',
    `const pUrl = ${JSON.stringify(url)};`,
  );
  h = sub(
    h,
    'new URLSearchParams(window.location.search).get("id")',
    JSON.stringify(p.id),
  );
  h = sub(h, "document.head.appendChild(ld);", "");
  h = sub(
    h,
    "Sample specification — request a quote for verified company datasheet.",
    esc(p.category),
  );
  h = sub(
    h,
    '<h1 id="pd-title">Product Details</h1>',
    `<h1 id="pd-title">${esc(p.name)}</h1>`,
  );
  h = sub(h, 'id="pd-body"></div>', `id="pd-body">${body}</div>`);
  h = h.replaceAll(
    'href="#product-enquiry"',
    `href="products/${p.slug}/#product-enquiry"`,
  );
  const ids = String(p.chargers || "")
    .split(",")
    .map((s) => s.trim());
  const opts = p.priceWithCharger
    ? []
    : chargers
        .filter((c) => ids.includes(c.id))
        .map((c) => ({
          name: c.name,
          total: Math.round(c.price * (100 + (c.gst ?? 18))) / 100,
        }));
  const picker = opts.length
    ? `<script>(()=>{const o=${JSON.stringify(opts).replace(/</g, "\\u003c")},base=${p.price ? total : 0},s=document.createElement('select'),m=document.getElementById('pe-msg');s.add(new Option('Without charger',''));o.forEach((c,i)=>s.add(new Option(c.name+(c.total?' (₹'+c.total+' incl. GST)':''),i)));const l=document.createElement('label');l.className='form-group full';l.append('Choose charger',s);m.closest('.form-group').before(l);s.onchange=()=>{const c=o[s.value];m.value=c?'Selected charger: '+c.name+(c.total?', charger ₹'+c.total+' incl. GST':'')+(base&&c.total?', total ₹'+(Math.round((base+c.total)*100)/100):''):''}})()</script>`
    : "";
  h = sub(
    h,
    "</body>",
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>${picker}</body>`,
  );
  fs.mkdirSync(`dist/products/${p.slug}`, { recursive: true });
  fs.writeFileSync(`dist/products/${p.slug}/index.html`, h);
}
fs.writeFileSync(
  "dist/_redirects",
  items
    .flatMap((p) =>
      ["/product-details.html", "/product-details"].map(
        (f) => `${f} id=${p.id} /products/${p.slug}/ 301!`,
      ),
    )
    .join("\n") + "\n",
);
let map = read("sitemap.xml").replace(
  /\s*<url>(?:(?!<\/url>)[\s\S])*?product-details\.html\?[\s\S]*?<\/url>/g,
  "",
);
map = map.replace(
  "</urlset>",
  items
    .map(
      (p) =>
        `<url><loc>${SITE}products/${p.slug}/</loc>${p.updatedAt ? `<lastmod>${p.updatedAt.slice(0, 10)}</lastmod>` : ""}</url>`,
    )
    .join("\n") + "\n</urlset>",
);
fs.writeFileSync("dist/sitemap.xml", map);
console.log("Built", items.length, "product pages");
