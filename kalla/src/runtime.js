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
