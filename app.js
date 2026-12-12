const DEMO_ORDER=[{"slug":"kontraster","name":"Kontraster"},{"slug":"reflow","name":"Responsivitet/Reflow"},{"slug":"dragrorelser","name":"Dragrörelser"},{"slug":"fokusordning","name":"Fokusordning"},{"slug":"rubriker","name":"Rubriker"},{"slug":"sprakdelar","name":"Språkdelar"},{"slug":"namn-roll-varde","name":"Namn, roll, värde"}];


/* ---------- Hjälpfunktioner ---------- */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const ICON={
  heart:'<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7-4.4-9-9.1C1.7 7.6 3.8 4.5 7 4.5c2 0 3.3 1.1 5 3 1.7-1.9 3-3 5-3 3.2 0 5.3 3.1 4 6.4-2 4.7-9 9.1-9 9.1Z"/></svg>',
  left:'<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  right:'<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  close:'<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>'
};
const img=(k,alt='')=>`<img src="${k.startsWith('http')?k:`assets/${k}.webp`}" alt="${alt}">`;

function crumbsHTML(items){
  return '<ol>'+items.map((t,i)=>i===items.length-1
    ? `<li aria-current="page">${t}</li>`
    : `<li><a href="#">${t}</a></li>`).join('')+'</ol>';
}
/* Produktkort. plainTitle = titeln är inte en rubrik (rubrikexemplets problemsida) */
function cards(list,{plainTitle=false,extraClass='cards',noBuy=false}={}){
  return `<ul class="${extraClass}" role="list">`+list.map(p=>`<li class="card">
    ${img(p.img)}
    ${plainTitle?`<p class="card-title"><a href="#">${p.name}</a></p>`:`<h3 class="card-title"><a href="#">${p.name}</a></h3>`}
    <p><span class="label">Pris:</span> ${p.price}</p>
    ${noBuy?'':`<button type="button" class="secondary card-buy">Lägg i varukorgen<span class="sr">, ${p.name}</span></button>`}
  </li>`).join('')+'</ul>';
}
function similar(list,opts={}){
  return `<section class="section"><h2 id="similarH">Liknande produkter</h2>${cards(list,opts)}</section>`;
}
function stepper(id,{minus='Minska antal',plus='Öka antal'}={}){
  return `<div class="qty" role="group" aria-labelledby="${id}-lbl">
    <label class="qty-label" id="${id}-lbl" for="${id}">Antal</label>
    <div class="stepper">
      <button type="button" class="step-minus" aria-label="${minus}" aria-controls="${id}">−</button>
      <input id="${id}" inputmode="numeric" value="1" autocomplete="off">
      <button type="button" class="step-plus" aria-label="${plus}" aria-controls="${id}">+</button>
    </div>
  </div>`;
}
function wishBtn(label='Lägg till i önskelistan'){
  return `<button type="button" class="icon-btn" aria-label="${label}">${ICON.heart}</button>`;
}
const stock=`<p class="stock"><span class="dot" aria-hidden="true"></span><span>I lager. Leverans 2–4 vardagar.</span></p>`;
function product({imgKey,alt,title,price,desc,fields='',buy,priceAfterFields=false}){
  const pr=`<p class="price-row"><span class="label">Pris:</span><span class="price" id="price">${price}</span></p>`;
  return `<article class="product" aria-labelledby="productTitle">
    <div class="media">${img(imgKey,alt)}</div>
    <div>
      <h1 id="productTitle">${title}</h1>
      ${priceAfterFields?'':pr}
      <p>${desc}</p>
      ${fields}
      ${priceAfterFields?pr:''}
      <div class="buy">${buy}</div>
      ${stock}
    </div>
  </article>`;
}
function bindSteppers(root){
  $$('.stepper',root).forEach(s=>{
    const input=$('input',s);
    $('.step-minus',s).addEventListener('click',()=>{input.value=Math.max(1,(parseInt(input.value,10)||1)-1)});
    $('.step-plus',s).addEventListener('click',()=>{input.value=Math.min(99,(parseInt(input.value,10)||1)+1)});
  });
}
function setCart(n){
  $('#cartCount').textContent=String(n);
  $('#cart').setAttribute('aria-label',`Varukorg, ${n} ${n===1?'produkt':'produkter'}`);
}

