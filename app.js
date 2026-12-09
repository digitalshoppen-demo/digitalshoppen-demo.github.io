

/* ---------- Hjälpfunktioner ---------- */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const ICON={
  heart:'<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7-4.4-9-9.1C1.7 7.6 3.8 4.5 7 4.5c2 0 3.3 1.1 5 3 1.7-1.9 3-3 5-3 3.2 0 5.3 3.1 4 6.4-2 4.7-9 9.1-9 9.1Z"/></svg>',
  left:'<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  right:'<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  close:'<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>'
};
const img=(k,alt='')=>`<img src="assets/${k}.webp" alt="${alt}">`;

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
  return `<section class="section" aria-labelledby="similarH"><h2 id="similarH">Liknande produkter</h2>${cards(list,opts)}</section>`;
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
function product({imgKey,alt,title,price,desc,fields='',buy}){
  return `<article class="product" aria-labelledby="productTitle">
    <div class="media">${img(imgKey,alt)}</div>
    <div>
      <h1 id="productTitle">${title}</h1>
      <p class="price-row"><span class="label">Pris:</span><span class="price">${price}</span></p>
      <p>${desc}</p>
      ${fields}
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
    <section class="campaign" aria-label="Kampanj">
      ${img('boots')}
      <p class="campaign-copy"><strong>Vinterveckor</strong><span>Skor för kalla dagar</span></p>
    </section>
    ${product({imgKey:'boots',alt:'Ett par grågröna vinterkängor med fuskpälskant, snörning och grov svart sula.',title:'Vinterkänga Fjäll',price:'1 299 kr',
      desc:'Fodrad och vattentät känga för kalla och blöta dagar.',
      fields:`<div class="field"><label for="size">Storlek</label><select id="size"><option value="">Välj storlek</option>${[36,37,38,39,40,41,42].map(s=>`<option>${s}</option>`).join('')}</select></div>`,
      buy:`<button type="button" class="primary">Lägg i varukorgen</button>${wishBtn()}`})}
    ${similar([{img:'boots',name:'Känga Snö',price:'999 kr'},{img:'boots',name:'Vinterboots Is',price:'1 149 kr'},{img:'boots',name:'Känga Skare',price:'1 399 kr'}])}`}},

