const root=document.documentElement
const getPref=k=>{try{return localStorage.getItem('ly-'+k)}catch{return null}}
const savePref=(k,v)=>{try{localStorage.setItem('ly-'+k,v)}catch{}}
const medals=[['นักแยกขยะ','เก็บ 6 จาก 8 ดาว',8],['รอบรู้เรื่องโลก','ตอบถูก 8 จาก 10 ข้อ',6],['ผู้พิทักษ์โลก','ทำครบ 7 ภารกิจ',9],['วงล้อทอง','ถูก 5 จาก 6 ข้อ',13],['ตาไว','จับคู่ครบ 6 คู่',14],['นักอ่าน','เปิดอ่านครบทุกหน้า',16]]
document.body.insertAdjacentHTML('beforeend',`
<div id="readline"></div><div id="breeze" aria-hidden="true">${['5%','95%','2%','97%'].map((left,i)=>`<span style="left:${left};animation-delay:-${i*4}s">${icon(1)}</span>`).join('')}</div>
<button id="buddy" aria-controls="tools" aria-expanded="false" aria-label="เปิดผู้ช่วยน้องโลกยิ้ม" title="น้องโลกยิ้ม • เครื่องมือ"><span class="brand"><b>◡</b></span></button>
<aside id="tools" hidden aria-label="น้องโลกยิ้ม">
<div class="toolhead">น้องโลกยิ้ม<button aria-label="ปิด" id="dismiss">×</button></div>
<div class="switches"><button id="theme"></button><button id="speak">🔊 อ่านหน้านี้</button><button id="fx"></button></div>
<div id="voiceStatus" role="status"></div>
<form id="ask"><label for="thing">มีอะไรให้ช่วยแยกไหม?</label><div><input id="thing" placeholder="เช่น ขวด ถ่าน กล่อง" required><button>ค้นหา</button></div></form>
<div id="reply" aria-live="polite"></div>
<h3 id="count"></h3><div id="medals"></div></aside>
<div role="status" id="prize"></div>`)
const panel=$('#tools'),buddy=$('#buddy')
function showTools(open){
 panel.hidden=!open
 buddy.setAttribute('aria-expanded',open)
 if(open)$('#dismiss').focus({preventScroll:true})
 else buddy.focus({preventScroll:true})
}
buddy.onclick=()=>showTools(panel.hidden)
$('#dismiss').onclick=()=>showTools(false)
document.addEventListener('keydown',e=>{if(!panel.hidden&&e.key==='Escape')showTools(false)})
document.addEventListener('click',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!buddy.contains(e.target))panel.hidden=true;buddy.setAttribute('aria-expanded',!panel.hidden)})
$('#ask').onsubmit=e=>{
 e.preventDefault()
 const term=$('#thing').value.trim().toLowerCase()
 const hits=items.filter(x=>term&&(x[1].toLowerCase().includes(term)||term.includes(x[1])))
 $('#reply').innerHTML=(hits.length?hits.map(([emoji,name,b,h])=>`<p>${emoji} ${name} · ขยะ${bins[b]}<br>${h}</p>`).join(''):'ยังไม่พบ ลองค้นด้วยชื่อสั้น ๆ เช่น กระดาษ')+'<a href="guide.html">ดูรายการทั้งหมด →</a>'
}
function theme(on){
 root.classList.toggle('night',on)
 $('#theme').textContent=on?'☀️ โหมดสว่าง':'🌙 โหมดมืด'
}
theme(getPref('dark')==='1')
$('#theme').onclick=()=>{const on=!root.classList.contains('night');theme(on);savePref('dark',+on)}
let quiet=matchMedia('(prefers-reduced-motion:reduce)').matches||getPref('quiet')==='1'
function motion(){root.classList.toggle('still',quiet);$('#fx').textContent=quiet?'✨ เปิดลูกเล่น':'✨ ปิดลูกเล่น'}
motion()
$('#fx').onclick=()=>{quiet=!quiet;motion();savePref('quiet',+quiet)}
const voice=window.speechSynthesis,readButton=$('#speak')
let run=0,reading=false
function stopVoice(){
 run++;reading=false;voice?.cancel();readButton.textContent='🔊 อ่านหน้านี้'
}
readButton.onclick=()=>{
 $('#voiceStatus').textContent=''
 if(reading)return stopVoice()
 if(!voice){$('#voiceStatus').textContent='เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียง';return}
 const text=window.getSelection().toString().trim()||$('main').innerText
 const lines=text.split(/\n+/).flatMap(t=>t.match(/.{1,135}(?:\s|$)|.{1,135}/gu)||[])
 const id=++run
 reading=true;readButton.textContent='⏹ หยุดอ่าน'
 function next(){
  if(run!==id)return
  if(!lines.length)return stopVoice()
  const u=new SpeechSynthesisUtterance(lines.shift())
  u.lang='th-TH';u.rate=.94
  const th=voice.getVoices().find(v=>/^th/i.test(v.lang))
  if(th)u.voice=th
  u.onend=next;u.onerror=()=>{if(run===id){stopVoice();$('#voiceStatus').textContent='อ่านไม่ได้ กรุณาตรวจสอบเสียงภาษาไทยในอุปกรณ์'}}
  voice.speak(u)
 }
 next()
}
window.addEventListener('pagehide',()=>{if(reading)stopVoice()})
function medalsView(){
 $('#count').textContent='เหรียญของฉัน · '+medals.filter((_,i)=>getPref('win'+i)).length+'/'+medals.length
 $('#medals').innerHTML=medals.map(([name,goal,index],i)=>`<a href="${url(index)}">${getPref('win'+i)?'🏅':'🔒'} ${name}<span>${goal}</span></a>`).join('')
}
let prizeTimer
function earn(i){
 savePref('win'+i,1);medalsView();celebrate(65)
 $('#prize').textContent='🏅 '+medals[i][0]+' · สำเร็จแล้ว!'
 clearTimeout(prizeTimer);prizeTimer=setTimeout(()=>$('#prize').textContent='',3100)
}
if(p===9&&area.querySelector('progress').value===7)savePref('win2',1)
medalsView()
function particle(x,y,symbol,dx,dy,ms){
 const dot=document.createElement('span')
 dot.className='spark';dot.setAttribute('aria-hidden','true');dot.textContent=symbol
 dot.style.left=x+'px';dot.style.top=y+'px'
 document.body.append(dot)
 dot.animate([{transform:'scale(1)'},{transform:`translate(${dx}px,${dy}px) rotate(220deg) scale(.4)`,opacity:0}],{duration:ms,easing:'ease-out'}).onfinish=()=>dot.remove()
}
function celebrate(n){
 if(quiet)return
 for(let i=0;i<n;i++)particle(Math.random()*innerWidth,-20,['✦','🍃','🟡','🎉'][i%4],Math.random()*180-90,innerHeight+80,1200+Math.random()*1400)
}
let last=0
document.addEventListener('pointermove',e=>{
 if(quiet||e.pointerType!=='mouse'||e.buttons||performance.now()-last<95)return
 last=performance.now();particle(e.clientX+9,e.clientY+9,Math.random()<.25?'🍃':'✦',10,42,550)
})
const tiles=document.querySelectorAll('.tile,.hub a,#discover a,.library a,article:not(.activity)>div')
tiles.forEach(el=>{
 el.addEventListener('pointermove',e=>{
  if(quiet||e.pointerType!=='mouse')return
  const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
  el.style.transform=`perspective(800px) rotateX(${(0.5-y)*11}deg) rotateY(${(x-.5)*12}deg) translateY(-4px)`
  el.style.backgroundImage=`radial-gradient(circle at ${x*100}% ${y*100}%,#ffffff35,transparent 68%)`
 })
 el.onpointerleave=()=>{el.style.transform='';el.style.backgroundImage=''}
})
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 observer.unobserve(target)
 if(!quiet)target.animate([{opacity:.15,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:540,easing:'ease-out'})
 }))
 document.querySelectorAll('#learn,#discover,.hub,.purpose,.reading section,.library section,.inner+article').forEach(el=>observer.observe(el))
}
function progressLine(){
 const max=root.scrollHeight-innerHeight
 $('#readline').style.transform='scaleX('+(max>0?Math.min(1,Math.max(0,scrollY/max)):0)+')'
}
addEventListener('scroll',progressLine,{passive:true});addEventListener('resize',progressLine);progressLine()
if(p===8){
 area.classList.add('sorting')
 area.addEventListener('pointerdown',e=>{
  const obj=e.target.closest('.drag-item')
  if(!obj||e.button!==0||area.querySelector('button:disabled'))return
  e.preventDefault();obj.setPointerCapture(e.pointerId)
  const box=obj.getBoundingClientRect()
  let over
  function move(ev){
   obj.style.transform=`translate(${ev.clientX-box.left-box.width/2}px,${ev.clientY-box.top-box.height/2}px)`
   over?.classList.remove('aim')
   over=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('.sorting button:not(:disabled)')
   over?.classList.add('aim')
  }
  obj.classList.add('held')
  obj.onpointermove=move
  obj.onlostpointercapture=()=>finish(false)
  obj.onpointerup=ev=>{move(ev);finish(true)}
  function finish(drop){
   obj.onpointermove=obj.onpointerup=obj.onlostpointercapture=null
   obj.classList.remove('held');obj.style.transform=''
   over?.classList.remove('aim')
   if(drop)over?.click()
  }
 })
}

