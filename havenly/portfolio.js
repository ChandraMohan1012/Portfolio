const get=s=>document.querySelector(s)
const services=[
  [
    "Website Development",
    "I build responsive websites you can update yourself, from a single landing page to a full business site.",
    "web",
    [
      "Mobile and desktop layouts",
      "Editable pages and contact forms",
      "Domain setup and launch checks"
    ]
  ],
  [
    "Mobile App Development",
    "I build Flutter apps for Android and iOS, from the first prototype to a release build.",
    "mobile",
    [
      "Interactive prototypes",
      "Sign-in and data sync",
      "Device testing and release builds"
    ]
  ],
  [
    "AI & Automation",
    "I connect AI to your documents and tools so your team can find answers and automate routine work.",
    "ai",
    [
      "Document search and chat",
      "Automated summaries and reports",
      "Accuracy checks and human review"
    ]
  ],
  [
    "Custom Software",
    "I build tools around the way your team handles orders, approvals and everyday tasks.",
    "software",
    [
      "Dashboards for your team",
      "Role-based access",
      "Reports and data exports"
    ]
  ],
  [
    "UI/UX Design",
    "I map how people use your product and turn those steps into screens you can test before development.",
    "design",
    [
      "User flows and wireframes",
      "Clickable prototypes",
      "Reusable design components"
    ]
  ],
  [
    "API & Backend Development",
    "I build the server and database behind your app and connect it to the tools you already use.",
    "api",
    [
      "Database design and secure sign-in",
      "Payment and third-party integrations",
      "API testing and documentation"
    ]
  ]
]
const info=get('#service-info')
services.forEach(([name,text,id],index)=>{
 const item=document.createElement('button')
 item.innerHTML='<img src="'+('service-'+id+'.webp')+'" alt=""><span>'+name+' <b>↗</b></span>'
 item.setAttribute('aria-controls','service-detail')
 item.setAttribute('aria-pressed','false')
 item.onclick=()=>showService(index)
 get('#list').append(item)
})
info.querySelector('button').onclick=()=>info.close()
const quotes=['The prototype helped us spot a missing step in checkout before the build began.','We can now update the product catalogue ourselves, even from a phone.','The dashboard brings our weekly orders and deliveries into one view.']
let review=0
const profiles=[
 ['Maya Ellis','Product Lead, Stride','1580489944761-15a19d654956.webp',5],
 ['Daniel Lee','Founder, Nook','1500648767791-00dcc994a43e.webp',4],
 ['Anna Reed','Operations Manager, Roast','1573496359142-b8d87734a5a2.webp',5]
]
const panel=get('.review')
function show(n){
 review=(review+n+profiles.length)%profiles.length
 const [name,role,photo,rating]=profiles[review]
 panel.querySelector('img').src=photo
 panel.querySelector('strong').textContent=name
 panel.querySelector('small').textContent=role
 const stars=panel.querySelector('.stars')
 stars.setAttribute('aria-label',rating+' out of 5 stars')
 stars.innerHTML=Array.from({length:5},(_,i)=>'<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path fill="'+(i<rating?'currentColor':'none')+'" stroke="currentColor" stroke-linejoin="round" d="M12 2l3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-1Z"/></svg>').join('')
 panel.querySelector('blockquote').textContent='“'+quotes[review]+'”'
 panel.getAnimations().forEach(a=>a.cancel())
 if(n&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
  panel.animate([{opacity:0,transform:'translateX('+n*16+'px)'},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'})
}
show(0)
panel.tabIndex=0
panel.setAttribute('role','button')
panel.style.cursor='pointer'
let pausePoint=null
let pausedReviews=false, reviewTimer
function scheduleReview(){
 clearTimeout(reviewTimer)
 panel.title=pausedReviews?'Resume reviews':'Pause reviews'
 panel.setAttribute('aria-pressed',String(pausedReviews))
 const play=!document.hidden&&!pausedReviews
 panel.setAttribute('aria-live',play?'off':'polite')
 if(play)reviewTimer=setTimeout(()=>advanceReview(1),4000)
}
function advanceReview(step){show(step);scheduleReview()}
get('#prev').onclick=()=>advanceReview(-1)
get('#forward').onclick=()=>advanceReview(1)
panel.onclick=e=>{
 pausedReviews=!pausedReviews
 pausePoint=pausedReviews && e.detail && e.pointerType!=='touch' ? [e.clientX,e.clientY] : null
 scheduleReview()
}
panel.onkeydown=e=>{
 if(e.key==='Enter'||e.key===' '){
  e.preventDefault()
  if(!e.repeat)panel.click()
 }
}
window.addEventListener('pointermove',e=>{
 if(!pausedReviews||!pausePoint||e.pointerType!=='mouse'||e.buttons)return
 if(Math.hypot(e.clientX-pausePoint[0],e.clientY-pausePoint[1])<3)return
 pausePoint=null
 pausedReviews=false
 scheduleReview()
})
document.addEventListener('visibilitychange',scheduleReview)
scheduleReview()
get('#contact form').onsubmit=async e=>{
 e.preventDefault()
 const form=e.currentTarget, button=form.querySelector('button'), status=form.querySelector('output')
 if(button.disabled || form.elements.botcheck.checked)return
 const data=new FormData(form)
 for(const field of ['name','email','message']){
  const value=data.get(field).trim()
  if(!value){
   status.textContent='Please enter your '+field+'.'
   form.elements[field].focus()
   return
  }
  data.set(field,value)
 }
 button.disabled=true
 status.textContent='Sending…'
 try{
  const response=await fetch(form.action,{method:'POST',headers:{Accept:'application/json'},body:data})
  if(!response.ok || (await response.json()).success!==true)throw Error()
  window.portfolioEvent?.('generate_lead')
  form.reset()
  status.textContent='Thanks! Your message was received.'
 }catch{
  status.textContent='Couldn’t send your message. Please try again or email me directly.'
 }finally{button.disabled=false}
}

const journey=get('#journey'), scene=get('.scene'), offer=get('#offer'), projects=get('#gallery')
const sources=Array.from(document.querySelectorAll('.arc-photo-card'))
const targets=Array.from(get('#list').children)
const servicePanel=get('#service-detail')
const serviceLayout=get('.offer-inner')
const serviceCopy=get('.offer-copy')
let selectedService=-1
function showService(index,animate=true){
 const open=index>=0, change=open&&selectedService>=0
 if(index===selectedService)return
 const previous=selectedService
 selectedService=index
 const moving=animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 const first=targets.map(el=>el.getBoundingClientRect())
 serviceLayout.classList.toggle('exploring',open)
 serviceCopy.hidden=open
 servicePanel.hidden=!open
 targets.forEach((el,i)=>{
  el.setAttribute('aria-pressed',String(i===index))
  if(!change)el.getAnimations().forEach(a=>a.cancel())
 })
 if(open){
  const [title,description]=services[index]
  window.portfolioEvent?.('view_service',{service_name:title})
  servicePanel.querySelector('small').textContent='SERVICE   0'+(index+1)+'  /  06'
  servicePanel.querySelector('h2').textContent=title
  servicePanel.querySelector('p').textContent=description
  servicePanel.querySelector('ul').replaceChildren(...services[index][3].map(text=>{
   const li=document.createElement('li')
   li.textContent=text
   return li
  }))
 }else if(animate)targets[previous].focus({preventScroll:true})
 if(!moving)return
 if(!change)targets.forEach((el,i)=>{
  const a=first[i],b=el.getBoundingClientRect()
  el.animate([{transform:'translate('+(a.x-b.x)+'px,'+(a.y-b.y)+'px) scale('+a.width/b.width+','+a.height/b.height+')'},{transform:'none'}],
   {duration:540,delay:i*22,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})
 })
 const reveal=change?servicePanel.querySelector('div'):open?servicePanel:serviceCopy
 reveal.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:300,delay:change?0:270,fill:'backwards'})
}
get('#service-back').onclick=()=>showService(-1)
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&selectedService>=0&&!document.querySelector('dialog[open]'))showService(-1)
})
const motion=matchMedia('(prefers-reduced-motion:no-preference) and (min-height:620px)')
const copies=sources.map(card=>{
 const pic=card.querySelector('img').cloneNode()
 get('#flight').append(pic)
 return pic
})
const clamp=n=>Math.max(0,Math.min(1,n))
const ease=n=>clamp(n)**2*(3-2*clamp(n))
const mix=(a,b,t)=>a+(b-a)*t
function updateJourney(){
 const rect=journey.getBoundingClientRect()
 const w=scene.clientWidth,h=scene.clientHeight
 const progress=motion.matches?clamp(-rect.top/(rect.height-h)):0
 const t=clamp((progress-.055)/.9)
 if(motion.matches&&t<.92&&selectedService>=0)showService(-1,false)
 journey.classList.toggle('moving',t>0)
 projects.inert=t>.1
 offer.inert=motion.matches&&t<.92
 projects.style.opacity=1-ease(t/.26)
 offer.style.opacity=motion.matches?ease(t/.18):1
 get('.offer-copy').style.opacity=motion.matches?ease((t-.62)/.28):1
 get('#flight').hidden=!(t>0&&t<1)
 if(t<=0||t>=1){
  targets.forEach(el=>{el.style.opacity=t===1||!motion.matches?1:0;el.style.transform=''})
  return
 }
 const origin=scene.getBoundingClientRect()
 const positions=sources.map((card,i)=>{
  const r=card.getBoundingClientRect()
  const m=new DOMMatrix(getComputedStyle(card).transform)
  return {i,x:r.left+r.width/2-origin.left,y:r.top+r.height/2-origin.top,angle:Math.atan2(m.b,m.a)*180/Math.PI,opacity:+getComputedStyle(card).opacity}
 }).sort((a,b)=>a.x-b.x)
 // Fill the bottom row first so later cards fall into the spaces above.
 const grid=get('#list').getBoundingClientRect()
 const dest=targets.map(el=>({
  x:grid.left-origin.left+el.offsetLeft+el.offsetWidth/2,
  y:grid.top-origin.top+el.offsetTop+el.offsetHeight/2,
  width:el.offsetWidth,height:el.offsetHeight
 }))
 const cardWidth=sources[0].offsetWidth,cardHeight=sources[0].offsetHeight
 const order=w<=650?[4,5,2,3,0,1]:[3,4,5,0,1,2]
 const sequence=[2,3,4,1,5,0,6]
 sequence.forEach((rank,k)=>{
  const {i,x,y,angle,opacity}=positions[rank]
  const face=copies[i]
  const index=order[Math.min(k,5)]
  const end=dest[index]
  const u=clamp((t-k*.095)/.43)
  const travel=ease(u), bend=Math.sin(Math.PI*travel)
  const flip=ease((u-.24)/.54)
  const cx=mix(x,end.x,travel)+(rank<3?1:-1)*Math.min(96,w*.13)*bend
  const cy=mix(y,end.y,travel)+bend*Math.min(100,h*.13)
  const tilt=angle*(1-travel)+bend*(rank<3?9:-9)
  const width=mix(cardWidth,end.width,travel),height=mix(cardHeight,end.height,travel)
  const turn=' rotate('+tilt+'deg) perspective(950px) rotateY('
  Object.assign(face.style,{
   width:width+'px',height:height+'px',
   transform:'translate3d('+cx+'px,'+cy+'px,0) translate(-50%,-50%)'+turn+flip*180+'deg)',
   opacity:flip<.5?mix(opacity,1,ease(u/.32)):0,
   zIndex:7-k
  })
  // The last card folds into the sixth service as it turns edge-on.
  if(k===6)return
  const back=targets[index]
  back.style.opacity=flip>=.5?1:0
  back.style.transform=u===1?'':'translate3d('+(cx-end.x)+'px,'+(cy-end.y)+'px,0)'+turn+(flip-1)*180+'deg) scale('+width/end.width+','+height/end.height+')'
 })
}
let queued=false
function schedule(){
 if(queued)return
 queued=true
 requestAnimationFrame(()=>{queued=false;updateJourney();assembleArc()})
}
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',schedule)
addEventListener('load',schedule)
motion.addEventListener('change',schedule)
document.fonts.ready.then(schedule)
updateJourney()
get('#process').onclick=()=>{
 info.querySelector('h2').textContent='How I work'
 info.querySelector('p').textContent='First we agree on a brief. You review a prototype before development, testing and handover.'
 info.showModal()
}
function setServiceAnchor(){
 const anchor=get('#services')
 if(motion.matches)journey.append(anchor)
 else offer.prepend(anchor)
}
setServiceAnchor()
motion.addEventListener('change',setServiceAnchor)

