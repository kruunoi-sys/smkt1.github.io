function best(key,value){savePref(key,Math.max(value,Number(getPref(key))))}
const earned=()=>medals.filter((_,i)=>getPref('win'+i)).length
const chapters=Object.values(lessons).flat()
const dockLink=i=>`<a href="${url(i)}" ${p===i?'aria-current="page"':''}>${icon(i?i+6:0)}<span>${names[i]}</span></a>`
document.body.insertAdjacentHTML('beforeend',`
<div id="dock" role="navigation" aria-label="ทางลัด">${dockLink(0)}<button id="find">${icon(13)}<span>ค้นหา</span></button>${[12,13,14,15,16].map(dockLink).join('')}<button id="access"><b>Aa</b><span>การอ่าน</span></button></div>
<dialog id="finder"><form method="dialog"><button aria-label="ปิด">×</button></form><label for="query">ค้นหาทั่วเว็บไซต์</label><input id="query" type="search" placeholder="เช่น พลาสติก ปุ๋ยหมัก เกม" autocomplete="off"><div id="hits"></div></dialog>
<dialog id="reader"><form method="dialog"><button aria-label="ปิด">×</button></form><h3>ปรับการอ่าน</h3><button id="minus">ก−</button><output id="size"></output><button id="plus">ก+</button><br><button id="contrast">เพิ่มความคมชัด</button><button id="normal">คืนค่าเดิม</button></dialog>`)
document.querySelectorAll('#dock > *').forEach(el=>{el.title=el.querySelector('span').textContent;el.setAttribute('aria-label',el.title)})
const indexEntries=names.map((n,i)=>[n,url(i),[intro[i],data[i].flat().join(' ')].join(' ')])
for(const [k,rows] of Object.entries(lessons))rows.forEach(([t,...r],i)=>indexEntries.push([t,url(k)+'#part'+i,r.join(' ')]))
items.forEach(([e,t,b,h])=>indexEntries.push([e+' '+t,url(7)+'?q='+encodeURIComponent(t),bins[b]+' '+h]))
faq.forEach(([t,d],i)=>indexEntries.push([t,url(10)+'#q'+i,d]))
library.flatMap(g=>g[1]).forEach(([o,t,d,u])=>indexEntries.push([t,u,o+' '+d]))
indexEntries.push(['เว็บไซต์โลกยิ้ม',url(0),'สิ่งแวดล้อมและการจัดการขยะ ห้องเรียนรักษ์โลก ยินดีต้อนรับ โรงเรียนวัดสามัคคีธรรม'],['เครื่องคำนวณลดแก้ว',url(3)+'#part3','จำนวนแก้ว เปอร์เซ็นต์ คำนวณ'],['เครื่องมือการอ่าน',url(p)+'#settings','ขนาดตัวอักษร ความคมชัด ปรับการอ่าน'],['เหรียญรางวัล',url(15),medals.flat().join(' ')])
indexEntries.push(['ภารกิจประจำสัปดาห์',url(9),tasks.join(' ')],['ทบทวนความรู้',url(6),qs.flat().join(' ')],['วัตถุประสงค์',url(4),purpose],['โรงเรียนขยะน้อย 5 วัน',url(0)+'#five','จันทร์ อังคาร พุธ พฤหัสบดี ศุกร์ นับแก้ว กระบอกน้ำ ทำป้าย'])
if(!p)$('.reading').id='five'
if(p===7&&location.search){const input=$('article input');input.value=new URLSearchParams(location.search).get('q')||'';input.oninput()}
if(p===10)area.querySelectorAll('details').forEach((d,i)=>{d.id='q'+i;if(location.hash==='#'+d.id)d.open=true})
function searchSite(){
 const q=$('#query').value.trim().toLowerCase()
 const found=indexEntries.filter(([t,u,d])=>(t+' '+d.replace(/<[^>]+>/g,'')).toLowerCase().includes(q))
 $('#hits').replaceChildren()
 for(const [t,u] of found){
 const a=document.createElement('a');a.href=u;a.textContent=t+' ↗'
 if(u.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}
 a.onclick=e=>{if(u.endsWith('#settings')){e.preventDefault();document.getElementById('finder').close();document.getElementById('reader').showModal();return}$('#finder').close();if(p===10&&u.includes('#q'))document.getElementById(u.split('#')[1]).open=true}
 $('#hits').append(a)
 }
 if(!found.length)$('#hits').textContent='ไม่พบข้อมูล ลองใช้คำสั้นลง'
}
$('#query').oninput=searchSite
$('#find').onclick=()=>{searchSite();$('#finder').showModal();$('#query').focus()}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!$('dialog[open]')){e.preventDefault();$('#find').click()}})
$('#access').onclick=()=>$('#reader').showModal()
let scale=Number(getPref('scale'))||100,contrast=getPref('contrast')==='1'
function displaySettings(){
 root.classList.toggle('contrast',contrast)
 document.querySelectorAll('main,footer').forEach(s=>s.style.zoom=scale+'%')
 $('#size').textContent=scale+'%'
 $('#minus').disabled=scale<=90;$('#plus').disabled=scale>=130
 $('#contrast').setAttribute('aria-pressed',contrast)
 $('#contrast').textContent=contrast?'✓ คมชัดสูง':'เพิ่มความคมชัด'
 savePref('scale',scale);savePref('contrast',+contrast)
}
$('#minus').onclick=()=>{scale-=10;displaySettings()}
$('#plus').onclick=()=>{scale+=10;displaySettings()}
$('#contrast').onclick=()=>{contrast=!contrast;displaySettings()}
$('#normal').onclick=()=>{scale=100;contrast=false;displaySettings()}
displaySettings()
const hour=new Date().getHours()
const hello=hour<5?'สวัสดียามดึก':hour<12?'สวัสดีตอนเช้า':hour<16?'สวัสดีตอนบ่าย':'สวัสดีตอนเย็น'
if(!p){
 $('.hero small').innerHTML=icon(1)+' '+hello+' · ห้องเรียนรักษ์โลก'
 $('#learn').insertAdjacentHTML('afterend',`<section class="playroom"><h2>เล่น เรียน เติบโต</h2><div>${studio.map(dockLink).join('')}</div></section>`)
 const hero=$('.hero')
 addEventListener('scroll',()=>{hero.style.backgroundPositionY=quiet?'':`calc(${innerWidth<=800?'100%':'50%'} + ${Math.min(scrollY*.075,26)}px)`},{passive:true})
}
function stats(){
 let done=0
 try{done=JSON.parse(localStorage.getItem('lokyim7')||'[]').filter(Boolean).length}catch{}
 const records=[[earned(),6,'เหรียญ',12],[+getPref('quiz'),10,'แบบทดสอบ',6],[+getPref('game'),8,'เกมแยกขยะ',8],[+getPref('wheel'),6,'วงล้อ',13],[done,7,'ภารกิจ',9],[+getPref('turns'),0,'จับคู่ · ครั้งน้อยสุด',14]]
 return '<div class="records">'+records.map(([v,max,n,i])=>`<a href="${url(i)}"><strong data-num="${v}">${v}</strong>${max?' / '+max:''}<br>${n}</a>`).join('')+'</div>'
}
if(p===12||p===15){
 const n=earned()
 const fruit=[[94,69],[180,66],[144,42],[128,100],[196,109],[68,110]]
 area.innerHTML=`<section class="grove"><svg viewBox="0 0 280 230" aria-hidden="true"><circle cx="220" cy="44" r="27" fill="#ffda70"/><ellipse cx="140" cy="207" rx="109" ry="16" fill="#80c66b"/><g transform="translate(140 205) scale(${.47+.087*n}) translate(-140 -205)"><path d="M130 207L136 98H147L153 207M140 153L83 104M143 146L194 91" stroke="#925234" stroke-width="12" fill="#925234" stroke-linecap="round"/><g fill="#128959"><circle cx="85" cy="98" r="46"/><circle cx="188" cy="97" r="50"/><circle cx="136" cy="81" r="60"/></g><circle cx="132" cy="66" r="53" fill="#50ba52"/><circle cx="80" cy="91" r="27" fill="#76d45b"/>${fruit.slice(0,n).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="#ffbf27" stroke="#ffeb85" stroke-width="3"/>`).join('')}</g></svg><div><h2>${n===6?'ต้นไม้ผลิดอกออกผลครบแล้ว!':n?'ต้นไม้กำลังเติบโต':'เริ่มปลูกต้นไม้กันเถอะ'}</h2>ทุกเหรียญใหม่เพิ่มผลไม้สีทองหนึ่งผล<br><progress max="6" value="${n}"></progress> ${n} / 6</div></section>`+stats()+'<h3>เส้นทางเก็บเหรียญ</h3><div class="badges">'+$('#medals').innerHTML+'</div>'
 area.querySelectorAll('[data-num]').forEach(el=>{
 const start=performance.now()
 function tick(t){const f=quiet?1:Math.min(1,(t-start)/900);el.textContent=Math.round(el.dataset.num*(1-(1-f)**3));if(f<1)requestAnimationFrame(tick)}
 requestAnimationFrame(tick)
 })
}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
if(p===13){
 const rounds=shuffle([...items]).slice(0,6)
 let score=0,angle=0
 area.innerHTML=`<div class="spinner"><div id="wheel">${rounds.map(([e],i)=>`<span style="transform:rotate(${60*i}deg) translateY(-34%) rotate(${-60*i}deg)">${e}</span>`).join('')}</div></div><button id="spin" class="btn">หมุนวงล้อ</button><section id="round"></section>`
 const spin=$('#spin'),round=$('#round'),wheel=$('#wheel')
 const order=shuffle([0,1,2,3,4,5])
 spin.onclick=()=>{
 spin.disabled=true;round.innerHTML=''
 const k=order.pop(),[,title,b,h]=rounds[k]
 angle+=1080+(360-(angle+60*k)%360)%360
 wheel.style.transform='rotate('+angle+'deg)'
 setTimeout(()=>{
 spin.hidden=true
 round.innerHTML='<h3>ข้อ '+(6-order.length)+' · '+title+'</h3>'+bins.map((x,i)=>`<button class="bin${i}">${x}</button>`).join('')
 round.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
 if(i===b){score++;celebrate(8)}
 round.innerHTML='<p>'+(i===b?'ถูกต้อง! ':'คำตอบคือขยะ'+bins[b]+' · ')+h+'</p><h3>ได้ '+score+' / 6 คะแนน</h3>'
 spin.hidden=false;spin.disabled=false
 if(order.length)spin.textContent='หมุนข้อถัดไป'
 else{best('wheel',score);if(score>=5)earn(3);spin.textContent='เล่นอีกครั้ง';spin.onclick=()=>location.reload()}
 })
 },quiet?0:1680)
 }
}
if(p===14){
 const set=shuffle([...items]).slice(0,6),deck=shuffle([...set,...set])
 let first=null,lock=false,turns=0,pairs=0
 area.innerHTML='<output>เปิดภาพแรกเพื่อเริ่มเล่น</output><div class="memory">'+deck.map((x,i)=>`<button aria-label="ใบที่ ${i+1}">?</button>`).join('')+'</div><button id="again">เริ่มใหม่</button>'
 $('#again').onclick=()=>location.reload()
 const cards=[...area.querySelectorAll('.memory button')]
 cards.forEach((el,i)=>el.onclick=()=>{
 if(lock||first===i)return
 el.textContent=deck[i][0];el.setAttribute('aria-label',deck[i][1]);el.classList.add('up')
 if(first===null){first=i;return}
 const j=first;first=null;turns++
 if(deck[j]===deck[i]){
 pairs++;cards[j].disabled=el.disabled=true;celebrate(7)
 if(pairs===6){savePref('turns',Math.min(+getPref('turns')||Infinity,turns));earn(4)}
 }else{lock=true;setTimeout(()=>{for(const k of [i,j]){cards[k].textContent='?';cards[k].classList.remove('up');cards[k].setAttribute('aria-label','ใบที่ '+(k+1))}lock=false},850)}
 area.querySelector('output').textContent='จับคู่ได้ '+pairs+' / 6 · ใช้ '+turns+' ครั้ง'
 })
}
if(p===16){
 let page=Math.max(0,Math.min(chapters.length-1,parseInt(getPref('page'))||0))
 const read=new Set((getPref('read')||'').split(',').filter(Boolean))
 area.innerHTML='<section id="sheet"></section><button id="prev">← ก่อนหน้า</button><select id="pick" aria-label="เลือกหน้า">'+chapters.map(([t],i)=>`<option value="${i}">${i+1}. ${t}</option>`).join('')+'</select><button id="next">ถัดไป →</button>'
 function flip(i){
 const dir=i<page?-1:1;page=i
 const [title,a,b]=chapters[i]
 read.add(String(i));savePref('read',[...read].join(','));savePref('page',i)
 $('#sheet').innerHTML=`หน้า ${i+1} / ${chapters.length} · อ่านแล้ว ${read.size} หน้า<h2>${title}</h2><p>${a}</p><p>${b}</p>`
 if(!quiet)$('#sheet').animate([{transform:'perspective(900px) rotateY('+dir*65+'deg)',opacity:.3},{transform:'none',opacity:1}],{duration:420})
 $('#prev').disabled=!i;$('#next').disabled=i===chapters.length-1;$('#pick').value=i
 if(read.size===chapters.length&&!getPref('win5'))earn(5)
 }
 $('#prev').onclick=()=>flip(page-1);$('#next').onclick=()=>flip(page+1);$('#pick').onchange=e=>flip(+e.target.value);flip(page)
}
if(!quiet&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 $('main').animate([{opacity:.3,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:320})
}

