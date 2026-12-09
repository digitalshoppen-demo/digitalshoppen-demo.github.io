// Bygger Digitalshoppen: en sida per exempel och version, plus översiktssida.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import crypto from 'node:crypto';

const SRC = new URL('./src/', import.meta.url).pathname;
const OUT = process.argv[2] || new URL('./site/', import.meta.url).pathname;
const content = fs.readFileSync(SRC + 'content.js', 'utf8');
const runtime = fs.readFileSync(SRC + 'runtime.js', 'utf8');
const hash = t => crypto.createHash('sha1').update(t).digest('hex').slice(0, 8);
const CSS_V = hash(fs.readFileSync(SRC + 'style.css', 'utf8'));
const JS_V = hash(content + runtime);

// Kör exempelkoden i en sandlåda för att rendera HTML i förväg
const ctx = vm.createContext({});
vm.runInContext(content + '\n;globalThis.__X={EXAMPLES,crumbsHTML};', ctx);
const { EXAMPLES, crumbsHTML } = ctx.__X;

// Ordning, filnamn och visningsnamn
const ORDER = [
  ['kontrast',     'kontraster',     'Kontraster'],
  ['reflow',       'reflow',         'Responsivitet och reflow'],
  ['fokusordning', 'fokusordning',   'Fokusordning'],
  ['dragning',     'dragrorelser',   'Dragrörelser'],
  ['rubriker',     'rubriker',       'Rubriker'],
  ['sprak',        'sprakdelar',     'Språkdelar'],
  ['nrv',          'namn-roll-varde','Namn, roll, värde'],
];
const file = (slug, v) => `${slug}-${v}.html`;
// Exempel som visas i en ram med valbar zoom (1280 × 1024 vid 100–400 %)
const FRAMED = new Set(['reflow']);
const inner = (slug, v) => `${slug}-${v}-320.html`;
const vText = v => (v === 'problem' ? 'Problem' : 'Lösning');

const APP_HEAD = `<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#051B56">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Digitalshoppen">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="icon" href="icons/favicon.svg" type="image/svg+xml">`;
const THEME_HEAD = `<script>try{var t=localStorage.getItem('ds-farglage');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}</script>`;

const footer = () => `<div><h2>Digitalshoppen</h2><p>En påhittad e-handel för demonstration av tillgänglighet.</p>${LOGO('footer-logo')}</div>
    <div><h2>Kontakta oss</h2><ul class="footer-links" role="list"><li><a href="#">Kundservice</a></li><li><a href="#">Leverans och retur</a></li><li><a href="#">Köpvillkor</a></li><li><a href="#">Tillgänglighetsredogörelse</a></li></ul></div>`;

const LOGO = (cls) => `<svg class="logo-mark ${cls}" aria-hidden="true" focusable="false" viewBox="0 0 32 32"><path class="lg-a" d="M16 2a14 14 0 0 0 0 28Z"/><path class="lg-b" d="M16 2a14 14 0 0 1 14 14H16Z"/><path class="lg-c" d="M30 16a14 14 0 0 1-14 14V16Z"/></svg>`;
const ICON_SEARCH = `<svg class="search-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>`;
const ICON_CART = `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 8h14l-1.2 12H6.2L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>`;