/* ---------- Exempel ---------- */
const EXAMPLES=[
/* 1 */ {id:'kontrast',
  crumbs:['Start','Skor','Vinterskor'],
  main(){return `
    <div class="campaign">
      ${img('boots')}
      <p class="campaign-copy"><strong>Vinterveckor</strong><span>Skor för kalla dagar</span></p>
    </div>
    ${product({imgKey:'boots',alt:'Ett par grågröna vinterkängor med fuskpälskant, snörning och grov svart sula.',title:'Vinterkänga Fjäll',price:'1 299 kr',
      desc:'Fodrad och vattentät känga för kalla och blöta dagar.',
      fields:`<div class="field"><label for="size">Storlek</label><select id="size"><option value="">Välj storlek</option>${[36,37,38,39,40,41,42].map(s=>`<option>${s}</option>`).join('')}</select></div>`,
      buy:`<button type="button" class="primary">Lägg i varukorgen</button>${wishBtn()}`})}
    ${similar([{img:'boots',name:'Känga Snö',price:'999 kr'},{img:'boots',name:'Vinterboots Is',price:'1 149 kr'},{img:'boots',name:'Känga Skare',price:'1 399 kr'}])}`}},

/* 2 */ {id:'reflow',
  crumbs:['Start','Kundtjänst','Tillgänglighet'],
  main(){return `<div class="a11y-layout">
    <article class="a11y-content" aria-labelledby="a11yH1">
      <h1 id="a11yH1">Tillgänglighet</h1>
      <p class="lead">Vi vill att alla ska kunna handla hos Digitalshoppen, oavsett hur du använder webbplatsen. Här beskriver vi hur tillgänglig tjänsten är, vilka brister vi känner till och hur du når oss om något inte fungerar.</p>
      <p>Tjänsten består av fyra delar:</p>
      <ul class="arrow-list">
        <li>Sökning och navigering, där du hittar produkter via menyn, sökfältet och kategorisidorna.</li>
        <li>Produktsidor, med bilder, beskrivningar, storlekar och priser.</li>
        <li>Varukorg och kassa, där du väljer leverans och betalar.</li>
        <li>Mitt konto, med dina ordrar, returer och sparade adresser.</li>
      </ul>
      <h2 id="howH">Hur tillgängliga är vi?</h2>
      <p>Vårt mål är att webbplatsen ska uppfylla kraven i WCAG 2.1 på nivå AA och den europeiska standarden EN 301 549. Det är också de krav som gäller för e-handel enligt lagen om vissa produkters och tjänsters tillgänglighet.</p>
      <p>Tillgänglighet ingår i hela vårt arbete. Vi utgår från en gemensam designbas, testar nya funktioner med tangentbord och skärmläsare innan de publiceras, och låter en extern granskare gå igenom webbplatsen en gång per år.</p>
      <h2 id="issuesH">Kända brister och pågående förbättringar</h2>
      <p>Vi känner till följande brister och arbetar med att åtgärda dem:</p>
      <ul class="issue-list">
        <li><strong>Färgkontrast.</strong> Vissa kampanjbilder har text med för låg kontrast mot bakgrunden.</li>
        <li><strong>Bilder och film.</strong> Några äldre produktbilder saknar textalternativ, och vissa filmer saknar undertexter.</li>
        <li><strong>Länkar och knappar.</strong> En del länkar har texter som inte går att förstå utan sitt sammanhang.</li>
        <li><strong>E-post.</strong> Orderbekräftelser och nyhetsbrev är inte helt anpassade för skärmläsare.</li>
        <li><strong>Text som bild.</strong> Viss kampanjtext visas som bild och kan inte förstoras utan att bli suddig.</li>
        <li><strong>Tangentbord i kassan.</strong> Valet av leveranstid går inte att göra med enbart tangentbord.</li>
      </ul>
      <h2 id="contactH">Kontakta oss om tillgänglighet</h2>
      <div class="contact-box">
        <p>Om du stöter på något som inte fungerar, eller behöver innehåll i ett annat format, vill vi gärna höra av dig.</p>
        <dl class="contact-list">
          <dt>E-post</dt><dd><a href="#">tillganglighet@digitalshoppen.example</a></dd>
          <dt>Telefon</dt><dd>08-123 456 78, vardagar 9–17</dd>
          <dt>Svarstid</dt><dd>Vi svarar inom två arbetsdagar.</dd>
        </dl>
      </div>
      <p class="updated">Senast uppdaterad 1 december 2026.</p>
    </article>
    <div class="a11y-side">
      <h2 id="sideH">Trygg shopping</h2>
      <ul role="list">
        <li><a href="#">Köpvillkor</a></li>
        <li><a href="#" aria-current="page">Tillgänglighet</a></li>
        <li><a href="#">Integritet och cookies</a></li>
        <li><a href="#">Leverans och retur</a></li>
      </ul>
    </div>
  </div>`;}},

/* 3 */ {id:'fokusordning',
  crumbs:['Start','Mat','Frukt'],
  main(){return `${product({imgKey:'apples',alt:'Röda och gröna äpplen i en brun papperspåse.',title:'Äpplen Skördemix',price:'32,95 kr per kilo',
      desc:'Svenska äpplen i blandade sorter, säljs per kilo.',
      fields:`<div class="field">${stepper('qty-apple')}</div>`,
      buy:`<button type="button" class="primary" id="addApple">Lägg i varukorgen</button>${wishBtn()}`})}
    <div id="cartStatus" class="sr" role="status" aria-live="polite" aria-atomic="true"></div>
    ${similar([{img:'apples',name:'Päron Gyllen',price:'39,95 kr'},{img:'apples',name:'Äpplen Syrliga',price:'29,95 kr'},{img:'apples',name:'Fruktkorg Kontor',price:'249 kr'}])}`;},
  overlay(v){return `<div class="drawer-backdrop" id="drawerBackdrop" hidden></div>
    <div class="drawer" id="drawer" role="dialog"${v==='losning'?' aria-modal="true"':''} aria-labelledby="drawerTitle" hidden>
      <div class="drawer-head"><h2 id="drawerTitle">Din varukorg</h2></div>
      <div class="drawer-block">
        <p class="label-block" id="deliveryLbl">Välj leveranssätt</p>
        <div class="delivery-btns" role="group" aria-labelledby="deliveryLbl">
          <button type="button" class="secondary" id="chooseTime" aria-expanded="false" aria-controls="timeList">Hemleverans</button>
          <div class="times" id="timeList" hidden>${['09.00–11.00','13.00–15.00','17.00–19.00'].map(t=>`<button type="button" class="secondary time" data-time="${t}">${t}</button>`).join('')}</div>
          <button type="button" class="secondary" id="pickup" aria-pressed="false">Hämta i butik</button>
        </div>
        <p id="deliveryChoice" class="delivery-choice"></p>
      </div>
      <ul class="drawer-items" id="drawerItems" role="list" aria-label="Produkter i varukorgen"></ul>
      <div class="drawer-block summary">
        <dl class="totals"><dt>Delsumma</dt><dd id="subTotal"></dd><dt>Frakt</dt><dd id="shipCost"></dd></dl>
        <h3 class="total-heading" id="grandTotal"></h3>
        <div class="checkout"><button type="button" class="primary">Till kassan</button><button type="button" class="secondary" id="drawerContinue">Fortsätt handla</button></div>
      </div>
    </div>`;},
  init(v){
    const ok=v==='losning';
    const cart=[{name:'Surdegsbröd',img:'https://images.unsplash.com/photo-1616841888027-89693dec0827?w=160&h=160&fit=crop&q=70',price:49,qty:1},{name:'Kvisttomater',img:'https://images.unsplash.com/photo-1587411768515-eeac0647deed?w=160&h=160&fit=crop&q=70',price:34.90,qty:1},{name:'Ägg Frigående',img:'https://images.unsplash.com/photo-1650458951873-fa83dc52da70?w=160&h=160&fit=crop&q=70',price:52.90,qty:1},{name:'Bananer Eko',img:'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=160&h=160&fit=crop&q=70',price:27.90,qty:1}];
    const drawer=$('#drawer'),backdrop=$('#drawerBackdrop'),list=$('#drawerItems'),status=$('#cartStatus'),cartBtn=$('#cart');
    const timeBtn=$('#chooseTime'),pickBtn=$('#pickup'),times=$('#timeList'),choice=$('#deliveryChoice');
    const outside=['.demo-bar','.skip-wrap','.site-header','#crumbs','main','.site-footer','.switch-band'].map(x=>$(x));
    const kr=n=>n.toLocaleString('sv-SE',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+' kr';
    function render(){
      const count=cart.reduce((a,i)=>a+i.qty,0),sub=cart.reduce((a,i)=>a+i.qty*i.price,0),ship=pickBtn.getAttribute('aria-pressed')==='true'||sub>=299?0:49;
      setCart(count);
      $('#drawerTitle').textContent=`Din varukorg (${count})`;
      list.innerHTML=cart.map((i,ix)=>`<li class="drawer-item"><img src="${i.img.startsWith('http')?i.img:`assets/${i.img}.webp`}" alt="">
        <div class="item-info"><h3>${i.name}</h3><p>Antal: ${i.qty}</p></div>
        <div class="item-side"><span class="item-price">${kr(i.qty*i.price)}</span><button type="button" class="secondary" data-remove="${ix}">Ta bort<span class="sr"> ${i.name}</span></button></div></li>`).join('')||'<li class="drawer-empty">Varukorgen är tom.</li>';
      $('#subTotal').textContent=kr(sub);$('#shipCost').textContent=kr(ship);$('#grandTotal').textContent='Totalt '+kr(sub+ship);
    }
    function say(t){status.textContent='';setTimeout(()=>{status.textContent=t},150)}
    $('#addApple').addEventListener('click',()=>{const q=parseInt($('#qty-apple').value,10)||1;const f=cart.find(i=>i.name==='Äpplen Skördemix');if(f)f.qty+=q;else cart.unshift({name:'Äpplen Skördemix',img:'apples',price:32.95,qty:q});render();say(`Äpplen Skördemix, ${q} kilo, har lagts i varukorgen.`)});
    function open(){backdrop.hidden=false;drawer.hidden=false;if(ok){outside.forEach(e=>e.inert=true);timeBtn.focus()}}
    function close(){backdrop.hidden=true;drawer.hidden=true;if(ok){outside.forEach(e=>e.inert=false);cartBtn.focus()}}
    timeBtn.addEventListener('click',()=>{const show=times.hidden;times.hidden=!show;timeBtn.setAttribute('aria-expanded',String(show));pickBtn.setAttribute('aria-pressed','false')});
    $$('.time',times).forEach(b=>b.addEventListener('click',()=>{choice.textContent='Hemleverans '+b.dataset.time+'.';times.hidden=true;timeBtn.setAttribute('aria-expanded','false');timeBtn.focus();render()}));
    pickBtn.addEventListener('click',()=>{pickBtn.setAttribute('aria-pressed','true');times.hidden=true;timeBtn.setAttribute('aria-expanded','false');choice.textContent='Hämtas i butiken på Drottninggatan, fri frakt.';render()});
    list.addEventListener('click',e=>{const b=e.target.closest('[data-remove]');if(!b)return;const it=cart.splice(+b.dataset.remove,1)[0];render();say(`${it.name} har tagits bort.`);if(ok)timeBtn.focus()});
    $('#drawerContinue').addEventListener('click',close);
    backdrop.addEventListener('click',close);
    /* Problem: Escape stänger dialogen så att demon kan gå vidare, men fokus flyttas inte tillbaka */
    if(!ok) document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!drawer.hidden){e.preventDefault();close()}});
    if(ok){
      drawer.addEventListener('keydown',e=>{
        if(e.key==='Escape'){e.preventDefault();close();return}
        if(e.key==='Tab'){const f=$$('button,input,a[href]',drawer).filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;const first=f[0],last=f[f.length-1];
          if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
      });
    }
    render();
    return {onCart:open,cleanup(){outside.forEach(e=>e.inert=false)}};
  }},

