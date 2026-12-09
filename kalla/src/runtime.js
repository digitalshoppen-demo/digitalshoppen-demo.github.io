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
  if(sw) sw.addEventListener('click',()=>{location.href=sw.dataset.href});
  /* Fokus på "Hoppa till huvudinnehåll" när sidan laddats */
  $('.skip').focus();
})();
