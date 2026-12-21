/* Згода на cookies. До згоди Google Analytics і Meta Pixel не завантажуються взагалі.
   ID задаються в src/build.py (GA, PIXEL). На localhost нічого не надсилається, лише запис у консоль. */
{const S=document.currentScript.dataset,KEY='sl_consent',DAYS=180,box=document.getElementById('zgoda'),set=box.querySelector('fieldset'),
[A,M]=box.querySelectorAll('input'),local=/^(localhost|127\.|\[::1\]|$)/.test(location.hostname);
const read=()=>{try{const c=JSON.parse(localStorage.getItem(KEY));return c&&Date.now()-c.t<DAYS*864e5?c:null}catch{return null}};
const add=src=>{if(local)return console.info('[zgoda] localhost, не завантажую:',src);const s=document.createElement('script');s.async=true;s.src=src;document.head.append(s)};
let ga=false,px=false;
function start(c){
  if(c.a&&S.ga&&!ga){ga=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
    const m=c.m?'granted':'denied';gtag('consent','default',{analytics_storage:'granted',ad_storage:m,ad_user_data:m,ad_personalization:m});
    gtag('js',new Date);gtag('config',S.ga);add('https://www.googletagmanager.com/gtag/js?id='+S.ga)}
  if(c.m&&S.pixel&&!px){px=true;const n=window.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    window._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];
    fbq('set','autoConfig',false,S.pixel);/* без автоматичного збору кнопок і тексту сторінки */
    fbq('init',S.pixel);fbq('track','PageView');add('https://connect.facebook.net/en_US/fbevents.js')}}
function wipe(re){const p=location.hostname.split('.');document.cookie.split(';').map(c=>c.split('=')[0].trim()).filter(n=>re.test(n)).forEach(n=>{
  document.cookie=n+'=;max-age=0;path=/';for(let i=0;i<p.length-1;i++)document.cookie=`${n}=;max-age=0;path=/;domain=.${p.slice(i).join('.')}`})}
const show=(on,more)=>{box.hidden=!on;set.hidden=!more;box.classList.toggle('more',!!more);document.documentElement.classList.toggle('zg',on)};
function save(a,m){const old=read();try{localStorage.setItem(KEY,JSON.stringify({a,m,t:Date.now()}))}catch{}
  show(false);if(!a)wipe(/^_ga|^_gid/);if(!m)wipe(/^_fb|^_gcl/);
  if(old&&(old.a!==a||old.m!==m)&&(ga||px))location.reload();else start({a,m})}
box.addEventListener('click',e=>{const d=e.target.dataset.z;if(d==='nie')save(false,false);if(d==='tak')save(true,true);if(d==='zapisz')save(A.checked,M.checked);
  if(d==='wybor'){show(true,true);A.focus()}});
document.querySelectorAll('[data-zgoda]').forEach(b=>b.addEventListener('click',()=>{const c=read()||{};A.checked=!!c.a;M.checked=!!c.m;show(true,true);A.focus()}));
document.addEventListener('click',e=>{if(e.target.closest('a.booksy')){if(ga)gtag('event','booksy_click');if(px)fbq('trackCustom','BooksyClick')}});
const c=read();if(c)start(c);else if(S.ga||S.pixel||local)show(true)}
