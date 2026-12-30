// Shared by the reading pages. Loaded first, so the page never flashes the wrong brightness.
const ROOT=document.documentElement,BETA=/\/beta\//.test(location.pathname),read=()=>{try{return JSON.parse(localStorage.getItem('castle-comfort')||'{}')}catch{return {}}},device=matchMedia('(prefers-color-scheme:dark)');
const isNight=()=>{const n=read().night;return n==='night'||n==='auto'&&device.matches};const show=()=>{ROOT.classList.toggle('night',isNight());const b=document.getElementById('night');if(b)b.textContent=isNight()?'Switch to day':'Switch to night'};
show();if(BETA)ROOT.classList.add('beta');device.addEventListener('change',show);addEventListener('storage',show);
// An old link with a place or a code in it, or the installed app, goes straight to the game.
const HOME=/\/(index\.html)?$/.test(location.pathname);
if(HOME&&(/[?&]place=/.test(location.search)||/^#[0-9A-Za-z]{4}-[0-9A-Za-z]{4}$/.test(location.hash)))location.replace('play.html'+location.search+location.hash);
// Up to v0.36 the game itself was at this address. Anyone who pressed Update there lands here by a reload, and wants the game.
else if(HOME&&(()=>{try{const old=performance.getEntriesByType('navigation')[0]?.type==='reload'&&!sessionStorage.getItem('lab-home');sessionStorage.setItem('lab-home','1');return old}catch{return false}})())location.replace('play.html');
else if(HOME&&!document.referrer&&(navigator.standalone===true||matchMedia('(display-mode:standalone)').matches))location.replace('play.html');
addEventListener('DOMContentLoaded',()=>{show();
 const b=document.getElementById('night');if(b)b.onclick=()=>{const c=read();c.night=isNight()?'day':'night';try{localStorage.setItem('castle-comfort',JSON.stringify(c))}catch{}show()};
 for(const e of document.querySelectorAll('[data-beta]'))e.hidden=(e.dataset.beta==='yes')!==BETA;
 const f=document.getElementById('join');if(f)f.onsubmit=e=>{e.preventDefault();const v=f.code.value.toUpperCase().replace(/[^0-9A-Z]/g,''),n=document.getElementById('joinNote');if(v.length!==8){n.textContent='A code has 8 letters and numbers, like ABCD-2345.';f.code.focus();return}location.href='play.html#'+v.slice(0,4)+'-'+v.slice(4)};
 fetch('version.txt',{cache:'no-store'}).then(r=>r.ok?r.text():'').then(v=>{const o=document.getElementById('version');if(o&&/^v\d/.test(v))o.textContent=v.trim()}).catch(()=>{});
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})});