/* 4 */ {id:'dragning',
  crumbs:['Start','Kläder','Jackor'],
  main(v){
    const arrows=v==='losning'
      ?`<button type="button" class="round prev" aria-label="Föregående liknande produkter" hidden>${ICON.left}</button><button type="button" class="round next" aria-label="Nästa liknande produkter">${ICON.right}</button>`:'';
    const jackets=[['jacket2','Vårjacka Rost','899 kr'],['jacket3','Vårjacka Natt','999 kr'],['jacket4','Vårjacka Gräs','849 kr'],['jacket5','Vårjacka Ljung','949 kr'],['jacket6','Vårjacka Senap','899 kr'],['jacket7','Vårjacka Lingon','1 099 kr'],['jacket8','Vårjacka Grafit','1 199 kr'],['jacket9','Vårjacka Vinbär','1 049 kr'],['jacket10','Vårjacka Himmel','949 kr'],['jacket11','Vårjacka Sand','1 299 kr']].map(([i,n,p])=>({img:i,name:n,price:p}));
    return `${product({imgKey:'jacket1',alt:'Turkos vårjacka med hög krage, dragkedja hela vägen och resår vid ärmsluten.',title:'Vårjacka Lagun',price:'799 kr',
      desc:'Lätt och vindtät vårjacka med hög krage och två fickor med dragkedja.',
      fields:`<div class="field"><label for="size">Storlek</label><select id="size"><option value="">Välj storlek</option>${['XS','S','M','L','XL'].map(s=>`<option>${s}</option>`).join('')}</select></div>`,
      buy:`<button type="button" class="primary">Lägg i varukorgen</button>${wishBtn()}`})}
      <section class="section"><h2 id="similarH">Liknande produkter</h2>
        <div class="slider">${arrows}${cards(jackets,{extraClass:'track',noBuy:true})}</div></section>`;},
  init(v){
    $$('.slider').forEach(slider=>{
      const track=$('.track',slider);
      if(v==='losning'){
        const prev=$('.prev',slider),next=$('.next',slider);
        const step=()=>Math.max(160,Math.round(track.clientWidth*0.8));
        const update=()=>{
          const atStart=track.scrollLeft<=2, atEnd=track.scrollLeft+track.clientWidth>=track.scrollWidth-2;
          const active=document.activeElement;
          prev.hidden=atStart; next.hidden=atEnd;
          if(active===prev&&atStart&&!next.hidden) next.focus();
          if(active===next&&atEnd&&!prev.hidden) prev.focus();
        };
        prev.addEventListener('click',()=>track.scrollBy({left:-step()}));
        next.addEventListener('click',()=>track.scrollBy({left:step()}));
        track.addEventListener('scroll',()=>{clearTimeout(track._t);track._t=setTimeout(update,80)});
        window.addEventListener('resize',update);
        update();
      } else {
        /* Problem: innehållet kan bara flyttas genom att dra eller svepa */
        let down=false,startX=0,startLeft=0,moved=false;
        track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=false;startX=e.clientX;startLeft=track.scrollLeft;track.classList.add('dragging')});
        window.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-startX;if(Math.abs(dx)>4)moved=true;track.scrollLeft=startLeft-dx});
        window.addEventListener('pointerup',()=>{down=false;track.classList.remove('dragging')});
        track.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
        track.addEventListener('dragstart',e=>e.preventDefault());
      }
    });
  }},