function examplePage(i, v, framed = false) {
  const [id, slug, name] = ORDER[i];
  const ex = EXAMPLES.find(e => e.id === id);
  let nextHref, nextTop, nextName;
  if (v === 'problem') { nextHref = file(slug, 'losning'); nextTop = 'Visa lösning'; nextName = name; }
  else if (i < ORDER.length - 1) { const [, s2, n2] = ORDER[i + 1]; nextHref = file(s2, 'problem'); nextTop = 'Nästa exempel'; nextName = n2; }
  else { const [, s2, n2] = ORDER[0]; nextHref = file(s2, 'problem'); nextTop = 'Börja om'; nextName = n2; }
  return `<!doctype html>
<html lang="sv">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${name}: ${vText(v).toLowerCase()} | Digitalshoppen</title>
${THEME_HEAD}
${APP_HEAD}
<link rel="stylesheet" href="style.css?v=${CSS_V}">
</head>
<body data-ex="${id}" data-v="${v}">
<div class="demo-bar">
  <div class="wrap demo-inner"><p class="demo-title"><span>${name}:</span> <span class="badge ${v}">${vText(v)}</span></p></div>
</div>
<div class="skip-wrap"><a class="skip" href="#main">Hoppa till huvudinnehåll</a></div>

<header class="site-header">
  <div class="wrap head">
    <a class="logo" href="index.html"${framed ? ' target="_top"' : ''}>${LOGO('')}Digitalshoppen</a>
    <form class="search" role="search" aria-label="Sök på webbplatsen" id="searchForm">
      <label class="sr" for="search">Sök produkter</label>
      <div class="search-field">${ICON_SEARCH}<input id="search" type="search" autocomplete="off"></div>
      <button type="submit" class="search-btn">Sök</button>
    </form>
    <button type="button" class="cart" id="cart" aria-label="Varukorg, 0 produkter">${ICON_CART}<span class="cart-count" id="cartCount">0</span></button>
  </div>
  <nav class="wrap nav" aria-label="Huvudmeny">
    <ul role="list"><li><a href="#">Nyheter</a></li><li><a href="#">Produkter</a></li><li><a href="#">Erbjudanden</a></li><li><a href="#">Kundservice</a></li></ul>
  </nav>
</header>

<nav class="wrap crumbs" id="crumbs" aria-label="Länkstig">${crumbsHTML(ex.crumbs)}</nav>

<main id="main" class="wrap" tabindex="-1">
${ex.main(v)}
</main>

<div id="overlays">${ex.overlay ? ex.overlay(v) : ''}</div>

<footer class="site-footer">
  <div class="wrap footer-inner">${footer()}</div>
</footer>

<div class="switch-band">
  <div class="wrap switch-row"><button type="button" class="switch" id="switchBtn" data-href="${nextHref}" aria-label="${nextTop}: ${nextName}"><span class="switch-text"><span class="switch-top">${nextTop}</span> <span class="switch-name">${nextName}</span></span><span class="switch-arrow" aria-hidden="true">→</span></button></div>
</div>

<script src="app.js?v=${JS_V}"></script>
</body>
</html>
`;
}

function framePage(i, v) {
  const [, slug, name] = ORDER[i];
  return `<!doctype html>
<html lang="sv">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${name}: ${vText(v).toLowerCase()} | Digitalshoppen</title>
${THEME_HEAD}
${APP_HEAD}
<link rel="stylesheet" href="style.css?v=${CSS_V}">
</head>
<body class="frame-body">
<main class="frame-wrap" id="wrap">
  <div class="frame-scale" id="scale"><iframe id="frame" src="${inner(slug, v)}" title="Digitalshoppen, ${name}: ${vText(v).toLowerCase()}"></iframe></div>
</main>
<div class="zoom-bar">
  <fieldset>
    <legend>Zoom i webbläsaren</legend>
    ${[100,150,200,300,400].map(z=>`<label><input type="radio" name="zoom" value="${z}"${z===200?' checked':''}><span>${z} %</span></label>`).join('')}
  </fieldset>
  <p class="zoom-size" id="zoomSize" aria-live="polite"></p>
</div>
<script>
(function(){
  /* Ett webbläsarfönster på 1280 × 1024. Zoom krymper sidans yta, ramen förstoras för att fylla skärmen. */
  var W=1280,H=1024,wrap=document.getElementById('wrap'),box=document.getElementById('scale'),fr=document.getElementById('frame'),out=document.getElementById('zoomSize');
  var zoom=200;
  function fit(){
    var w=Math.round(W*100/zoom),h=Math.round(H*100/zoom);
    fr.style.width=w+'px';fr.style.height=h+'px';box.style.width=w+'px';box.style.height=h+'px';
    var k=Math.min((wrap.clientWidth-24)/w,(wrap.clientHeight-24)/h);
    box.style.transform='scale('+k+')';
    out.textContent='Zoom '+zoom+' procent. Sidan är '+w+' × '+h+' pixlar.';
  }
  document.querySelectorAll('input[name=zoom]').forEach(function(r){r.addEventListener('change',function(){zoom=+r.value;fit()})});
  addEventListener('resize',fit);fit();
})();
</script>
</body>
</html>
`;
}

