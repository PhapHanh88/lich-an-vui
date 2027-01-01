(()=>{
'use strict'
const $=id=>document.getElementById(id),root=$('life39'),t=(vi,en)=>prefs.lang==='en'?en:vi
const colors=[
 ['An Vui','An Vui','92152a','681020','fffdf6','f5e2dc'],
 ['Đào xuân','Peach','a54032','732220','fff3ec','f4d9cc'],
 ['Biển xanh','Ocean','205d94','163753','f2f8ff','d2e4f8'],
 ['Trăng tím','Violet','65468d','382956','faf5ff','e6dbf4'],
 ['Mực tàu','Ink','3a414d','171c29','faf8ef','e4dfd3'],
 ['Nắng thu','Amber','8d5117','532f12','fff9e5','f6e2b7'],
 ['Con giáp','Zodiac','bd101a','800518','fffdf4','ffd779'],
 ...[
  ['Phúc','Blessings','phuc'],['Lộc','Prosperity','loc'],['Tài','Wealth','tai'],
  ['Phúc Lộc Tài','Blessings, Prosperity & Wealth','trio'],['Phúc vàng','Golden Blessings','gold'],['Thuyền vàng','Golden Ship','ship']
 ].map(([vi,en,key])=>[vi,en,'bd101a','800518','fffdf4','ffd779',key+'.webp'])
]
const names=[['Sen','Lotus'],['Mai','Apricot'],['Trúc','Bamboo'],['Sơn thủy','Peaks'],['Trăng','Moon'],['Én','Swallow']]
const shapes=[
 '<path d="M24 35Q9 24 24 6Q39 24 24 35ZM24 36Q5 35 5 15Q21 18 24 36Q43 35 43 15Q27 18 24 36ZM3 29Q9 46 24 38Q39 46 45 29"/>',
 Array.from({length:5},(_,j)=>'<path transform="rotate('+j*72+' 24 24)" d="M24 21C4 8 24 1 24 8C24 1 44 8 24 21Z"/>').join('')+'<circle cx="24" cy="24" r="4"/>',
 '<path d="M15 44L21 8M16 34L20 35M18 21L22 22M20 15Q28 3 41 6Q31 14 20 15ZM18 24Q32 19 40 39Q25 32 18 24ZM18 27Q6 23 6 12Q15 15 18 27Z"/>',
 '<path d="M3 33L18 10L33 33M25 21L31 14L45 33H3M12 20L18 24L22 17M10 38H38M16 42H32"/><circle cx="38" cy="8" r="4"/>',
 '<path d="M30 6A18 18 0 1 0 42 29A15 15 0 0 1 30 6ZM36 10L38 16L44 18L38 20L36 26L34 20L28 18L34 16Z"/>',
 '<path d="M3 9Q18 12 24 22Q31 11 45 9Q34 17 31 28L40 41L24 32L8 41L17 28Q14 17 3 9Z"/>'
]
const svg=path=>'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>'
const icon=i=>svg(shapes[i])
const get=(key,f)=>{try{return JSON.parse(localStorage.getItem('av39.'+key))??f}catch{return f}}
function put(k,v){
 try{localStorage.setItem('av39.'+k,JSON.stringify(v));if($('err39'))$('err39').textContent='';return true}
 catch{if($('err39'))$('err39').textContent=t('Không lưu được. Kiểm tra dung lượng và quyền lưu trên thiết bị.','Could not save. Check device storage and permissions.');return false}
}
if(!root||typeof prefs==='undefined'||typeof nowTz!=='function')return

let [c,s]=get('design',[6,0]),now=nowTz(),year=now.getFullYear(),month=now.getMonth()
let pendingPhotoKey=null,pendingFocusIndex=null

const artwork47=src=>src==='ship.webp'?src:t(src,'en-'+src)
window.caption46=()=>{
 const label=t('Đổi mẫu','Designs')
 document.body.classList.toggle('ship48',c===12)
 const motto=$('tearMotto')
 if(motto)motto.textContent=c===12?'':t('VẠN SỰ NHƯ Ý',c>=7?colors[c][1]:'PEACE & PROSPERITY')
 const choose=$('choose46')
 if(choose){
  const lbl=choose.querySelector('.chooseLabel46')
  if(lbl)lbl.textContent=label+' ▾'
  choose.setAttribute('aria-label',label+' · '+t(...colors[c]))
 }
}
function gallery46(){
 return '<div class="gallery46">'+colors.slice(7).map(([vi,en,,,,,src],i)=>
 '<button type="button" data-c="'+(7+i)+'" aria-pressed="'+(c===7+i)+'"><img alt="'+(i===5?t(vi,en):'')+'" src="'+artwork47(src)+'">'+(i===5?'':'<span>'+t(vi,en)+'</span>')+'</button>').join('')+
 '<button type="button" data-c="6" aria-pressed="'+(c===6)+'">'+t('Con giáp 4D theo năm âm lịch','4D lunar zodiac')+'</button></div>'
}
const chooseBtn=$('choose46')
if(chooseBtn){
 chooseBtn.onclick=()=>{
  openTool(t('Chọn mẫu lịch','Choose a design'),gallery46())
  toolBody.querySelectorAll('[data-c]').forEach(btn=>btn.onclick=()=>{
   c=+btn.dataset.c;paint();put('design',[c,s]);closeToolModal()
  })
 }
}
function paint(){
 const b=document.body
 b.classList.toggle('festive45',c>=6);b.classList.toggle('blessing45',c>=7)
 window.caption46()
 if(c>=7){
   const img=$('design46')
   if(img){
    img.alt=t(...colors[c])
    const src=artwork47(colors[c][6])
    if(img.getAttribute('src')!==src)img.src=src
   }
 }
 b.classList.toggle('ink39',c!==0)
 ;['ink','deep','paper','wash'].forEach((k,j)=>b.style.setProperty('--'+k+'39','#'+colors[c][2+j]))
 const emblem=document.querySelector('#tearSheet .lotus-emblem')
 if(emblem){
  emblem.innerHTML=icon(s)
  emblem.classList.toggle('sen42',s===0)
 }
 const d=typeof currentDate!=='undefined'?currentDate:now
 const prev=$('preview39')
 if(prev)prev.innerHTML=icon(s)+'<div>'+d.getFullYear()+' · '+d.toLocaleDateString(t('vi-VN','en-US'),{month:'long'})+'<b>'+d.getDate()+'</b>'+d.toLocaleDateString(t('vi-VN','en-US'),{weekday:'long'})+'</div>'+icon(s)
 root.querySelectorAll('[data-c],[data-s]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.c!==undefined?+el.dataset.c===c:+el.dataset.s===s)))
}
function handleFileChange(file){
 const f=file.files?.[0],key=pendingPhotoKey
 pendingPhotoKey=null
 if(!f||!key)return
 const url=URL.createObjectURL(f)
 ;(async()=>{
  try{
   const im=new Image();im.src=url;await im.decode()
   const cv=document.createElement('canvas');cv.width=300;cv.height=400
   const ratio=Math.max(300/im.width,400/im.height),w=im.width*ratio,h=im.height*ratio
   cv.getContext('2d').drawImage(im,(300-w)/2,(400-h)/2,w,h)
   if(put(key,cv.toDataURL('image/jpeg',.8)))board()
  }catch{
   if($('err39'))$('err39').textContent=t('Không đọc được ảnh này.','Unable to load this photo.')
  }finally{URL.revokeObjectURL(url);file.value=''}
 })()
}
function board(){
 const id='year'+year,data=get(id,{goals:[],habit:'',checks:[]}),g=data.goals
 const save=()=>{if(!put(id,data))board()}
 const nav=(k,v)=>'<div class="line39 nav39"><button type="button" data-step="-1" data-unit="'+k+'" aria-label="'+t('Trước','Previous')+'">‹</button><b>'+v+'</b><button type="button" data-step="1" data-unit="'+k+'" aria-label="'+t('Sau','Next')+'">›</button></div>'
 const form=(key,label,btn)=>'<form class="line39" id="'+key+'"><input maxlength="80" required aria-label="'+label+'" placeholder="'+label+'"><button type="submit" class="fill39">'+btn+'</button></form>'
 const done=g.filter(x=>x.done).length
 const dt=new Date(year,month,1),start=(dt.getDay()+6)%7,last=new Date(year,month+1,0).getDate(),k=month+'-',days=data.checks.filter(x=>x.startsWith(k)).length
 const photoLabel=t('Đổi ảnh','Change image'),placeholder=t('Thêm mục tiêu','Add a goal')
 $('board39').innerHTML=nav('y',t('Ước nguyện ','Vision board ')+year)+'<div class="photos39"></div><input type="file" accept="image/*" hidden id="file39"><small>'+t('Chạm vào tranh để chọn ảnh. Ảnh và ghi chú chỉ lưu trong trình duyệt này. Để giữ bản dự phòng, bấm Sao lưu trong mục Ngày Giỗ & Sinh nhật.','Tap an illustration to choose a photo. Photos and notes stay in this browser. To keep a copy, use Back up under Family Reminders.')+'</small><h3>'+t('Mục tiêu','Goals')+' · '+done+'/'+g.length+'</h3><progress aria-label="'+t('Tiến độ','Progress')+'" value="'+done+'" max="'+(g.length||1)+'"></progress><div id="goals39"></div>'+form('add39',placeholder,t('Thêm','Add'))+
 '<h3>'+t('Thói quen trong năm','Habit of the year')+'</h3>'+form('habit39',t('Ví dụ, đi bộ 15 phút','Try a 15-minute walk'),t('Lưu','Save'))+'<div id="tracking39">'+nav('m',dt.toLocaleDateString(t('vi-VN','en-US'),{month:'long',year:'numeric'}))+'<div class="days39"></div><small id="count39"></small></div>'
 $('board39').querySelectorAll('[data-step]').forEach(b=>{
  const step=+b.dataset.step,isY=b.dataset.unit==='y'
  const next=new Date(year+(isY?step:0),month+(isY?0:step),1)
  b.disabled=next.getFullYear()<1900||next.getFullYear()>2199||(!isY&&next.getFullYear()!==year)
  b.onclick=()=>{year=next.getFullYear();month=next.getMonth();board()}
 })
 const file=$('file39')
 file.onchange=()=>handleFileChange(file)
 for(let j=0;j<4;j++){
  const btn=document.createElement('button'),key=id+'.photo'+j,pic=get(key,'')
  btn.type='button'
  btn.setAttribute('aria-label',photoLabel+' '+(j+1))
  btn.style.background='linear-gradient(160deg,'+['#c16f55,#7e2432','#5598ad,#1c4573','#aa83b8,#523871','#e5a349,#8e4521'][j]+')'
  btn.innerHTML=icon([0,3,4,5][j])+'<span>+</span>'
  if(pic){const im=new Image();im.alt='';im.src=pic;btn.firstChild.replaceWith(im);btn.lastChild.textContent='×';btn.setAttribute('aria-label',t('Gỡ ảnh','Remove photo')+' '+(j+1))}
  btn.onclick=()=>{
   if(pic){
    if(confirm(t('Gỡ ảnh này khỏi bảng?','Remove this photo?'))){localStorage.removeItem('av39.'+key);board()}
    return
   }
   pendingPhotoKey=key
   file.click()
  }
  root.querySelector('.photos39').append(btn)
 }
 g.forEach((item,j)=>{
  const row=document.createElement('div');row.className='goal39'
  row.innerHTML='<label><input type="checkbox"><span></span></label><button type="button" aria-label="'+t('Xóa mục tiêu','Delete goal')+'">×</button>'
  row.querySelector('span').textContent=item.text
  const check=row.querySelector('input');check.checked=item.done
  check.onchange=()=>{item.done=check.checked;pendingFocusIndex=j;save();board()}
  row.querySelector('button').onclick=()=>{if(confirm(t('Xóa mục tiêu này?','Delete this goal?'))){g.splice(j,1);save();board()}}
  $('goals39').append(row)
 })
 if(pendingFocusIndex!==null){
  const idx=pendingFocusIndex;pendingFocusIndex=null
  $('goals39').querySelectorAll('input')[idx]?.focus({preventScroll:true})
 }
 $('add39').onsubmit=e=>{e.preventDefault();const text=e.target.querySelector('input').value.trim();if(!text||g.some(x=>x.text.toLowerCase()===text.toLowerCase()))return;g.push({text,done:false});save();board()}
 $('habit39').querySelector('input').value=data.habit
 $('habit39').onsubmit=e=>{e.preventDefault();const val=e.target.querySelector('input').value.trim();if(!val||val===data.habit)return;if(data.checks.length&&!confirm(t('Đổi thói quen sẽ xóa các ngày đã đánh dấu trong năm này. Tiếp tục?','Changing this habit clears this year’s check-ins. Continue?'))){e.target.querySelector('input').value=data.habit;return};data.habit=val;data.checks=[];save();board()}
 $('tracking39').hidden=!data.habit
 const grid=root.querySelector('.days39')
 grid.innerHTML=t('T2 T3 T4 T5 T6 T7 CN','Mo Tu We Th Fr Sa Su').split(' ').map(a=>'<small>'+a+'</small>').join('')
 const today=nowTz()
 for(let day=1;day<=last;day++){
  const b=document.createElement('button'),v=k+day,d=new Date(year,month,day)
  b.type='button';b.textContent=day;b.disabled=d>today
  b.setAttribute('aria-pressed',String(data.checks.includes(v)))
  if(day===1)b.style.gridColumnStart=start+1
  if(today.toDateString()===d.toDateString())b.setAttribute('aria-current','date')
  b.onclick=()=>{data.checks=data.checks.includes(v)?data.checks.filter(x=>x!==v):data.checks.concat(v);save();board();root.querySelectorAll('.days39 button')[day-1]?.focus({preventScroll:true})}
  grid.append(b)
 }
 $('count39').textContent=t('Chạm ngày đã làm','Tap completed days')+' · '+days+'/'+last+t(' ngày',' days')+' · '+data.habit
}
function init(){
 const opened=[...root.querySelectorAll('details')].map(x=>x.open)
 root.innerHTML='<details><summary>'+svg('<circle cx="24" cy="24" r="17"/><path d="M24 7V41M7 24H41M12 12L36 36M12 36L36 12"/><circle cx="24" cy="24" r="8"/>')+t('Màu sắc và họa tiết','Colors and motifs')+'</summary><div class="panel39">'+gallery46()+'<div class="preview39" id="preview39"></div><h3>'+t('Màu tờ lịch','Calendar colors')+'</h3><div class="grid39">'+colors.slice(0,6).map(([a,b,p,q,r],j)=>'<button type="button" data-c="'+j+'"><span class="sw39" style="background:linear-gradient(120deg,#'+q+',#'+p+' 60%,#'+r+' 61%)"></span>'+t(a,b)+'</button>').join('')+'</div><h3>'+t('Họa tiết','Motifs')+'</h3><div class="grid39">'+names.map((x,j)=>'<button type="button" data-s="'+j+'">'+icon(j)+t(...x)+'</button>').join('')+'</div></div></details><details><summary>'+icon(3)+t('Ước nguyện và thói quen','Vision board and habits')+'</summary><div class="panel39" id="board39"></div></details><div role="alert" id="err39"></div>'
 root.querySelectorAll('details').forEach((x,i)=>x.open=!!opened[i])
 root.querySelectorAll('[data-c],[data-s]').forEach(b=>b.onclick=()=>{c=+(b.dataset.c??c);s=+(b.dataset.s??s);paint();put('design',[c,s]);if(c>=6&&b.dataset.c)$('tearArea')?.scrollIntoView({block:'center'})})
 paint();board()
}
init()

/* V44: sao lưu và phục hồi màu sắc, mục tiêu, thói quen, ảnh. Chỉ thêm phần còn thiếu, không ghi đè. */
const key44=/^(?:design|year(19|20|21)\d\d(?:\.photo[0-3])?)$/
function isValidCheck(v,year){
 const m=/^(\d|1[01])-([1-9]|[12]\d|3[01])$/.exec(v)
 if(!m)return false
 const mo=+m[1],dy=+m[2],dt=new Date(year,mo,dy)
 return dt.getFullYear()===year&&dt.getMonth()===mo&&dt.getDate()===dy
}
function cleanYear44(v,year=2000){
 if(!v||typeof v!=='object')return null
 const goals=[]
 for(const x of Array.isArray(v.goals)?v.goals:[]){
  const text=typeof x?.text==='string'?x.text.trim().slice(0,80):''
  if(text&&!goals.some(a=>a.text.toLowerCase()===text.toLowerCase()))goals.push({text,done:x.done===true})
 }
 const habit=typeof v.habit==='string'?v.habit.trim().slice(0,80):''
 const checks=habit&&Array.isArray(v.checks)?[...new Set(v.checks.filter(x=>typeof x==='string'&&isValidCheck(x,year)))]:[]
 return {goals,habit,checks}
}
window.vision44={
 dump(){
  const out={}
  for(const k of Object.keys(localStorage)){
   const name=k.startsWith('av39.')?k.slice(5):''
   if(key44.test(name)){const v=get(name,null);if(v!==null)out[name]=v}
  }
  return out
 },
 plan(src){
  const list=[]
  if(!src||typeof src!=='object')return list
  for(const [k,v] of Object.entries(src)){
   if(!key44.test(k))continue
   const old=get(k,null)
   if(k==='design'){
    if(!old&&Array.isArray(v)&&v.length===2&&v.every((n,i)=>Number.isInteger(n)&&n>=0&&n<(i?names:colors).length))list.push([k,v])
   }else if(k.includes('.photo')){
    if(!old&&typeof v==='string'&&v.length<600000&&/^data:image\/(?:jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(v))list.push([k,v])
   }else{
    const yr=+/^year(\d{4})$/.exec(k)?.[1]||2000
    const add=cleanYear44(v,yr),cur=cleanYear44(old,yr)||{goals:[],habit:'',checks:[]}
    if(!add)continue
    const before=JSON.stringify(cur)
    for(const g of add.goals)if(!cur.goals.some(a=>a.text.toLowerCase()===g.text.toLowerCase()))cur.goals.push(g)
    if(add.habit&&(!cur.habit||cur.habit===add.habit)){cur.habit=add.habit;cur.checks=[...new Set([...cur.checks,...add.checks])]}
    if(JSON.stringify(cur)!==before)list.push([k,cur])
   }
  }
  return list.sort((a,b)=>a[0].includes('.photo')-b[0].includes('.photo'))
 },
 restore(list){
  let ok=true
  for(const [k,v] of list)if(!put(k,v)){ok=false;break}
  ;[c,s]=get('design',[6,0]);paint();board()
  return ok
 }
}
new MutationObserver(()=>{if(root.lang!==prefs.lang){root.lang=prefs.lang;init()}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
const bigDay=$('bigDay')
if(bigDay)new MutationObserver(paint).observe(bigDay,{childList:true})
let last=now.toDateString()
function refresh(){const d=nowTz();if(d.toDateString()!==last){if(year===now.getFullYear()&&month===now.getMonth()){year=d.getFullYear();month=d.getMonth()}last=d.toDateString();now=d;board()}}
document.addEventListener('visibilitychange',refresh)
$('tzSelect')?.addEventListener('change',refresh)
setInterval(refresh,30000)
})()

;(()=>{
 const area=document.getElementById('tearArea'),lake=area?.querySelector('.lake43')
 if(!area||!lake)return
 area.addEventListener('pointerdown',e=>{
   if(typeof moving33!=='function'||!moving33()||!e.isPrimary||e.target.closest('button')||!lake.animate)return
   const box=lake.getBoundingClientRect(),right=e.clientX>box.left+box.width/2
   for(let i=0;i<2;i++){
     const ring=document.createElement('i')
     ring.style.cssText='position:absolute;top:80%;width:26%;height:10%;border-radius:100%;border:2px solid currentColor;opacity:0;'+(right?'right':'left')+':1%'
     lake.append(ring)
     const a=ring.animate([{opacity:.95,transform:'scale(.08)'},{opacity:0,transform:'scale(1.35)'}],{duration:860,delay:i*145,easing:'ease-out'})
     a.onfinish=a.oncancel=()=>ring.remove()
   }
 },{passive:true})
})()