/* 5 */ {id:'etikett',
  crumbs:['Start','Vitvaror','Tvättmaskiner'],
  main(v){
    const buy=v==='problem'
      ?`<button type="button" class="primary" aria-label="Lägg i varukorg">Köp</button>`
      :`<button type="button" class="primary">Köp</button>`;
    return `${product({imgKey:'washer',alt:'Vit frontmatad tvättmaskin med display, programvred och rund lucka.',title:'Tvättmaskin Ren',price:'6 990 kr',
      desc:'Energieffektiv tvättmaskin med plats för 8 kilo tvätt.',
      buy:`${stepper('qty-washer')}${buy}${wishBtn()}`})}
    ${similar([{img:'washer',name:'Tvättmaskin Kompakt',price:'5 490 kr'},{img:'washer',name:'Tvättmaskin Tyst',price:'7 990 kr'},{img:'washer',name:'Tvättmaskin Snål',price:'8 490 kr'}])}`;}},

/* 6 */ {id:'rubriker',
  crumbs:['Start','Support','Bärbara datorer','Laptop Lätt Pro'],
  main(v){
    const bad=v==='problem';
    const H=(n,t,id)=>bad?`<p class="vh${n}" id="${id}">${t}</p>`:`<h${n} id="${id}">${t}</h${n}>`;
    const sec=(id,inner)=>bad?`<div class="support-sec">${inner}</div>`:`<section class="support-sec">${inner}</section>`;
    const files=(label,rows)=>`<div class="table-scroll"><table class="dl-table">
        <thead><tr><th scope="col">Namn</th><th scope="col">Version</th><th scope="col">Datum</th><th scope="col">Storlek</th><th scope="col"><span class="sr">Ladda ner</span></th></tr></thead>
        <tbody>${rows.map(([n,ver,d,sz])=>`<tr><td>${n}</td><td>${ver}</td><td>${d}</td><td class="num">${sz}</td><td><button type="button" class="secondary dl-btn">Ladda ner<span class="sr">, ${n}</span></button></td></tr>`).join('')}</tbody></table></div>`;
    const LAPTOP='https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=900&q=75&fm=jpg';
    return `<div class="support-hero">
        <div class="support-img">${img(LAPTOP,'Öppen silverfärgad bärbar dator med svart tangentbord, sedd snett ovanifrån.')}</div>
        <div>
          <h1>Support för Laptop Lätt Pro</h1>
          <p class="updated">Senast uppdaterad 2 december 2026</p>
          <p>Här hittar du drivrutiner, manualer och svar på vanliga frågor för din dator.</p>
          <dl class="spec-list"><dt>Modellnummer</dt><dd>LLP-14A</dd><dt>Artikelnummer</dt><dd>DS-48213</dd><dt>Operativsystem</dt><dd>Windows 11 Home</dd></dl>
          <p><a href="#">Byt produkt</a></p>
        </div>
      </div>
      <div class="onpage"><ul role="list">
        <li><a href="#drivH">Drivrutiner</a></li><li><a href="#manH">Manualer</a></li><li><a href="#faqH">Vanliga frågor</a></li><li><a href="#warrH">Garanti</a></li></ul></div>
      ${sec('drivH',`${H(2,'Drivrutiner och nedladdningar','drivH')}
        <p>Välj operativsystem för att se de filer som passar din dator. Installera alltid BIOS-uppdateringar med laddaren ansluten.</p>
        <div class="field"><label for="osSel">Operativsystem</label><select id="osSel"><option>Windows 11, 64-bitars</option><option>Windows 10, 64-bitars</option></select></div>
        ${H(3,'BIOS och firmware','biosH')}
        ${files('BIOS och firmware',[['BIOS-uppdatering','1.08','2026-11-14','12,4 MB'],['Firmware för dockningsstation','2.3.1','2026-09-02','4,1 MB']])}
        ${H(3,'Drivrutiner','drvH')}
        ${files('Drivrutiner',[['Ljuddrivrutin','6.0.9512','2026-10-21','38,2 MB'],['Grafikdrivrutin','31.0.101','2026-11-03','612 MB'],['Wi-Fi-drivrutin','23.60.1','2026-08-19','45,7 MB'],['Bluetooth-drivrutin','23.60.0','2026-08-19','18,3 MB'],['Drivrutin för pekplatta','19.5.2','2026-06-30','9,8 MB']])}
        ${H(3,'Program','progH')}
        ${files('Program',[['Kontrollpanel för Lätt Pro','4.2.0','2026-11-20','96,5 MB'],['Batterihanterare','1.6.3','2026-07-11','22,0 MB']])}`)}
      ${sec('manH',`${H(2,'Manualer och guider','manH')}
        <ul class="doc-list" role="list">
          <li><a href="#">Snabbstartsguide</a><span>PDF, 2,1 MB. Svenska, engelska, norska, danska, finska</span></li>
          <li><a href="#">Användarhandbok</a><span>PDF, 8,7 MB. Svenska och engelska</span></li>
          <li><a href="#">Säkerhet och föreskrifter</a><span>PDF, 1,4 MB. Flera språk</span></li>
          <li><a href="#">Information om tillgänglighet</a><span>PDF, 0,9 MB. Svenska och engelska</span></li>
        </ul>`)}
      ${sec('startH',`${H(2,'Innan du börjar','startH')}
        <ol class="check-list">
          <li>Ladda datorn i minst en timme innan du startar den första gången.</li>
          <li>Anslut till ett trådlöst nätverk och installera alla Windows-uppdateringar.</li>
          <li>Registrera datorn för att få besked om nya drivrutiner och garantiärenden.</li>
        </ol>`)}
      ${sec('faqH',`${H(2,'Vanliga frågor','faqH')}
        ${H(3,'Datorn startar inte','faq1')}<p>Anslut laddaren och vänta i fem minuter. Håll sedan strömknappen intryckt i tio sekunder och försök starta igen.</p>
        ${H(3,'Batteriet laddar inte','faq2')}<p>Kontrollera att laddaren sitter i USB-C-porten på vänster sida. Öppna Batterihanteraren och se om laddningen är begränsad till 80 procent.</p>
        ${H(3,'Skärmen är svart men datorn är på','faq3')}<p>Tryck Windows, Ctrl, Skift och B samtidigt för att starta om grafikdrivrutinen.</p>
        ${H(3,'Hur uppdaterar jag BIOS?','faq4')}<p>Ladda ner BIOS-uppdateringen ovan, anslut laddaren och kör filen. Stäng inte av datorn medan uppdateringen pågår.</p>`)}
      ${sec('warrH',`${H(2,'Garanti och reparation','warrH')}
        <p>Laptop Lätt Pro har två års garanti från inköpsdagen. Garantin gäller fel i material och tillverkning, men inte skador som orsakats av vätska eller fall.</p>
        <ul class="arrow-list"><li>Kontrollera garantistatus med serienumret på datorns undersida.</li><li>Skicka in datorn för reparation med en kostnadsfri fraktsedel.</li></ul>`)}
      ${sec('helpH',`${H(2,'Behöver du mer hjälp?','helpH')}
        <dl class="contact-list"><dt>Chatt</dt><dd>Vardagar 8–20</dd><dt>Telefon</dt><dd>08-123 456 79</dd><dt>E-post</dt><dd><a href="#">support@digitalshoppen.example</a></dd></dl>`)}`;}},