function indexPage() {
  const items = ORDER.map(([, slug, name]) =>
    `<li><a href="${file(slug, 'problem')}">${name}: problem</a><a href="${file(slug, 'losning')}">${name}: lösning</a></li>`).join('\n      ');
  return `<!doctype html>
<html lang="sv">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Översikt | Digitalshoppen</title>
${THEME_HEAD}
${APP_HEAD}
<link rel="stylesheet" href="style.css?v=${CSS_V}">
</head>
<body data-ex="index">
<a class="skip" href="#main">Hoppa till huvudinnehåll</a>
<main id="main" class="wrap index-main" tabindex="-1">
  <div class="index-head">${LOGO('')}<h1>Digitalshoppen</h1></div>
  <p>Demonstration av tillgänglighet enligt WCAG 2.2. Varje exempel finns i en version med problemet och en med lösningen.</p>
  <fieldset class="theme">
    <legend>Färgläge</legend>
    <div class="theme-opts">
      <label><input type="radio" name="farglage" value="auto"> Automatiskt</label>
      <label><input type="radio" name="farglage" value="light"> Ljust</label>
      <label><input type="radio" name="farglage" value="dark"> Mörkt</label>
    </div>
  </fieldset>
  <h2>Exempel</h2>
  <ol class="ex-list" role="list">
      ${items}
  </ol>
</main>
<script>
(function(){
  var KEY='ds-farglage',saved='auto';
  try{saved=localStorage.getItem(KEY)||'auto'}catch(e){}
  var radios=document.querySelectorAll('input[name="farglage"]');
  radios.forEach(function(r){
    r.checked=(r.value===saved);
    r.addEventListener('change',function(){
      var val=r.value;
      if(val==='auto'){delete document.documentElement.dataset.theme}else{document.documentElement.dataset.theme=val}
      try{if(val==='auto'){localStorage.removeItem(KEY)}else{localStorage.setItem(KEY,val)}}catch(e){}
    });
  });
})();
</script>
</body>
</html>
`;
}

// Skriv ut
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
fs.copyFileSync(SRC + 'style.css', path.join(OUT, 'style.css'));
fs.copyFileSync(SRC + 'manifest.webmanifest', path.join(OUT, 'manifest.webmanifest'));
fs.cpSync(SRC + 'icons', path.join(OUT, 'icons'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'app.js'), content + '\n' + runtime);
let n = 0;
// Ta bort sidor från tidigare byggen
for (const f of fs.readdirSync(OUT)) if (f.endsWith('.html')) fs.unlinkSync(path.join(OUT, f));
ORDER.forEach((_, i) => ['problem', 'losning'].forEach(v => {
  const [id, slug] = ORDER[i];
  if (FRAMED.has(id)) {
    fs.writeFileSync(path.join(OUT, inner(slug, v)), examplePage(i, v, true));
    fs.writeFileSync(path.join(OUT, file(slug, v)), framePage(i, v));
  } else {
    fs.writeFileSync(path.join(OUT, file(slug, v)), examplePage(i, v));
  }
  n++;
}));
fs.writeFileSync(path.join(OUT, 'index.html'), indexPage());
console.log(`${n} exempelsidor + index.html i ${OUT}`);
