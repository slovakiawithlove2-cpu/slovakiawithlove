{
const r=document.getElementById('root');
const night=on=>{r.classList.toggle('t-day',!on);r.classList.toggle('t-night',on)};
// keep day/night while moving between pages in this tab
try{if(sessionStorage.getItem('swl-night')==='1')night(true)}catch(_){}
document.getElementById('tg').addEventListener('click',()=>{const on=r.classList.contains('t-day');night(on);try{sessionStorage.setItem('swl-night',on?'1':'0')}catch(_){}});
const fl=document.getElementById('float'),bg=document.getElementById('burger');
const setM=o=>{fl.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu')};
bg.addEventListener('click',()=>setM(!fl.classList.contains('open')));
document.querySelectorAll('#mnav a').forEach(a=>a.addEventListener('click',()=>setM(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setM(false)});
// show the hamburger only when the links no longer fit
const pl=fl.querySelector('.pill'),nl=fl.querySelector('.nav.l'),nr=fl.querySelector('.nav.r');
const fit=()=>{fl.classList.remove('compact');const over=nl.scrollWidth>nl.clientWidth+1||nr.scrollWidth>nr.clientWidth+1;fl.classList.toggle('compact',over);if(!over)setM(false)};
addEventListener('resize',fit);fit();if(document.fonts)document.fonts.ready.then(fit);
// show only the matching store badge on phones
const ua=navigator.userAgent;const os=/iPhone|iPad|iPod/.test(ua)?'ios':/Android/.test(ua)?'android':'';
if(os)document.querySelectorAll('.badge').forEach(b=>{if(b.dataset.os!==os)b.hidden=true});
const f=document.getElementById('f');
if(f){const fn=document.getElementById('fn'),sb=f.querySelector('.send');
const q=new URLSearchParams(location.search);if(q.has('sent'))fn.textContent=q.get('sent')==='1'?'Thank you, your message is on its way. We\'ll get back to you soon.':'Sorry, something went wrong. Please email us at hello@slovakiawithlove.com.';
f.addEventListener('submit',async e=>{e.preventDefault();sb.disabled=true;fn.textContent='Sending…';
try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{'Accept':'application/json'}});let j={};try{j=await r.json()}catch(_){}
if(r.ok){f.reset();fn.textContent='Thank you, your message is on its way. We\'ll get back to you soon.'}else fn.textContent='Sorry, something went wrong. Please email us at hello@slovakiawithlove.com.'}
catch(_){fn.textContent='Sorry, something went wrong. Please email us at hello@slovakiawithlove.com.'}sb.disabled=false});}
}
(function(){
var K='swl-consent',ck=document.getElementById('ck');
function get(){try{return localStorage.getItem(K)}catch(e){return null}}
function lift(){var t=document.getElementById('totop');if(t)t.style.bottom=ck.classList.contains('show')&&ck.getBoundingClientRect().right+12>t.getBoundingClientRect().left?(ck.offsetHeight+parseFloat(getComputedStyle(ck).bottom)+12)+'px':''}
function show(){ck.hidden=false;requestAnimationFrame(function(){ck.classList.add('show');lift()})}
function hide(){ck.classList.remove('show');lift();setTimeout(function(){ck.hidden=true},400)}
var GA='G-KF775FSXRM',gaOn=false;
function loadGA(){if(gaOn||!/^G-[A-Z0-9]+$/.test(GA))return;gaOn=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA);var sc=document.createElement('script');sc.async=true;sc.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.appendChild(sc)}
function dropGA(){window['ga-disable-'+GA]=true;var h=location.hostname.split('.').slice(-2).join('.');document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(/^_ga/.test(n)){['','; domain=.'+h,'; domain='+location.hostname].forEach(function(d){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d})}})}
ck.addEventListener('click',function(e){var v=e.target.getAttribute('data-v');if(!v)return;try{localStorage.setItem(K,v)}catch(x){}hide();
if(v==='yes')loadGA();else if(gaOn){dropGA();location.reload()}else dropGA()});
document.getElementById('ckopen').addEventListener('click',show);
if(get()==='yes')loadGA();else if(!get())setTimeout(show,2600);
var tt=document.getElementById('totop');addEventListener('resize',lift);
var onS=function(){tt.classList.toggle('show',scrollY>900)};addEventListener('scroll',onS,{passive:true});onS();
tt.addEventListener('click',function(){scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
var hl=function(c,on){document.querySelectorAll('[data-c="'+c+'"]').forEach(function(n){n.classList.toggle('hl',on)})};
document.querySelectorAll('.cities li,.city[data-c]').forEach(function(n){var c=n.getAttribute('data-c');n.addEventListener('mouseenter',function(){hl(c,true)});n.addEventListener('mouseleave',function(){hl(c,false)})});
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.remove('js');return}
// split headings into words for the reveal
function split(el){Array.prototype.slice.call(el.childNodes).forEach(function(n){if(n.nodeType===3){var fr=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;if(/^\s+$/.test(t)){fr.appendChild(document.createTextNode(t));return}var o=document.createElement('span');o.className='w';var i=document.createElement('span');i.textContent=t;o.appendChild(i);fr.appendChild(o)});n.parentNode.replaceChild(fr,n)}else if(n.nodeType===1&&!n.classList.contains('eyebrow'))split(n)})}
var heads=document.querySelectorAll('.split');
heads.forEach(function(h){split(h);h.querySelectorAll('.w>span').forEach(function(s,i){s.style.transitionDelay=(i*80)+'ms'})});
var h1=document.getElementById('h1');setTimeout(function(){h1.classList.add('in')},250);
var els=document.querySelectorAll('.sec .eyebrow,.band-in,.intro,.copy>p,.sig,.fam,.trio figure,.tiles article,.stats>div,.hikes .acts,.dl,.badges,.hikes figure,.vid,.watch .tl,.map-fig,.cities li,.map-note,#f,.soc,footer .meta,.gcards a,.faq details,.g-body>*');
els.forEach(function(e){e.classList.add('rv');var i=Array.prototype.indexOf.call(e.parentNode.children,e);e.style.transitionDelay=Math.min(i,6)*90+'ms'});
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;var t=x.target;io.unobserve(t);t.classList.add('in');if(t.classList.contains('rv')&&!t.classList.contains('split'))setTimeout(function(){t.classList.remove('rv','in');t.style.transitionDelay=''},1800)})},{rootMargin:'0px 0px -8% 0px',threshold:.12});
els.forEach(function(e){io.observe(e)});heads.forEach(function(h){if(h!==h1)io.observe(h)});
})();