/* 7 */ {id:'sprak',
  crumbs:['Start','Kök','Glas'],
  main(v){
    const en=v==='problem';
    const slogan=en?'Made for every celebration':'<span lang="en">Made for every celebration</span>';
    return `${product({imgKey:'wineglass',alt:'Ett tomt, klart vinglas med rund kupa och hög, smal fot.',title:'Vinglas Klar',price:'89 kr per styck',
      desc:`Vinglas i klart glas, 45 centiliter. Tål diskmaskin. Tillverkarens slogan är ${slogan}.`,
      buy:`${stepper('qty-glass',en?{minus:'Decrease quantity',plus:'Increase quantity'}:{})}<button type="button" class="primary">Lägg i varukorgen</button>${wishBtn(en?'Add to wishlist':'Lägg till i önskelistan')}`})}
    ${similar([{img:'tumbler',name:'Dricksglas Klar',price:'49 kr'},{img:'wineglass',name:'Vinglas Stor',price:'109 kr'},{img:'tumbler',name:'Dricksglas Låg',price:'39 kr'}])}`;}},

/* 8 */ {id:'nrv',
  crumbs:['Start','Teknik','Kablar'],
  main(v){
    const length=v==='problem'
      ?`<div class="field"><span class="label-block">Välj längd</span>
          <div class="combo"><button type="button" id="comboBtn" class="combo-btn" aria-label="Välj längd" aria-haspopup="menu" aria-expanded="false"><span id="comboValue">1 meter</span><span aria-hidden="true">⌄</span></button>
          <div id="lengthMenu" class="menu" aria-hidden="true" hidden>${['0,5 meter','1 meter','2 meter','3 meter'].map(t=>`<div class="menu-opt">${t}</div>`).join('')}</div></div></div>`
      :`<div class="field"><label for="length">Välj längd</label><select id="length"><option>0,5 meter</option><option selected>1 meter</option><option>2 meter</option><option>3 meter</option></select></div>`;
    return `${product({imgKey:'cable1',alt:'Svart flätad USB-C-kabel som ligger hoprullad i en ögla.',title:'USB-C-kabel Flätad',price:'149 kr',priceAfterFields:true,
      desc:'Flätad kabel för laddning och dataöverföring. Priset beror på längden.',fields:length,
      buy:`${stepper('qty-cable')}<button type="button" class="primary" id="addCable">Lägg i varukorgen</button><button type="button" class="icon-btn fav-btn" id="favBtn" aria-label="Favoritmarkera"${v==='losning'?' aria-pressed="false"':''}>${ICON.heart}</button>`})}
      ${v==='losning'?'<div id="cableStatus" class="sr" role="status" aria-live="polite" aria-atomic="true"></div>':''}
    ${similar([{img:'cable2',name:'USB-C-kabel Grön',price:'169 kr'},{img:'cable1',name:'USB-C-kabel Kort',price:'119 kr'},{img:'cable2',name:'USB-C-kabel Lång',price:'219 kr'}])}`;},
  init(v){
    const add=$('#addCable'),qty=$('#qty-cable'),fav=$('#favBtn');
    const PRICES={'0,5 meter':119,'1 meter':149,'2 meter':179,'3 meter':219};
    const setPrice=len=>{$('#price').textContent=PRICES[len]+' kr'};
    let count=1; setCart(count);
    fav.addEventListener('click',()=>{
      const on=!fav.classList.contains('is-on'); fav.classList.toggle('is-on',on);
      if(v==='losning') fav.setAttribute('aria-pressed',String(on));
    });
    if(v==='problem'){
      const btn=$('#comboBtn'),menu=$('#lengthMenu');
      btn.addEventListener('click',()=>{menu.hidden=!menu.hidden;btn.setAttribute('aria-expanded',String(!menu.hidden))});
      /* Problem: alternativen är dolda för hjälpmedel och kan inte nås med tangentbordet, bara klickas med mus */
      $$('.menu-opt',menu).forEach(o=>o.addEventListener('click',()=>{$('#comboValue').textContent=o.textContent;setPrice(o.textContent);menu.hidden=true;btn.setAttribute('aria-expanded','false');btn.focus()}));
      document.addEventListener('click',e=>{if(!menu.hidden&&!e.target.closest('.combo')){menu.hidden=true;btn.setAttribute('aria-expanded','false')}});
      add.addEventListener('click',()=>{count+=parseInt(qty.value,10)||1;setCart(count)});
    } else {
      const status=$('#cableStatus'),sel=$('#length');
      sel.addEventListener('change',()=>setPrice(sel.value));
      add.addEventListener('click',()=>{
        const n=parseInt(qty.value,10)||1; count+=n; setCart(count);
        status.textContent='';
        setTimeout(()=>{status.textContent=`${n} USB-C-kabel Flätad tillagd, totalt ${count} ${count===1?'produkt':'produkter'} i varukorgen.`},250);
      });
    }
  }}
];


