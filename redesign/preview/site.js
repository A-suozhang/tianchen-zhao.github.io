const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const root=document.documentElement
const store=(k,v)=>{try{localStorage.setItem(k,v)}catch{}}

// theme
const theme=$('#theme'), moon=theme.innerHTML
const sun='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>'
function setTheme(dark){
 root.dataset.theme=dark?'dark':'light'
 theme.innerHTML=dark?sun:moon
 theme.title=theme.ariaLabel=dark?'Switch to light mode':'Switch to dark mode'
}
setTheme(root.dataset.theme==='dark')
theme.onclick=()=>{setTheme(root.dataset.theme!=='dark');store('tz-theme',root.dataset.theme)}

// language
function setLang(l){
 root.dataset.lang=l; root.lang=l==='zh'?'zh-CN':'en'
 document.title=l==='zh'?'赵天辰 · Tianchen Zhao':'Tianchen Zhao · 赵天辰'
 for(const b of all('[data-lang]:not(html)'))b.setAttribute('aria-pressed',b.dataset.lang===l)
}
setLang(root.dataset.lang==='zh'?'zh':'en')
for(const b of all('.lang button')) b.onclick=()=>{setLang(b.dataset.lang);store('tz-lang',b.dataset.lang)}

// expanders: earlier news, all photos
for(const t of all('.toggle')) t.onclick=()=>{
 const open=t.getAttribute('aria-expanded')!=='true'
 t.setAttribute('aria-expanded',open)
 for(const el of all('#'+t.dataset.target+' .rows, #'+t.dataset.target+' .photos, #'+t.dataset.target+' .pubs')) el.classList.toggle('open',open)
}

// shell prompt: cwd follows the section in view
const bar=$('.bar'), cwd=$('.prompt .cwd')
if(!document.body.classList.contains('beyond')){
 const links=all('.bar nav>a[data-sec]')
 const onScroll=()=>{
  bar.classList.toggle('scrolled',scrollY>8)
  const secs=all('main>section[id]').filter(s=>s.offsetParent)
  let cur=''
  for(const s of secs) if(s.getBoundingClientRect().top<120) cur=s.id
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-2&&secs.length) cur=secs[secs.length-1].id
  const egg=document.body.classList.contains('egg')
  cwd.textContent=(egg?'~/.beyond':'~')+(cur?'/'+cur:'')
  for(const l of links) l.setAttribute('aria-current',l.dataset.sec===cur)
 }
 addEventListener('scroll',onScroll,{passive:true});onScroll();window.tzScroll=onScroll
}

// lightbox
const shots=all('[data-photo] img:not(.back)'), dialog=$('dialog')
if(dialog){
let index=0
function show(i){
 index=(i+shots.length)%shots.length
 const {src,alt}=shots[index]
 $('dialog img').src=src;$('dialog img').alt=alt
 $('dialog figcaption').textContent=alt+'  ·  '+(index+1)+' / '+shots.length
}
for(const p of all('[data-photo]:not(.portrait)')) p.onclick=()=>{show(+p.dataset.photo);dialog.showModal()}
// portrait: single click enlarges, double click flips into the easter egg
const portrait=$('.idcard .portrait')
if(portrait){let t=null
 portrait.onclick=()=>{if(t){clearTimeout(t);t=null;toggleEgg();return}
  t=setTimeout(()=>{t=null;if(!document.body.classList.contains('egg')){show(0);dialog.showModal()}},280)}
}
$('.prev').onclick=()=>show(index-1)
$('.next').onclick=()=>show(index+1)
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onkeydown=e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)}
}

// easter egg mode (#beyond): flip the card, swap the page, keep a way back
// the card must sit exactly where it sits on the home page, in both axes, at every width:
// measure its home position (toggle the class within one frame, nothing paints), then offset
const card=$('.idcard')
function pin(){
 if(!card)return; const b=document.body
 card.style.left=card.style.top=''
 if(!b.classList.contains('egg'))return
 b.classList.remove('egg');const h=card.getBoundingClientRect()
 b.classList.add('egg');const e=card.getBoundingClientRect()
 card.style.left=(h.left-e.left)+'px';card.style.top=(h.top-e.top)+'px'
}
addEventListener('resize',pin)
new MutationObserver(pin).observe(root,{attributes:true,attributeFilter:['data-lang','data-theme','data-style']})
document.fonts&&document.fonts.ready.then(pin)
function setEgg(on,{push=true,instant=false}={}){
 const b=document.body; if(b.classList.contains('egg')===on)return
 const main=$('main')
 if(instant)b.classList.add('noanim')
 card&&card.classList.toggle('flipped',on)
 if(push)history.pushState(null,'',on?'#beyond':location.pathname+location.search)
 const swap=()=>{
  b.classList.toggle('egg',on);pin()
  main.classList.remove('swap');void main.offsetWidth;if(!instant)main.classList.add('swap')
  const intro=$('.intro');if(intro&&scrollY>intro.offsetTop)scrollTo({top:0,behavior:instant?'auto':'smooth'})
  document.title=on?'A-suozhang · Beyond research':(root.dataset.lang==='zh'?'赵天辰 · Tianchen Zhao':'Tianchen Zhao · 赵天辰')
  window.tzScroll&&window.tzScroll()
 }
 // swap the page while the card is edge-on
 if(instant){swap();requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.remove('noanim')))}
 else if(matchMedia('(prefers-reduced-motion: reduce)').matches)swap()
 else setTimeout(swap,380)
}
function toggleEgg(){setEgg(!document.body.classList.contains('egg'))}
for(const el of all('[data-egg]'))el.onclick=()=>setEgg(el.dataset.egg==='on')
addEventListener('popstate',()=>setEgg(location.hash==='#beyond',{push:false}))
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('egg')&&!(dialog&&dialog.open))setEgg(false)})
if(location.hash==='#beyond')setEgg(true,{push:false,instant:true})

