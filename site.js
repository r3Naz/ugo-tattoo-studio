document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ab=$('.abre'),me=$('#menu');
const menu=o=>{me.classList.toggle('on',o);ab.setAttribute('aria-expanded',o)};
ab.addEventListener('click',()=>menu(!me.classList.contains('on')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&me.classList.contains('on')){menu(false);ab.focus()}});
$$('[data-compara]').forEach(c=>{const i=$('input',c);i.addEventListener('input',()=>c.style.setProperty('--p',i.value+'%'))});
$$('.filtros button').forEach(b=>b.addEventListener('click',()=>{$$('.filtros button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.galeria figure').forEach(f=>f.hidden=!!b.dataset.f&&f.dataset.t!==b.dataset.f)}));
const cx=$('.caixa');
$$('.amplia').forEach(b=>b.addEventListener('click',()=>{if(!cx){location.href='trabalhos.html';return}const i=$('img',cx);i.src=b.dataset.img;i.alt=$('img',b).alt;cx.showModal()}));
if(cx)cx.addEventListener('click',e=>{if(e.target===cx||e.target.matches('.fecha'))cx.close()});
const mp=$('[data-mapa]');
if(mp)mp.addEventListener('click',()=>{const f=document.createElement('iframe');f.src=mp.dataset.mapa;f.title='Mapa do estúdio';mp.parentNode.replaceChildren(f)});
const fo=$('#pedido');
if(fo){const v=k=>$('#'+k).value.trim(),s=new URLSearchParams(location.search).get('s');
if(s&&$$('#s option').some(o=>o.value===s))$('#s').value=s;
fo.addEventListener('submit',e=>{e.preventDefault();const t=$('#i'),ok=v('i').length>3;$('#e').hidden=ok;t.setAttribute('aria-invalid',!ok);if(!ok){t.focus();return}
const m=['Olá Hugo! '+(v('n')?'Sou '+v('n')+'. ':'')+'Queria pedir um orçamento.','Procuro: '+$('#s').selectedOptions[0].text,'Ideia: '+v('i'),v('z')&&'Zona: '+v('z'),v('t')&&'Tamanho: '+v('t')].filter(Boolean).join('\n');
location.href=e.submitter&&e.submitter.value==='sms'?'sms:+351912854271?&body='+encodeURIComponent(m):'https://wa.me/351912854271?text='+encodeURIComponent(m)})}
