/* Page views, Bangkok calendar days. No visitor IDs. */
;(async()=>{
 const day=(offset=0)=>new Date(Date.now()+7*3600000-offset*86400000).toISOString().slice(0,10)
 const days=Array.from({length:7},(_,i)=>day(6-i))
 const page=pages[p], key='lokyim-views-v1'
 function local(){
  try{
   const s=JSON.parse(localStorage.getItem(key)||'null')||{dates:{},counts:{}}
   s.dates[day()]=(s.dates[day()]||0)+1
   s.counts[page]=(s.counts[page]||0)+1
   for(const d in s.dates)if(d<days[0])delete s.dates[d]
   localStorage.setItem(key,JSON.stringify(s))
   return s
  }catch{return null}
 }
 async function record(){
  if(location.protocol==='file:'||location.hostname.endsWith('.github.io'))return local()
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),4500)
  try{
   const response=await fetch('views.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page}),cache:'no-store',signal:controller.signal})
   if(!response.ok)throw Error()
   const s=await response.json()
   if(s.counts&&s.dates)return {...s,shared:true}
  }catch{}finally{clearTimeout(timeout)}
  return local()
 }
 const pending=record()
 if(p!==0&&p!==15)return
 const block=document.createElement('section')
 block.id='traffic'
 block.setAttribute('aria-label','สถิติการเข้าชมเว็บไซต์')
 if(!p){block.className='compact';$('.hub').after(block)}
 else area.after(block)
 block.innerHTML='<h2>สถิติการเข้าชมเว็บไซต์</h2><span>กำลังอ่านยอดเข้าชม…</span>'
 const s=await pending
 if(!s){block.innerHTML='<h2>สถิติการเข้าชมเว็บไซต์</h2>ไม่สามารถบันทึกยอดได้ในขณะนี้ กรุณาตรวจสอบการอนุญาตจัดเก็บข้อมูลของเบราว์เซอร์';return}
 const values=days.map(d=>s.dates[d]||0)
 const top=pages.map((id,i)=>[i,s.counts[id]||0]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1])
 const sum=a=>a.reduce((n,x)=>n+x,0)
 const max=Math.max(...values,1)
 const fmt=n=>Number(n).toLocaleString('th-TH')
 const date=d=>new Date(d+'T12:00:00+07:00').toLocaleDateString('th-TH',{day:'numeric',month:'short',timeZone:'Asia/Bangkok'})
 const tiles=[['ยอดเปิดหน้าทั้งหมด',sum(top.map(x=>x[1])),21],['วันนี้',values[6],15],['เมื่อวาน',values[5],3],['รวม 7 วัน',sum(values),17]]
 block.innerHTML=`<div class="traffic-head"><h2>สถิติการเข้าชมเว็บไซต์</h2>${s.shared?'<span>รวมทุกอุปกรณ์ผ่านเซิร์ฟเวอร์</span>':''}</div>
 <div class="metrics">${tiles.map(([label,v,id])=>`<div>${icon(id)}${label}<strong data-total="${v}">${fmt(v)}</strong> ครั้ง</div>`).join('')}</div>
 <div class="insights"><div><h3>ยอดเปิดหน้า 7 วันล่าสุด</h3><div class="week">${values.map((v,i)=>`<div title="${date(days[i])} · ${fmt(v)} ครั้ง"><span>${fmt(v)}</span><div style="--height:${v?Math.max(6,80*v/max):2}px"></div>${i===6?'วันนี้':date(days[i])}</div>`).join('')}</div></div>
 <div><h3>หน้าที่เปิดบ่อยที่สุด</h3>${top.slice(0,3).map(([i,v],rank)=>`<a href="${url(i)}"><b>0${rank+1}</b>${names[i]}<span>${fmt(v)} ครั้ง</span></a>`).join('')}</div></div>
 <div class="traffic-note">นับทุกครั้งที่เปิดหรือรีเฟรชหน้าเว็บตามเวลาไทย ยอดสะสมเริ่มเมื่อเปิดใช้ระบบสถิติ</div>`
 if(!p){
  const details=document.createElement('details')
  details.innerHTML='<summary>กราฟและอันดับ</summary>'
  details.append(block.querySelector('.insights'),block.querySelector('.traffic-note'))
  block.append(details)
  block.querySelectorAll('.metrics>div').forEach(cell=>{
   const label=document.createElement('span')
   label.textContent=cell.childNodes[1].textContent
   cell.childNodes[1].replaceWith(label)
   cell.lastChild.remove()
   cell.querySelector('strong').append(' ครั้ง')
  })
 }
 if(!quiet&&'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
 if(!entries[0].isIntersecting)return
 observer.disconnect()
 if(quiet)return
 const start=performance.now()
 const tick=t=>{
 const f=Math.min(1,Math.max(0,(t-start)/850))
 block.querySelectorAll('strong').forEach(el=>el.textContent=fmt(Math.round(el.dataset.total*(1-(1-f)**3)))+(p?'':' ครั้ง'))
 if(f<1)requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
 })
 observer.observe(block)
 }
})()



