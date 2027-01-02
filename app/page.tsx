'use client';

import {useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent} from 'react';
import Fireworks from './Fireworks';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import event from '../invitation.json';

const art='/assets/valley/';
const couple=event.couple.join(' & ');
const dateObj=new Date(event.dateISO+'T12:00:00Z');
const day=new Intl.DateTimeFormat('en-IN',{weekday:'long',timeZone:'UTC'}).format(dateObj);
const dateNumber=String(dateObj.getUTCDate()).padStart(2,'0');
const month=new Intl.DateTimeFormat('en-IN',{month:'long',timeZone:'UTC'}).format(dateObj);
const year=dateObj.getUTCFullYear();
const scenes=[
 {id:'dawn',name:'The garden',image:'dawn.webp'},
 {id:'promise',name:'The promise',image:'golden.webp'},
 {id:'date',name:'Save the date',image:'golden.webp'},
 {id:'portrait',name:'With love',image:'golden.webp'},
 {id:'river',name:'Journey on the Ganges',image:'dusk.webp'},
 {id:'venue',name:'The celebration',image:'dusk.webp'},
 {id:'night',name:'Until we meet',image:'night.webp'}
];
const shareMessage=()=>[
 '🌸 *सादर आमंत्रण* 🌸',
 event.invitationHindi,
 '📅 दिनांक: '+event.dateHindi,
 '🕒 समय: '+event.timeHindi+' ('+event.time+')',
 '📍 स्थान: '+event.venue+' — '+event.address,
 '💌 सम्पूर्ण निमंत्रण पत्र देखने के लिए नीचे दिए गए लिंक पर क्लिक करें।',
 event.siteUrl+'/?invite=7march',
 'Google Maps: '+event.mapsUrl,
 'स्नेह सहित, '+(event.familyNames||'दोनों परिवार')
].join('\n\n');
function Names(){return <>{event.couple[0]} <em>&amp;</em> {event.couple[1]}</>}
function Monogram(){return <span className="monogram" role="img" aria-label={couple}><b className="monogram-p">{event.couple[0][0]}</b><b className="monogram-s">{event.couple[1][0]}</b><span className="monogram-jewel" aria-hidden="true"/></span>}
function Flourish(){return <div aria-hidden="true" className="flourish"><span/><b>❦</b><span/></div>}
function Icon({name}:{name:'calendar'|'pin'|'download'|'share'|'copy'|'music'|'mute'|'next'|'close'|'clock'}) {
 const paths={calendar:'M7 3v4m10-4v4M4 9h16M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z',pin:'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',share:'M12 16V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2',copy:'M8 8h12v13H8zM16 5V3H4v14h2',music:'M9 18V6l12-3v12M9 18c0 2-5 3-5 0s5-4 5 0Zm12-3c0 2-5 3-5 0s5-4 5 0Z',mute:'M9 18V6l12-3v12M9 18c0 2-5 3-5 0s5-4 5 0Zm12-3c0 2-5 3-5 0s5-4 5 0ZM3 3l18 18',next:'M5 9l7 7 7-7',close:'M6 6l12 12M18 6L6 18',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l4 2'};
 return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
function countdown(){const s=Math.max(0,Math.floor((new Date(event.startISO).getTime()-Date.now())/1000));return [Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60]}
function Countdown(){
 const [current,setCurrent]=useState<number[]|null>(null);
 useEffect(()=>{setCurrent(countdown());const t=setInterval(()=>setCurrent(countdown()),1000);return()=>clearInterval(t)},[]);
 if(current&&current.every(n=>n===0))return <p>The celebration day has arrived!</p>;
 return <div className="countdown" aria-label="Countdown to engagement day">{['Days','Hours','Minutes','Seconds'].map((label,i)=><div key={label}><strong>{current?String(current[i]).padStart(2,'0'):'—'}</strong><span>{label}</span></div>)}</div>
}
function calendarDownload(){
 const clean=(s:string)=>s.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
 const start=new Date(event.startISO).toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z');
 const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z');
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Shivam Pragati//Engagement//EN','BEGIN:VEVENT','UID:shivam-pragati-'+event.dateISO.replaceAll('-','')+'@invitation','DTSTAMP:'+stamp,'DTSTART:'+start,'SUMMARY:'+clean(couple+' Engagement'),'LOCATION:'+clean(event.venue+', '+event.address),'DESCRIPTION:'+clean(event.time+' (IST). Directions: '+event.mapsUrl+' '+event.siteUrl),'END:VEVENT','END:VCALENDAR'].join('\r\n');
 const url=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='Shivam-Pragati-Engagement.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
function goToChapter(id:string){document.getElementById(id)?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start',inline:'nearest'})}
function GoNext({to,children}:{to:string,children:React.ReactNode}){
 return <a href={'#'+to} className="next-chapter" onClick={e=>{e.preventDefault();goToChapter(to)}}><span>{children}</span><Icon name="next"/></a>
}
function RibbonGate({guest,onFinish,onReveal}:{guest:string,onFinish:(details?:boolean)=>void,onReveal:()=>void}){
 const [pull,setPull]=useState(0);
 const [drag,setDrag]=useState({x:0,y:0});
 const [opening,setOpening]=useState(false);
 const started=useRef(false);
 const point=useRef<{x:number,y:number,id:number}|null>(null);
 const pullRef=useRef(0);
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const bow=useRef<HTMLButtonElement>(null);
 const gateRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{gateRef.current?.focus({preventScroll:true});return()=>{if(timer.current)clearTimeout(timer.current)}},[]);
 const release=(details=false,immediate=false)=>{
  if(started.current)return;started.current=true;
  if(!details)onReveal();
  if(immediate||window.matchMedia('(prefers-reduced-motion: reduce)').matches){onFinish(details);return}
  setPull(1);setOpening(true);
  timer.current=setTimeout(()=>onFinish(details),1450);
 };
 const down=(e:PointerEvent<HTMLButtonElement>)=>{if(started.current||e.button!==0)return;point.current={x:e.clientX,y:e.clientY,id:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId);pullRef.current=0;setPull(0);setDrag({x:0,y:0})};
 const move=(e:PointerEvent<HTMLButtonElement>)=>{if(!point.current||point.current.id!==e.pointerId||started.current)return;const dx=e.clientX-point.current.x,dy=e.clientY-point.current.y;const p=Math.min(1,Math.hypot(dx,dy)/105);pullRef.current=p;setPull(p);setDrag({x:Math.max(-145,Math.min(145,dx)),y:Math.max(-90,Math.min(90,dy))});if(p>.88)release()};
 const up=(e:PointerEvent<HTMLButtonElement>)=>{if(!point.current)return;point.current=null;if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);if(pullRef.current>.37||pullRef.current<.06)release();else {setPull(0);pullRef.current=0;setDrag({x:0,y:0})}};
 return <div ref={gateRef} tabIndex={-1} className={'ribbon-gate '+(opening?'untying':'')} role="dialog" aria-modal="true" aria-label="Open the engagement invitation" style={{'--pull':pull,'--drag-x':drag.x+'px','--drag-y':drag.y+'px'} as CSSProperties}>
   <div className="gate-scene" aria-hidden="true"><img src={art+'dawn.webp'} alt=""/></div>
   <div className="gate-vignette" aria-hidden="true"/>
   <div className="gate-inner">
    <div className="gate-book">
     <div className="gate-page">
      <div className="gate-door door-left" aria-hidden="true"/><div className="gate-door door-right" aria-hidden="true"/>
      <div className="gate-gold-frame"/>
      <div className="curtain-edge edge-left" aria-hidden="true"/><div className="curtain-edge edge-right" aria-hidden="true"/>
      <img className="gate-floral" src={art+'vine.webp'} alt="" aria-hidden="true"/>
      <div className="gate-text"><Monogram/><p className="hindi" lang="hi">सादर आमंत्रण</p><h1><Names/></h1><p className="gate-kicker">You are invited to our engagement</p></div>
      <div className="gate-sash" aria-hidden="true"><span/><span/></div>
      <button ref={bow} className="bow-pull" aria-label="Pull the silk ribbon to open the invitation" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={()=>{point.current=null;setPull(0);setDrag({x:0,y:0})}} onClick={e=>{if(e.detail===0)release()}}><img src={art+'bow.webp'} alt="" draggable={false} fetchPriority="high"/></button>
      <div className="gate-instruction"><button className="gate-open" onClick={()=>release()}>Open invitation</button><div className="ribbon-track" aria-hidden="true"><span/></div>{guest&&<small>For {guest}</small>}</div>
     </div>
    </div>
    <button className="gate-skip" onClick={()=>release(true,true)}>Skip to ceremony details</button>
   </div>
 </div>
}
const glowDots=[[12,18],[23,42],[82,20],[73,37],[92,58],[18,72],[66,77],[51,28],[38,87],[6,48],[89,12],[31,23]];
function WorldCamera({active}:{active:number}){
 return <div className={'world-camera scene-'+scenes[active].id} aria-hidden="true">
  {scenes.map((scene,i)=><div key={scene.id} className={'camera-layer camera-'+scene.id+(i===active?' is-active':i<active?' is-past':' is-future')}><img src={art+scene.image} alt="" fetchPriority={i<2?'high':'low'} /></div>)}
  <div className="camera-wash"/>
  <img className="vine vine-left" src={art+'vine.webp'} alt=""/>
  <img className="vine vine-right" src={art+'vine.webp'} alt=""/>
  <div className="fireflies">{glowDots.map(([x,y],i)=><span key={i} style={{left:x+'%',top:y+'%',animationDelay:(i*.61)+'s'}}/>)}</div>
 </div>
}
function PromiseChapter({ready}:{ready:boolean}){
 const ref=useRef<HTMLElement>(null);
 useEffect(()=>{
  if(!ready||!ref.current||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ignoreMobileResize:true});
  const el=ref.current;el.classList.add('motion-enabled');
  const ctx=gsap.context(()=>{
   const mm=gsap.matchMedia();
   mm.add({desktop:'(min-width: 760px)',mobile:'(max-width: 759px)'},self=>{
    const m=!!self.conditions?.mobile;
    const space=()=>Math.min(window.innerWidth*(m ? .22 : .16),m?100:235);
    gsap.set('.rose-ring',{xPercent:-50,yPercent:-50});
    gsap.set('.ring-one',{x:()=>-space(),y:()=>-window.innerHeight*.035,rotation:-13,rotationY:-10});
    gsap.set('.ring-two',{x:space,y:()=>-window.innerHeight*.06,rotation:17,rotationY:10});
    const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:el,start:'top top',end:'bottom bottom',pin:'.promise-stage',pinSpacing:false,pinType:'fixed',anticipatePin:1,scrub:.65,invalidateOnRefresh:true}});
    tl.to('.ring-one',{x:()=>-space()*.59,y:()=>window.innerHeight*.025,rotation:26,rotationY:18,scale:1.06,duration:.52,ease:'power1.inOut'},0)
      .to('.ring-two',{x:()=>space()*.62,y:()=>window.innerHeight*.011,rotation:-23,rotationY:-18,scale:1.04,duration:.52,ease:'power1.inOut'},0)
      .to('.ring-one',{x:()=>-space()*.33,y:()=>window.innerHeight*.062,rotation:58,rotationY:0,scale:.96,duration:.48},.52)
      .to('.ring-two',{x:()=>space()*.37,y:()=>window.innerHeight*.05,rotation:-48,rotationY:0,scale:.96,duration:.48},.52)
      .to('.ring-light',{opacity:1,scale:1.22,duration:.30},.45).to('.ring-light',{opacity:.2,duration:.25},.75)
      .to('.promise-title',{y:-12,duration:1},0)
      .fromTo('.promise-ribbon',{xPercent:-23,yPercent:-12,rotation:-22,opacity:.12,scale:.84},{xPercent:8,yPercent:22,rotation:10,opacity:.8,scale:1.1,duration:.54},0)
      .to('.promise-ribbon',{yPercent:58,rotation:28,opacity:0,duration:.46},.54);
    return()=>tl.kill()
   });
   return()=>mm.revert()
  },el);
  return()=>{ctx.revert();el.classList.remove('motion-enabled')}
 },[ready]);
 return <section id="promise" ref={ref} className="chapter promise-chapter">
   <div className="promise-stage">
    <div className="chapter-copy promise-title"><p className="eyebrow">Beneath the rose-covered arches</p><h2>Two rings.<br/>One promise.</h2><Flourish/><p className="hindi" lang="hi">दो दिल, एक खूबसूरत शुरुआत।</p></div>
    <div className="ring-display" aria-hidden="true"><div className="ring-light" aria-hidden="true"/>
    <div className="promise-ribbon" aria-hidden="true"><span/><span/><span/></div>
    <div className="rose-ring ring-one" aria-hidden="true"><img src={art+'rose-diamond.webp'} alt=""/><span className="ring-spark">✧</span></div>
    <div className="rose-ring ring-two" aria-hidden="true"><img src={art+'rose-band.webp'} alt=""/><span className="ring-spark second">✦</span></div></div>
    <GoNext to="date">Discover our date</GoNext>
   </div>
 </section>
}

