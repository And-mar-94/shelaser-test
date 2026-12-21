const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
if(document.body.classList.contains('home'))history.scrollRestoration='manual';
{let y=0;const on=new Set,o=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?on.add(e.target):on.delete(e.target));$('.dock').classList.toggle('off',on.size>0)},{threshold:.6});
$$('.book,.ht .go,.kon .go').forEach(b=>o.observe(b));
const hd=$('header');addEventListener('scroll',()=>{hd.classList.toggle('solid',scrollY>24);if(Math.abs(scrollY-y)>8){hd.classList.toggle('up',scrollY>y&&scrollY>160);y=scrollY}},{passive:true})}
const loadImg=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});

{const m=$('.mb'),h=$('header');if(m){const set=o=>{h.classList.toggle('open',o);m.setAttribute('aria-expanded',o);document.documentElement.classList.toggle('lock',o)};
m.addEventListener('click',()=>set(!h.classList.contains('open')));addEventListener('keydown',e=>{if(e.key==='Escape'&&h.classList.contains('open')){set(false);m.focus()}});
$$('header .menu a').forEach(a=>a.addEventListener('click',()=>set(false)));matchMedia('(min-width:1000px)').addEventListener('change',()=>set(false))}}

/* Відео на першому екрані зон: лише після load, без reduced-motion і saveData; є кнопка паузи */
$$('.ruch video').forEach(v=>{if(still||navigator.connection?.saveData)return;const b=v.nextElementSibling,l=()=>{const s=v.paused;b.classList.toggle('stop',s);b.setAttribute('aria-label',s?b.dataset.b:b.dataset.a)};let off=false;
const go=()=>{v.src=innerWidth<=760?v.dataset.src.replace('.mp4','-m.mp4'):v.dataset.src;v.addEventListener('playing',()=>{v.classList.add('on');b.hidden=false;l()});v.addEventListener('pause',l);b.addEventListener('click',()=>{off=!v.paused;off?v.pause():v.play()});
new IntersectionObserver(([e])=>{e.isIntersecting?off||v.play().catch(()=>{}):v.pause()}).observe(v)};
document.readyState==='complete'?go():addEventListener('load',go)});
