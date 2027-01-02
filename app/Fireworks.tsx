import {useEffect, useRef} from 'react';

function illuminate(canvas:HTMLCanvasElement){
 const c=canvas.getContext('2d');
 if(!c)return;
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(2,window.devicePixelRatio||1);
 canvas.width=w*d; canvas.height=h*d; c.scale(d,d);
 const unit=Math.min(w,h*.81), start=performance.now();
 const shells=[
  [0,.29,.32,.218],[.18,.71,.32,.218],[.8,.5,.2,.182],
  [1.42,.15,.45,.139],[1.57,.85,.45,.139],[2.05,.5,.35,.35],
  [2.86,.12,.16,.094],[3,.88,.16,.094]
 ];
 const palette=['#ffc88a','#ff98ac','#ffedba','#fda579'];
 const bursts=shells.map(([delay,x,y,r],k)=>({
  delay,x:x*w,y:y*h,heart:k===5,
  stars:Array.from({length:k===5?210:88},(_,i)=>{
   const a=i*2.39996,s=Math.sin(a),v=Math.cos(a),m=r*unit*(k===5?.96+.08*Math.random():.35+.68*Math.random());
   return {x:m*(k===5?s*s*s:s),y:m*(k===5?(-13*v+5*Math.cos(2*a)+2*Math.cos(3*a)+Math.cos(4*a))/16:v),
    life:(k===5?1.95:1.17)+.55*Math.random(),color:palette[(i%4===0?2:k)%4],phase:Math.random()*6};
  })
 }));
 let frame=0;
 function paint(now:number){
  if(!c)return;
  c.clearRect(0,0,w,h);c.globalCompositeOperation='lighter';
  const time=(now-start)/1000;
  for(const b of bursts){
   const t=time-b.delay;
   if(t<0) continue;
   if(t<.82){
    for(let j=0;j<32;j++){
     const u=(t-j*.006)/.82;if(u<0)break;
     const x=w*.5+(b.x-w*.5)*u+Math.sin(u*6)*unit*.024,y=h*.94+(b.y-h*.94)*(1-(1-u)**1.65);
     c.fillStyle='#ffe6a7';c.globalAlpha=(1-j/32)**2;
     c.beginPath();c.arc(x,y,j?1.7:3.4,0,Math.PI*2);c.fill();
    }
    continue;
   }
   const age=t-.82;
   if(age>2.55)continue;
   const a=1-Math.exp(-4*age),tail=1-Math.exp(-4*Math.max(0,age-.055));
   for(const p of b.stars){
    if(age>=p.life)continue;
    const fall=unit*(b.heart?.011:.064),x=b.x+p.x*a,y=b.y+p.y*a+fall*age*age;
    const glow=Math.max(0,Math.min(1,(p.life-age)*1.45))*(.75+.25*Math.cos(age*12+p.phase));
    c.fillStyle=c.strokeStyle=p.color;c.globalAlpha=glow*.59;c.lineWidth=1.15;
    c.beginPath();c.moveTo(b.x+p.x*tail,b.y+p.y*tail+fall*(age-.055)**2);c.lineTo(x,y);c.stroke();
    c.globalAlpha=glow*.12;c.beginPath();c.arc(x,y,5,0,Math.PI*2);c.fill();
    c.globalAlpha=glow;c.fillRect(x-1.1,y-1.1,2.2,2.2);
   }
  }
  if(time<5.6)frame=requestAnimationFrame(paint);
 }
 frame=requestAnimationFrame(paint);
 return ()=>cancelAnimationFrame(frame);
}

export default function Fireworks({names,close}:{names:string;close:()=>void}){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cancel=!reduced&&ref.current?illuminate(ref.current):undefined;
  const timer=setTimeout(close,reduced?2700:5900);
  const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')close()};
  window.addEventListener('keydown',escape);
  return ()=>{cancel?.();clearTimeout(timer);window.removeEventListener('keydown',escape)};
 },[close]);
 return <button autoFocus className="sky-show" onClick={close} aria-label="Close fireworks">
  <canvas ref={ref} aria-hidden="true"/>
  <span className="sky-caption"><span>{names}</span><small lang="hi">आपके आशीर्वाद से जगमगा उठी हमारी दुनिया।</small></span>
  <span className="sky-close" aria-hidden="true">×</span>
 </button>
}