function RiverJourney({ready}:{ready:boolean}){
 const ref=useRef<HTMLElement>(null);
 useEffect(()=>{
  if(!ready||!ref.current||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.registerPlugin(ScrollTrigger);
  const el=ref.current;el.classList.add('river-motion');
  const ctx=gsap.context(()=>{
   const stage=el.querySelector<HTMLElement>('.river-stage')!;
   const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{
    trigger:el,start:'top top',end:()=>'+='+Math.max(1,el.offsetHeight-stage.offsetHeight),
    scrub:.3,invalidateOnRefresh:true
   }});
   tl.fromTo('.river-vessel',{'--sail':0},{'--sail':1,duration:1},0)
     .to('.river-intro',{y:-22,opacity:0,duration:.26},.24)
     .fromTo('.river-arrival',{y:24,opacity:0},{y:0,opacity:1,duration:.34},.62)
     .to('.river-progress-fill',{scaleX:1,duration:1},0);

   return()=>tl.kill()
  },el);
  return()=>{ctx.revert();el.classList.remove('river-motion')}
 },[ready]);
 return <section id="river" ref={ref} className="chapter river-chapter">
  <div className="river-stage">
   <div className="river-intro">
    <p className="eyebrow">Varanasi • At golden dusk</p>
    <h2>Across the<br/>sacred river</h2>
    <Flourish/>
    <p>Let the Ganges carry us<br/>toward a new beginning.</p>
   </div>
   <div className="river-arrival">
    <p className="eyebrow">Our journey brings us here</p>
    <h2>Love awaits</h2>
    <Flourish/>
    <p>The celebration is just ahead.</p>
   </div>
   <div className="river-lanterns" aria-hidden="true">{[[42,86],[66,80],[90,94],[78,72],[98,83],[35,93]].map(([x,y],i)=><span key={i} style={{left:x+'%',top:y+'%',animationDelay:i*.53+'s'}}/>)}</div>
   <div className="river-vessel" aria-hidden="true">
    <div className="river-wake"><i/><i/><i/></div>
    <img className="boat-reflection" src={art+'boat.webp'} alt=""/>
    <div className="boat-bob"><img className="boat-hull" src={art+'boat.webp'} alt=""/><span className="boat-glow"/></div>
   </div>
   <div className="river-controls">
    <div className="river-progress" aria-hidden="true"><div className="river-progress-fill"/></div>
    <GoNext to="venue">Swipe to sail</GoNext>
   </div>
  </div>
 </section>
}

