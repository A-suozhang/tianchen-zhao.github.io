const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
const url='http://127.0.0.1:4377/'
;(async()=>{
const browser=await chromium.launch({channel:'chrome',args:['--disable-gpu','--no-proxy-server']})
try{
const p=await browser.newPage({reducedMotion:'reduce',viewport:{width:1440,height:1000},colorScheme:'light'})
p.setDefaultTimeout(5000)
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
await p.goto(url)
await p.evaluate(()=>localStorage.removeItem('tz-theme'));await p.reload()
const ready=()=>p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode().catch(()=>0)}))})
await ready()
assert(await p.evaluate(()=>document.documentElement.dataset.style==='source'&&document.fonts.check('600 40px "Source Serif 4"')&&document.fonts.check('14px Inter')),'webfonts')
await p.screenshot({path:'desktop.png'})
await p.screenshot({path:'full.png',fullPage:true})
for(const width of [1440,1280,1120,1080,992,860,768,720,699,580,475,430,390,375,360,320]){
 await p.setViewportSize({width,height:844})
 assert.equal(await p.locator('.cluster:visible').count(),3,'clusters '+width);assert.equal(await p.locator('.illus:visible').count(),3)
 assert.equal(await p.locator('.key li:visible').count(),5)
 for(const open of [true,false]){
  await p.click('#pubs .toggle')
  assert.equal(await p.locator('.pubs article:visible').count(),open?13:0,'pubs '+width)
  assert.equal(await p.locator('.pubs .cite:visible').count(),open?11:0)
  const [sw,iw]=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth])
  assert(sw<=iw,'overflow at '+width)
 }
 if(width===390){await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:'mobile.png'})}
}
await p.setViewportSize({width:1440,height:1000})
await p.evaluate(()=>document.querySelector('#news').scrollIntoView());await p.waitForTimeout(100)
assert(await p.isVisible('.bar .mark'));await p.waitForTimeout(100);assert.equal(await p.textContent('.prompt .cwd'),'~/news');assert.equal(await p.getAttribute('a[data-sec=news]','aria-current'),'true')
// news + photos expanders
assert.equal(await p.locator('#news li:visible').count(),5)
await p.click('#news .toggle');assert.equal(await p.locator('#news li:visible').count(),14);await p.click('#news .toggle')
// language switch: every visible text node is in one language, persists across reload
const leak=()=>p.evaluate(()=>{const l=document.documentElement.dataset.lang,o=l==='zh'?'.en':'.zh';return [...document.querySelectorAll(o)].filter(e=>e.offsetParent!==null).length})
assert.equal(await leak(),0)
await p.click('.lang [data-lang=zh]')
assert.equal(await p.getAttribute('html','lang'),'zh-CN');assert.equal(await leak(),0)
assert((await p.innerText('#research h2')).includes('研究'))
await p.reload();await ready();assert.equal(await p.getAttribute('html','data-lang'),'zh')
await p.click('#pubs .toggle');assert.equal(await p.locator('.pubs article:visible').count(),13);assert.equal(await leak(),0);await p.click('#pubs .toggle')
await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:'desktop-zh.png'})
await p.setViewportSize({width:390,height:844});await p.screenshot({path:'mobile-zh.png'})
for(const w of [320,360]){await p.setViewportSize({width:w,height:844});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'zh overflow '+w)}
await p.setViewportSize({width:1440,height:1000})
await p.click('.lang [data-lang=en]');assert.equal(await p.getAttribute('html','data-lang'),'en')
assert.equal(await p.locator('.photos button:visible').count(),8)
await p.click('#photos .toggle');assert.equal(await p.locator('.photos button:visible').count(),13)
// lightbox
await p.click('[data-photo="1"]')
await p.keyboard.press('ArrowRight');assert((await p.innerText('dialog figcaption')).includes('ITIV'))
await p.click('.next');await p.click('.prev');await p.keyboard.press('Escape')
assert(!(await p.isVisible('dialog')))
await p.click('#photos .toggle')
// theme persistence
for(const width of [390,1440]){
 await p.setViewportSize({width,height:920});await p.evaluate(()=>scrollTo(0,0))
 await p.click('#theme');assert.equal(await p.getAttribute('html','data-theme'),'dark')
 await p.reload();await ready();assert.equal(await p.getAttribute('html','data-theme'),'dark')
 await p.screenshot({path:'dark'+width+'.png'})
 await p.click('#theme');assert.equal(await p.getAttribute('html','data-theme'),'light')
}
for(const u of await p.locator('a[href$=".pdf"]').evaluateAll(as=>[...new Set(as.map(a=>a.href))])){
 const r=await p.request.get(u);assert(r.ok());assert.equal((await r.body()).subarray(0,5).toString(),'%PDF-')
}
await p.setViewportSize({width:1440,height:900});await p.goto(url);await ready()
// single click on the portrait still enlarges it
await p.click('.idcard .portrait');await p.waitForTimeout(450);assert(await p.isVisible('dialog'));await p.keyboard.press('Escape')
// double click flips the card into the easter egg
await p.dblclick('.idcard .portrait');await p.waitForTimeout(1000)
assert(await p.evaluate(()=>document.body.classList.contains('egg')));assert(p.url().endsWith('#beyond'));assert(!(await p.isVisible('dialog')))
assert(await p.isVisible('#marvis'));assert(!(await p.isVisible('#research')));assert(await p.isVisible('.backbtn'))
assert.equal(await leak(),0);assert.equal(await p.locator('section.egg-only img').count(),5)
for(const i of await p.locator('section.egg-only img').evaluateAll(a=>a.map(x=>x.src))){assert((await p.request.get(i)).ok(),i)}
assert((await p.request.fetch(url+'assets/beyond/marvis.mp4',{method:'HEAD'})).ok())
await p.click('.lang [data-lang=zh]');assert.equal(await leak(),0)
for(const w of [320,390,1440]){await p.setViewportSize({width:w,height:844});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'egg overflow '+w)}
await p.setViewportSize({width:1440,height:900});await p.screenshot({path:'beyond-zh.png',fullPage:true});await p.click('.lang [data-lang=en]')
// back button and browser back both return home
await p.click('.backbtn');await p.waitForTimeout(900)
assert(!(await p.evaluate(()=>document.body.classList.contains('egg'))));assert(await p.isVisible('#research'))
await p.dblclick('.idcard .portrait');await p.waitForTimeout(900);await p.goBack();await p.waitForTimeout(600)
assert(!(await p.evaluate(()=>document.body.classList.contains('egg'))))
// the old URL lands in egg mode
await p.goto(url+'beyond.html');await p.waitForURL(/#beyond$/);await ready();await p.waitForTimeout(300)
assert(await p.evaluate(()=>document.body.classList.contains('egg')))
assert.deepEqual(errors,[])
console.log('PASS 16 widths, 3 research clusters with illustrations, 13 publications (11 citations) behind the expander, double-click portrait egg (flip, back, #beyond), EN/中文 switch + persistence, news/photo expanders, lightbox, theme persistence, PDFs, webfonts')
}finally{await browser.close()}
})()