/* ---------- Körning på varje exempelsida ---------- */
(function(){
  const ex=EXAMPLES.find(e=>e.id===document.body.dataset.ex);
  const v=document.body.dataset.v;
  setCart(0);
  bindSteppers($('#main'));
  const ctx=ex&&ex.init?ex.init(v)||null:null;
  document.addEventListener('click',e=>{const a=e.target.closest('a[href="#"]');if(a)e.preventDefault()});
  $('#searchForm').addEventListener('submit',e=>e.preventDefault());
  $('#cart').addEventListener('click',()=>{if(ctx&&ctx.onCart)ctx.onCart()});
  const sw=$('#switchBtn');
  /* Följ ordningen som sparats på översikten */
  try{
    const o=JSON.parse(localStorage.getItem('ds-ordning')||'null');
    const slug=document.body.dataset.slug;
    if(sw&&v==='losning'&&Array.isArray(o)&&o.length===DEMO_ORDER.length&&o.indexOf(slug)>-1){
      const i=o.indexOf(slug),last=i===o.length-1,nx=last?o[0]:o[i+1];
      const nm=(DEMO_ORDER.find(d=>d.slug===nx)||{}).name;
      if(nm){const top=last?'Börja om':'Nästa exempel';sw.dataset.href=nx+'-problem.html';sw.setAttribute('aria-label',top+': '+nm);$('.switch-top',sw).textContent=top;$('.switch-name',sw).textContent=nm}
    }
  }catch(e){}
  if(sw) sw.addEventListener('click',()=>{(window.top||window).location.href=sw.dataset.href});
})();