// hero background video: the photo comes first, then the video plays while it downloads, as soon as the browser has enough of it to run without stalling.
// the photo stays for reduced motion, data saver, very slow connections or if the video fails
(function(){
var v=document.getElementById('hv'),b=document.getElementById('hvb');if(!v||!b)return;
var hero=v.parentNode,img=hero.querySelector('img'),rm=matchMedia('(prefers-reduced-motion: reduce)'),n=navigator.connection||{},stopped=false,seen=true,ready=false,shown=false,asked=false,settled=false,whole=false,timer=0,root=document.getElementById('root');
if(n.saveData||/2g$/.test(n.effectiveType||''))return;
function url(){return v.getAttribute(matchMedia('(max-width:760px) and (orientation:portrait)').matches?'data-tall':'data-wide')}
function play(){if(!ready||stopped||!seen||rm.matches||document.hidden)return;var p=v.play();if(p&&p.catch)p.catch(function(){})}
function go(){clearTimeout(timer);ready=true;play()}
function start(){if(rm.matches||asked||!settled||!seen)return;asked=true;v.muted=true;v.preload='auto';v.src=url();v.load()}
// scrolling on before it has started drops the download, so the photos further down get the whole connection; it starts again back at the top
function drop(){if(!asked||shown||whole)return;clearTimeout(timer);asked=ready=false;v.removeAttribute('src');v.load()}
v.addEventListener('canplaythrough',go);
// iPhones only buffer once asked to play, so don't wait for them to report that they are ready
v.addEventListener('loadedmetadata',function(){clearTimeout(timer);if(!ready)timer=setTimeout(go,2500)});
v.addEventListener('suspend',function(){if(!ready&&v.readyState>0)go()});
v.addEventListener('playing',function(){shown=true;hero.classList.add('playing');root.classList.add('calm');b.hidden=false});
v.addEventListener('pause',function(){root.classList.remove('calm')});
// if playing while downloading isn't possible, fetch the whole file once instead
v.addEventListener('error',function(){hero.classList.remove('playing');b.hidden=true;if(!asked||whole||!v.getAttribute('src'))return;whole=true;ready=false;
fetch(url()).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(f){v.src=URL.createObjectURL(f);v.load()}).catch(function(){})});
b.addEventListener('click',function(){stopped=!stopped;b.classList.toggle('off',stopped);b.setAttribute('aria-label',stopped?'Play background video':'Pause background video');if(stopped)v.pause();else play()});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;if(seen){play();start()}else{v.pause();drop()}}).observe(hero);
document.addEventListener('visibilitychange',function(){if(document.hidden)v.pause();else play()});
var ch=function(){if(rm.matches){v.pause();hero.classList.remove('playing');b.hidden=true}else if(asked)play();else start()};
if(rm.addEventListener)rm.addEventListener('change',ch);
// begin as soon as the hero photo is in, without waiting for the rest of the page
function soon(){if(!settled){settled=true;start()}}
if(img&&img.complete&&img.naturalWidth)soon();else{if(img)img.addEventListener('load',soon);addEventListener('load',soon)}
})();

// YouTube: only a picture until someone presses play, so nothing is loaded from YouTube and no cookies are set before that
(function(){
var y=document.getElementById('yt');if(!y)return;
y.firstElementChild.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();
var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+y.getAttribute('data-yt')+'?autoplay=1&rel=0&playsinline=1';f.title='Winter hike to Zbojnícka chata, High Tatras, Slovakia';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
y.classList.add('on');y.replaceChildren(f);f.focus()});
})();