// Each group shares one silhouette until the project covers start to fan out.
const artwork=get('.story figure')
const layers=document.createElement('div')
layers.id='layers'
layers.setAttribute('aria-hidden','true')
document.body.append(layers)
const pieces=sources.map(()=>{
 const piece=document.createElement('div')
 piece.append(document.createElement('img'))
 layers.append(piece)
 return piece
})
const shapes=[
 {x:.32,y:.595,w:.64,h:.73,angle:-12,r:[28,28,28,28],fill:'var(--mint-band)'},
 {x:.5,y:.5,w:.82,h:.96,angle:0,r:[32,13,24,14],fill:'url("'+artwork.querySelector('img').src+'") 30% center / cover'},
 {x:.555,y:.505,w:.83,h:.79,angle:17,r:[24,18,28,16],fill:'var(--aqua)'}
]
function assembleArc(){
 const box=artwork.getBoundingClientRect()
 const remaining=journey.getBoundingClientRect().top
 const start=remaining-box.top+Math.min(80,box.height*.16)
 const t=motion.matches&&remaining>1?clamp(1-remaining/start):1
 const active=t>0&&t<1
 layers.hidden=!active
 artwork.parentElement.classList.toggle('separating',active)
 projects.classList.toggle('forming',t<1)
 projects.style.setProperty('--arrival',ease((t-.62)/.38))
 if(!active)return
 const slots=sources.map(card=>{
  const r=card.getBoundingClientRect(),css=getComputedStyle(card)
  const m=new DOMMatrix(css.transform)
  return {x:r.left+r.width/2,y:r.top+r.height/2,rotation:Math.atan2(m.b,m.a)*180/Math.PI,alpha:Number(css.opacity),src:card.querySelector('img').src}
 }).sort((a,b)=>a.x-b.x)
 const w=scene.clientWidth,h=scene.clientHeight
 const shrink=ease(t/.49), drift=ease(t/.19)
 const size=Math.min(158,w*.245), cardWidth=sources[0].offsetWidth,cardHeight=sources[0].offsetHeight
 slots.forEach((slot,i)=>{
  const group=i<2?0:i>4?2:1
  const s=shapes[group],dir=group-1,el=pieces[i],img=el.firstChild
  const fan=ease((t-.46-.015*Math.abs(i-3))/(.54-.015*Math.abs(i-3)))
  const reveal=ease((t-.51-.021*Math.abs(i-3))/.27)
  const path=(from,mid,to)=>mix(mix(from,mid,shrink),to,fan)
  const slide=w>800?ease((t-.19)/.30):shrink
  const x=mix(mix(box.left+box.width*s.x+dir*drift*24,w/2+dir*size*1.08,slide),slot.x,fan)
  const y=mix(mix(box.top+box.height*s.y+drift*(group===1?-12:12),h*.54+Math.abs(dir)*16,ease(t/.36)),slot.y,fan)
  const width=path(box.width*s.w,size,cardWidth),height=path(box.height*s.h,size*1.27,cardHeight)
  const radius=s.r.map(n=>mix(width*n/100,18,shrink)+'px').join(' ')+' / '+s.r.map(n=>mix(height*n/100,18,shrink)+'px').join(' ')
  if(img.src!==slot.src)img.src=slot.src
  img.style.opacity=reveal
  const primary=i===0||i===3||i===6
  Object.assign(el.style,{
   width:width+'px',height:height+'px',borderRadius:radius,
   background:s.fill,transform:'translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) rotate('+path(s.angle,dir*6,slot.rotation)+'deg)',
   zIndex:group===1?3:group===0?2:1,
   opacity:(primary?1:ease(fan/.13))*mix(1,slot.alpha,fan),
   border:3*reveal+'px solid white',boxShadow:'0 16px 36px rgba(16,40,41,'+(.14*shrink)+')'
  })
 })
}
assembleArc()