export default function Invitation(){
 const [ready,setReady]=useState(false);
 const [opened,setOpened]=useState(false);
 const [active,setActive]=useState(0);
 const [guest,setGuest]=useState('');
 const [playing,setPlaying]=useState(false);
 const [toast,setToast]=useState('');
 const [gallery,setGallery]=useState(false);
 const [blessing,setBlessing]=useState(false);
 const [showSky,setShowSky]=useState(false);
 const launch=useRef<HTMLButtonElement>(null);
 const fireworksAudio=useRef<HTMLAudioElement>(null);
 function launchFireworks(){
  setBlessing(true);
  setShowSky(true);
  const fx=fireworksAudio.current;
  if(!fx||musicOptOut.current||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  fx.currentTime=0;
  fx.volume=.74;
  void fx.play().catch(()=>{ /* Keep the visual effect if audio is unavailable. */ });
 }
 const dismissSky=useCallback(()=>{fireworksAudio.current?.pause();setShowSky(false);launch.current?.focus({preventScroll:true})},[]);
 const audio=useRef<HTMLAudioElement>(null);
 const musicOptOut=useRef(false);
 const closeGallery=useRef<HTMLButtonElement>(null);
 const galleryTrigger=useRef<HTMLButtonElement>(null);
 const activeRef=useRef(0);
 useEffect(()=>{setReady(true);const raw=new URLSearchParams(window.location.search).get('guest');if(raw)setGuest(raw.trim().slice(0,90));window.history.scrollRestoration='manual';if(window.location.hash)window.history.replaceState(null,'',window.location.pathname+window.location.search);window.scrollTo({top:0,behavior:'instant'})},[]);
 useEffect(()=>{if(!ready)return;const before=document.body.style.overflow;document.body.style.overflow=!opened||gallery?'hidden':'';return()=>{document.body.style.overflow=before}},[ready,opened,gallery]);
 useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),3200);return()=>clearTimeout(t)},[toast]);
 useEffect(()=>{if(!gallery)return;closeGallery.current?.focus();const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){setGallery(false);galleryTrigger.current?.focus()}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[gallery]);
 useEffect(()=>{
  if(!opened)return;
  let raf=0;
  const stage=document.querySelector<HTMLElement>('#river .river-stage');
  const update=()=>{
   raf=0;
   if(stage){
    const {top,height}=stage.getBoundingClientRect();
    // Hold the hull at the waterline while the text scrolls away.
    const distance=top/Math.max(1,height);
    const visibility=Math.max(0,1-Math.abs(distance)/(distance < 0 ? .16 : .26));
    stage.style.setProperty('--water-visibility',String(visibility));
    stage.style.setProperty('--water-offset',visibility>0 ? -top+'px' : '0px');
    stage.style.setProperty('--control-visibility',String(Math.max(0,Math.min(1,1+distance*6))));
   }
   const mid=window.innerHeight*.48;let found=0;for(let i=0;i<scenes.length;i++){const rect=document.getElementById(scenes[i].id)?.getBoundingClientRect();if(rect&&rect.top<=mid)found=i}if(found!==activeRef.current){activeRef.current=found;setActive(found)}};
  const onScroll=()=>{if(!raf)raf=requestAnimationFrame(update)};
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);update();
  return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);if(raf)cancelAnimationFrame(raf)}
 },[opened]);
 useEffect(()=>{
  if(!opened||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.registerPlugin(ScrollTrigger);
  const ctx=gsap.context(()=>{
   gsap.utils.toArray<HTMLElement>('.chapter-reveal').forEach(el=>gsap.fromTo(el,{y:30,opacity:.30},{y:0,opacity:1,duration:1.05,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
   gsap.to('.dawn-petals',{yPercent:18,ease:'none',scrollTrigger:{trigger:'#dawn',start:'top top',end:'bottom top',scrub:1}})
  });
  return()=>ctx.revert()
 },[opened]);
 function finish(details=false){const root=document.documentElement;const previous=root.style.scrollBehavior;root.style.scrollBehavior='auto';window.scrollTo(0,0);document.body.style.overflow='';setOpened(true);requestAnimationFrame(()=>requestAnimationFrame(()=>{ScrollTrigger.refresh();const destination=details?document.getElementById('venue')?.offsetTop??0:0;window.scrollTo(0,destination);requestAnimationFrame(()=>{window.scrollTo(0,destination);root.style.scrollBehavior=previous})}))}
 async function startMusic(){if(!audio.current||musicOptOut.current||playing)return;try{audio.current.volume=.34;await audio.current.play();setPlaying(true)}catch{/* A browser may require the separate music button. */}}
 async function toggleMusic(){if(!audio.current)return;if(playing){musicOptOut.current=true;fireworksAudio.current?.pause();audio.current.pause();setPlaying(false)}else{musicOptOut.current=false;try{audio.current.volume=.34;await audio.current.play();setPlaying(true)}catch{setToast('Music could not play. Please try again.')}}}
 async function copy(){try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(shareMessage());else throw Error()}catch{const t=document.createElement('textarea');t.value=shareMessage();t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok){setToast('Could not copy. Please use WhatsApp sharing.');return}}setToast('Invitation details copied')}
 function close(){setGallery(false);setTimeout(()=>galleryTrigger.current?.focus(),0)}
 function replay(){window.history.replaceState(null,'',window.location.pathname+window.location.search);window.scrollTo({top:0,behavior:'instant'});setOpened(false);setActive(0);setBlessing(false);activeRef.current=0}
 const gate=!opened;
 return <>
  <audio ref={fireworksAudio} src="/assets/fireworks.mp3" preload="auto" aria-hidden="true"/>
  <audio ref={audio} src={event.music} preload="none" loop aria-hidden="true"/>
  <WorldCamera active={scenes[active].id==='venue' ? scenes.findIndex(scene=>scene.id==='river') : active}/>
  <main className="valley-story" inert={gate||gallery}>
    <header className={'journey-header '+(active===scenes.length-1?'header-night':'')}><a href="#dawn" aria-label="Return to the garden" onClick={e=>{e.preventDefault();goToChapter('dawn')}}><Monogram/></a><a href="#venue" className="details-link" onClick={e=>{e.preventDefault();goToChapter('venue')}}>Ceremony details <span className="hindi">· विवरण</span></a></header>
    <section className="chapter dawn-chapter" id="dawn">
      <div className="dawn-petals" aria-hidden="true">{glowDots.map(([x,y],i)=><i key={i} style={{left:x+'%',top:y+'%',transform:'rotate('+i*41+'deg)'}}/>)}</div>
      <div className="dawn-copy chapter-copy">
       {guest&&<p className="guest-intro">Dear {guest},</p>}
       <p lang="hi" className="hindi blessing">श्री गणेशाय नमः</p>
       <p className="eyebrow">Together with our families</p>
       <h1><Names/></h1>
       <Flourish/>
       <p className="subtitle">Through a garden of roses,<br/>a beautiful beginning awaits.</p>
       <p className="dawn-date">{event.date} <span>· {event.time}</span><span>· Varanasi</span></p>
      </div>
      <div className="dawn-bottom"><GoNext to="promise">Enter our garden</GoNext></div>
    </section>
    <PromiseChapter ready={opened}/>
    <section className="chapter date-chapter" id="date">
     <div className="date-insert chapter-reveal">
       <p className="eyebrow">A day to remember</p>
       <h2>Save the date</h2><Flourish/>
       <div className="date-number"><span>{day}</span><strong>{dateNumber}</strong><span>{month} {year}</span></div>
       <p className="hindi date-hindi" lang="hi">{event.dateHindi}</p>
       <p className="countdown-label">Until our celebration</p>
       <Countdown/>
       <button className="button-outline" onClick={calendarDownload}><Icon name="calendar"/> Add to calendar</button>
       <p className="date-time">{event.time} <span className="hindi" lang="hi">· {event.timeHindi}</span></p>
     </div>
     <GoNext to="portrait">Meet the couple</GoNext>
    </section>
    <section className="chapter portrait-chapter" id="portrait">
      <div className="portrait-layout chapter-reveal">
       <button className="portrait-frame" ref={galleryTrigger} onClick={()=>setGallery(true)} aria-label="View full engagement portrait"><img src={event.photographs[0]} alt="Shivam and Pragati exchanging rings"/><span className="portrait-zoom">View portrait</span></button>
       <div className="portrait-letter">
        <p className="hindi blessing" lang="hi">श्री गणेशाय नमः</p><Flourish/>
        <h2 lang="hi" className="hindi">सादर आमंत्रण</h2>
        <p lang="hi" className="hindi">{event.invitationHindi}</p>
        <p className="english-letter">We invite you to celebrate this beautiful beginning with us.</p><Flourish/>
        <p className="hindi signature" lang="hi">स्नेह सहित, {event.familyNames||'दोनों परिवार'}</p>
       </div>
      </div>
      <GoNext to="river">Sail the Ganges</GoNext>
    </section>
    <RiverJourney ready={opened}/>
    <section className="chapter venue-chapter" id="venue">
      <div className="venue-letter chapter-reveal">
        <p className="eyebrow">As lanterns light the river</p>
        <h2>The celebration</h2>
        <Flourish/><p className="hindi" lang="hi">शुभ सगाई समारोह</p>
        <p className="venue-name">{event.venue}</p>
        <p className="venue-info">{event.address}</p>
        <div className="event-date"><Icon name="calendar"/><span>{event.date}</span></div>
        <div className="event-date"><Icon name="clock"/><span>{event.time} <small className="hindi" lang="hi">· {event.timeHindi}</small></span></div>
        <a className="button-outline" href={event.mapsUrl} target="_blank" rel="noopener noreferrer"><Icon name="pin"/> Open Google Maps</a>
      </div>
      <GoNext to="night">Follow the lanterns</GoNext>
    </section>
    <section className="chapter night-chapter" id="night">

      <div className="night-copy chapter-copy chapter-reveal">
       <Monogram/><p className="eyebrow">Under the same sky</p>
       <h2>Until we meet</h2><Flourish/>
       <p className="night-message">Your presence will make our beautiful beginning even more special.</p>
       <p className="hindi" lang="hi">आपकी उपस्थिति हमारे लिए अनमोल है।</p>
       <button ref={launch} className="diya-button sky-launch" onClick={launchFireworks}>
        <svg className="burst-symbol" aria-hidden="true" viewBox="0 0 48 48" fill="none" strokeLinecap="round">
         <g strokeWidth="2.6">{Array.from({length:12},(_,i)=><path key={i} transform={'rotate('+i*30+' 24 21)'} stroke={['#ffcb60','#ff8da5','#fff1b4'][i%3]} d={i%2?'M24 14V7':'M24 15V5 M24 2v.3'}/>)}</g>
         <path stroke="#ffca70" strokeWidth="2.4" d="M20 46Q25 39 24 29"/><circle cx="24" cy="21" r="3.2" fill="#fff5cc"/>
        </svg>
        <span>{blessing?'Launch fireworks again':'Light up the sky'}</span>
        <svg className="tap-symbol" aria-hidden="true" viewBox="0 0 48 52" fill="none">
         <circle cx="20" cy="15" r="12" stroke="#ffd697" strokeWidth="2.3" className="tap-ripple"/>
         <circle cx="20" cy="15" r="7" fill="#ffca7133" stroke="#ffd697" strokeWidth="2"/>
         <path className="tap-hand" d="M15.8 32V15a4.2 4.2 0 0 1 8.4 0v9a4 4 0 0 1 7.3 1.5 4 4 0 0 1 7 2.4c3-1.2 6 .8 6 4.4v4.4c0 5.6-3.4 8.3-4.6 12H18.6L6.3 33.3c-2.8-4.3 2.3-8.1 5.7-5.1Z" fill="#fff1cb" stroke="#582338" strokeWidth="1.7" strokeLinejoin="round"/>
        </svg>
       </button>
       {blessing&&<p className="blessing-thanks" role="status" lang="hi">शुभ आशीर्वाद के लिए धन्यवाद।</p>}
       <div className="share-actions">
        <a className="button-night" href={event.portraitCard} download="Shivam-Pragati-Engagement.png"><Icon name="download"/> Save invitation card</a>
        <button className="button-night" onClick={copy}><Icon name="copy"/> Copy invitation details</button>
       </div>
       <button className="replay-link" onClick={replay}>Experience the journey again</button>
       <p className="night-names"><Names/></p>
      </div>
    </section>
  </main>
  {gate&&<RibbonGate guest={guest} onFinish={finish} onReveal={startMusic}/>}
  {opened&&!gallery&&<button className={'music-control '+(active===scenes.length-1?'music-night':'')} aria-label={playing?'Mute music':'Play music'} aria-pressed={playing} onClick={toggleMusic}><Icon name={playing?'music':'mute'}/><span>{playing?'Music on':'Music off'}</span></button>}
  {gallery&&<div className="lightbox" role="dialog" aria-modal="true" aria-label="Engagement portrait" onClick={close}><button ref={closeGallery} aria-label="Close portrait" onClick={close}><Icon name="close"/></button><img src={event.photographs[0]} alt="Shivam and Pragati exchanging rings" onClick={e=>e.stopPropagation()}/></div>}
  {showSky&&<Fireworks names={couple} close={dismissSky}/>}
  {toast&&<div role="status" className="toast">{toast}</div>}
 </>
}