/* 2 */ {id:'reflow',
  crumbs:['Start','Apotek','Hudvård'],
  main(){return `${product({imgKey:'cream',alt:'Vit tub och burk med oparfymerad hudkräm.',title:'Hudkräm Mild',price:'129 kr',
      desc:'Oparfymerad och återfuktande hudkräm för torr hud, 200 milliliter.',
      buy:`${stepper('qty-cream')}<button type="button" class="primary" id="addCream">Lägg i varukorgen</button>${wishBtn()}`})}
    <div id="cartStatus" class="sr" role="status" aria-live="polite" aria-atomic="true"></div>
    <section class="section" aria-labelledby="similarH"><h2 id="similarH">Liknande produkter</h2>
      <ul class="cards" role="list">${[['bandages','Plåster Mix','59 kr',59],['cream','Handkräm Mjuk','89 kr',89],['bandages','Skavsårsplåster','79 kr',79]].map(([i,n,p,pr])=>`<li class="card">
        ${img(i)}<h3 class="card-title"><a href="#">${n}</a></h3><p><span class="label">Pris:</span> ${p}</p>
        <button type="button" class="secondary card-buy" data-name="${n}" data-img="${i}" data-price="${pr}">Lägg i varukorgen<span class="sr">, ${n}</span></button></li>`).join('')}</ul>
    </section>`;},
  overlay(v){const P=v==='problem';return `<div class="drawer-backdrop" id="drawerBackdrop" hidden></div>
    <div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle" hidden>
      <div class="drawer-head"><h2 id="drawerTitle">Din varukorg</h2>
        <button type="button" class="icon-btn" id="drawerClose" aria-label="Stäng varukorgen">${ICON.close}</button></div>
${P?`      <div class="drawer-block login-box"><p>Logga in för att se dina bonuspoäng, sparade adresser och tidigare köp.</p>
        <div class="btns"><button type="button" class="primary">Logga in</button><button type="button" class="secondary">Bli medlem</button></div></div>
      <div class="drawer-block shipping"><p id="shipText"></p></div>
      <ul class="drawer-items" id="drawerItems" role="list" aria-label="Produkter i varukorgen"></ul>
      <div class="drawer-block summary">
        <div class="field" style="margin-top:0"><label for="promo">Rabattkod</label>
          <div class="promo"><input id="promo" autocomplete="off"><button type="button" class="secondary">Använd</button></div></div>
        <dl class="totals"><dt>Delsumma</dt><dd id="subTotal"></dd><dt>Frakt</dt><dd id="shipCost"></dd></dl>
        <h3 class="total-heading" id="grandTotal"></h3>
        <div class="checkout"><button type="button" class="primary">Till kassan</button><button type="button" class="secondary" id="drawerContinue">Fortsätt handla</button></div>
        <p class="fine">Säker betalning med kort, Swish eller faktura.</p>
      </div>
`:`      <ul class="drawer-items" id="drawerItems" role="list" aria-label="Produkter i varukorgen"></ul>
      <div class="drawer-block summary">
        <div class="field" style="margin-top:0"><label for="promo">Rabattkod</label>
          <div class="promo"><input id="promo" autocomplete="off"><button type="button" class="secondary">Använd</button></div></div>
        <dl class="totals"><dt>Delsumma</dt><dd id="subTotal"></dd><dt>Frakt</dt><dd id="shipCost"></dd></dl>
        <h3 class="total-heading" id="grandTotal"></h3>
        <div class="checkout"><button type="button" class="primary">Till kassan</button><button type="button" class="secondary" id="drawerContinue">Fortsätt handla</button></div>
        <p class="fine">Säker betalning med kort, Swish eller faktura.</p>
      </div>
      <div class="drawer-block shipping"><p id="shipText"></p></div>
      <div class="drawer-block login-box"><p>Logga in för att se dina bonuspoäng, sparade adresser och tidigare köp.</p>
        <div class="btns"><button type="button" class="primary">Logga in</button><button type="button" class="secondary">Bli medlem</button></div></div>
`}
    </div>`;},
  init(){
    const cart=[{name:'Plåster Mix',img:'bandages',price:59,qty:1}];
    const drawer=$('#drawer'),backdrop=$('#drawerBackdrop'),list=$('#drawerItems'),status=$('#cartStatus'),cartBtn=$('#cart');
    const outside=['.demo-bar','.site-header','#crumbs','main','.site-footer','.switch-band'].map(x=>$(x));
    const kr=n=>n.toLocaleString('sv-SE')+' kr';
    function render(){
      const count=cart.reduce((a,i)=>a+i.qty,0),sub=cart.reduce((a,i)=>a+i.qty*i.price,0),ship=sub>=299||sub===0?0:49;
      setCart(count);
      $('#drawerTitle').textContent=`Din varukorg (${count})`;
      list.innerHTML=cart.length?cart.map((i,ix)=>`<li class="drawer-item"><img src="assets/${i.img}.webp" alt="">
        <div class="item-info"><h3>${i.name}</h3><p>Antal: ${i.qty}</p></div>
        <div class="item-side"><span class="item-price">${kr(i.qty*i.price)}</span><button type="button" class="secondary" data-remove="${ix}">Ta bort<span class="sr"> ${i.name}</span></button></div></li>`).join('')
        :'<li class="drawer-empty">Varukorgen är tom.</li>';
      $('#shipText').textContent=sub>=299?'Du har fri frakt.':`Du har ${299-sub} kr kvar till fri frakt. Fri frakt gäller vid köp över 299 kr.`;
      $('#subTotal').textContent=kr(sub);$('#shipCost').textContent=kr(ship);$('#grandTotal').textContent='Totalt '+kr(sub+ship);
    }
    function add(name,imgKey,price,qty){
      const f=cart.find(i=>i.name===name); if(f)f.qty+=qty; else cart.push({name,img:imgKey,price,qty});
      render(); status.textContent=''; setTimeout(()=>{status.textContent=`${name}, ${qty} ${qty===1?'styck':'stycken'}, har lagts i varukorgen.`},150);
    }
    function open(){backdrop.hidden=false;drawer.hidden=false;outside.forEach(e=>e.inert=true);$('#drawerClose').focus()}
    function close(){backdrop.hidden=true;drawer.hidden=true;outside.forEach(e=>e.inert=false);cartBtn.focus()}
    $('#addCream').addEventListener('click',()=>add('Hudkräm Mild','cream',129,parseInt($('#qty-cream').value,10)||1));
    $$('.card-buy').forEach(b=>b.addEventListener('click',()=>add(b.dataset.name,b.dataset.img,+b.dataset.price,1)));
    list.addEventListener('click',e=>{
      const b=e.target.closest('[data-remove]');if(!b)return;const it=cart.splice(+b.dataset.remove,1)[0];render();$('#drawerClose').focus();status.textContent='';setTimeout(()=>{status.textContent=`${it.name} har tagits bort.`},150)});
    $('#drawerClose').addEventListener('click',close);$('#drawerContinue').addEventListener('click',close);backdrop.addEventListener('click',close);
    drawer.addEventListener('keydown',e=>{
      if(e.key==='Escape'){e.preventDefault();close();return}
      if(e.key==='Tab'){const f=$$('button,input,a[href]',drawer).filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;const first=f[0],last=f[f.length-1];
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
    });
    render();
    return {onCart:open,cleanup(){outside.forEach(e=>e.inert=false)}};
  }},

/* 3 */ {id:'fokusordning',
  crumbs:['Start','Mat','Frukt'],
  main(){return `${product({imgKey:'apples',alt:'Röda och gröna äpplen i en brun papperspåse.',title:'Äpplen Skördemix',price:'32,95 kr per kilo',
      desc:'Svenska äpplen i blandade sorter, säljs per kilo.',
      fields:`<div class="field"><button type="button" id="openTime" class="secondary">Välj leveranstid</button></div>`,
      buy:`${stepper('qty-apple')}<button type="button" class="primary">Lägg i varukorgen</button>${wishBtn()}`})}
    ${similar([{img:'apples',name:'Päron Gyllen',price:'39,95 kr'},{img:'apples',name:'Äpplen Syrliga',price:'29,95 kr'},{img:'apples',name:'Fruktkorg Kontor',price:'249 kr'}])}`;},
  overlay(){return `<div id="modal" class="modal" hidden>
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div class="dialog-head"><h2 id="modalTitle">Välj leveranstid</h2>
          <button type="button" id="closeTime" class="icon-btn" aria-label="Stäng">${ICON.close}</button></div>
        <p>Välj en tillgänglig tid.</p>
        <div class="times"><button type="button" class="secondary time" data-time="09.00–11.00">09.00–11.00</button><button type="button" class="secondary time" data-time="13.00–15.00">13.00–15.00</button><button type="button" class="secondary time" data-time="17.00–19.00">17.00–19.00</button></div>
      </div></div>`;},
  init(v){
    const openBtn=$('#openTime'),modal=$('#modal'),closeBtn=$('#closeTime'),times=$$('.time',modal);
    const outside=['.demo-bar','.site-header','#crumbs','main','.site-footer','.switch-row'].map(s=>$(s));
    const choose=e=>{openBtn.textContent='Leveranstid: '+e.currentTarget.dataset.time;closeModal()};
    function openModal(){modal.hidden=false;if(v==='losning'){outside.forEach(el=>el.inert=true);times[0].focus()}}
    function closeModal(){modal.hidden=true;if(v==='losning'){outside.forEach(el=>el.inert=false);openBtn.focus()}}
    openBtn.addEventListener('click',openModal);
    closeBtn.addEventListener('click',closeModal);
    times.forEach(b=>b.addEventListener('click',choose));
    if(v==='losning'){
      modal.addEventListener('keydown',e=>{
        if(e.key==='Escape'){e.preventDefault();closeModal();return}
        if(e.key==='Tab'){const c=[closeBtn,...times],first=c[0],last=c[c.length-1];
          if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
          else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
      });
    }
    return {cleanup(){outside.forEach(el=>el.inert=false)}};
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
      <section class="section" aria-labelledby="similarH"><h2 id="similarH">Liknande produkter</h2>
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
  crumbs:['Start','Teknik','Hörlurar'],
  main(v){
    const bad=v==='problem';
    const h2=(t,id)=>bad?`<div class="visual-h2">${t}</div>`:`<h2 id="${id}">${t}</h2>`;
    const sec=(id,inner)=>bad?`<div class="section">${inner}</div>`:`<section class="section" aria-labelledby="${id}">${inner}</section>`;
    return `${product({imgKey:'headphones1',alt:'Trådlösa hörlurar som sitter över örat, i grönt och svart med stoppade kåpor.',title:'Hörlurar Tyst',price:'1 499 kr',
      desc:'Trådlösa hörlurar med brusreducering.',
      fields:`<div class="field"><label for="color">Färg</label><select id="color"><option>Grön</option><option>Ljusgrå</option></select></div>`,
      buy:`<button type="button" class="primary">Lägg i varukorgen</button>${wishBtn()}`})}
    ${sec('descH',`${h2('Produktbeskrivning','descH')}<p>Hörlurarna har aktiv brusreducering, mjuka öronkuddar och lång batteritid.</p>
      <dl class="specs"><dt>Batteritid</dt><dd>30 timmar</dd><dt>Anslutning</dt><dd>Bluetooth</dd><dt>Vikt</dt><dd>250 gram</dd></dl>`)}
    ${sec('similarH',`${h2('Liknande produkter','similarH')}${cards([{img:'headphones2',name:'Hörlurar Lätt',price:'799 kr'},{img:'headphones1',name:'Hörlurar Studio',price:'999 kr'},{img:'headphones2',name:'Hörlurar Sport',price:'1 199 kr'}],{plainTitle:bad})}`)}
    ${sec('alsoH',`${h2('Andra köpte även','alsoH')}${cards([{img:'headphones2',name:'Hörlursfodral',price:'199 kr'},{img:'cable1',name:'Ljudkabel',price:'149 kr'}],{plainTitle:bad})}`)}`;}},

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
          <div id="lengthMenu" class="menu" hidden>${['0,5 meter','1 meter','2 meter','3 meter'].map(t=>`<button type="button">${t}</button>`).join('')}</div></div></div>`
      :`<div class="field"><label for="length">Välj längd</label><select id="length"><option>0,5 meter</option><option selected>1 meter</option><option>2 meter</option><option>3 meter</option></select></div>`;
    return `${product({imgKey:'cable1',alt:'Svart flätad USB-C-kabel som ligger hoprullad i en ögla.',title:'USB-C-kabel Flätad',price:'149 kr',
      desc:'Flätad kabel för laddning och dataöverföring.',fields:length,
      buy:`${stepper('qty-cable')}<button type="button" class="primary" id="addCable">Lägg i varukorgen</button>${wishBtn()}`})}
      ${v==='losning'?'<div id="cableStatus" class="sr" role="status" aria-live="polite" aria-atomic="true"></div>':''}
    ${similar([{img:'cable2',name:'USB-C-kabel Grön',price:'169 kr'},{img:'cable1',name:'USB-C-kabel Kort',price:'119 kr'},{img:'cable2',name:'USB-C-kabel Lång',price:'219 kr'}])}`;},
  init(v){
    const add=$('#addCable'),qty=$('#qty-cable');
    if(v==='problem'){
      const btn=$('#comboBtn'),menu=$('#lengthMenu');
      btn.addEventListener('click',()=>{menu.hidden=!menu.hidden;btn.setAttribute('aria-expanded',String(!menu.hidden))});
      $$('button',menu).forEach(b=>b.addEventListener('click',()=>{$('#comboValue').textContent=b.textContent;menu.hidden=true;btn.setAttribute('aria-expanded','false');btn.focus()}));
      add.addEventListener('click',()=>setCart(parseInt(qty.value,10)||1));
    } else {
      const sel=$('#length'),status=$('#cableStatus');
      add.addEventListener('click',()=>{
        const n=parseInt(qty.value,10)||1,sum=n*149;
        setCart(n);
        status.textContent='';
        setTimeout(()=>{status.textContent=`USB-C-kabel Flätad, ${sel.value}, ${n} ${n===1?'styck':'stycken'}, tillagd i varukorgen. Summa ${sum} kronor.`},250);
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
  if(sw) sw.addEventListener('click',()=>{(window.top||window).location.href=sw.dataset.href});
})();