const dial=get('#dial')
const dialMotion=matchMedia('(prefers-reduced-motion: reduce)')
sources.forEach((card,i)=>card.style.setProperty('--offset',-(2+i*4)+'s'))
function setStopped(value){
 projects.classList.toggle('still',value)
 dial.setAttribute('aria-pressed',String(value))
 dial.setAttribute('aria-label','Turn to explore projects. '+(value?'Resume':'Pause')+' rotation')
}
setStopped(dialMotion.matches)
dialMotion.addEventListener('change',()=>setStopped(dialMotion.matches))
function turnDial(degrees){
 const animations=[...sources,get('.rotor')].map(el=>el.getAnimations()[0])
 const time=((animations[0].currentTime+degrees*28000/360)%28000+28000)%28000
 animations.forEach(a=>a.currentTime=time)
}
let grip=null,turned=false
dial.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 const r=dial.getBoundingClientRect()
 grip={x:r.left+r.width/2,y:r.top+r.height/2,px:e.clientX,py:e.clientY,id:e.pointerId}
 turned=false
 dial.setPointerCapture(e.pointerId)
 projects.classList.add('dragging')
}
dial.onpointermove=e=>{
 if(!grip||e.pointerId!==grip.id)return
 const {x,y,px,py}=grip
 if(!turned&&Math.hypot(e.clientX-px,e.clientY-py)<5)return
 turned=true
 const dx=e.clientX-x,dy=e.clientY-y
 const delta=Math.atan2(dy,dx)-Math.atan2(py-y,px-x)
 turnDial(Math.min(Math.hypot(dx,dy),Math.hypot(px-x,py-y))<15?(e.clientX-px)*.7:delta*180/Math.PI)
 grip.px=e.clientX
 grip.py=e.clientY
}
dial.onlostpointercapture=()=>{grip=null;projects.classList.remove('dragging')}
dial.onclick=e=>{if(!turned||!e.detail)setStopped(!projects.classList.contains('still'))}
dial.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault()
  turnDial((e.key==='ArrowRight'?1:-1)*360/7)
 }
}
get('#year').textContent=new Date().getFullYear()
