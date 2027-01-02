import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import cfg from '../invitation.json' with {type:'json'};
const dir='public/assets/';
const tmp=fs.mkdtempSync('/tmp/engagement-card-');
execFileSync('magick',[dir+'engagement-photo.webp',tmp+'/couple.png']);
execFileSync('magick',[dir+'rings.webp',tmp+'/rings.png']);
const couple='data:image/png;base64,'+fs.readFileSync(tmp+'/couple.png').toString('base64');
const rings='data:image/png;base64,'+fs.readFileSync(tmp+'/rings.png').toString('base64');
const ganesha='data:image/png;base64,'+fs.readFileSync('scripts/assets/ganesha.png').toString('base64');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const txt=(x,y,s,size,font='Cormorant Garamond',fill='#754b36',anchor='start',extra='')=>`<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;
const rule=(x,y,w)=>`<path d="M${x} ${y} h${w}" stroke="#bf955e" stroke-width="1.3"/>`;
const img=(url,x,y,w,h)=>`<image href="${url}" xlink:href="${url}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
const wrap=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff9ef"/><stop offset="65%" stop-color="#f6e2d2"/><stop offset="100%" stop-color="#e7b6b5"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#paper)"/>${body}</svg>`;
const date=cfg.date;
const venue=cfg.venue;
const [street,city]=cfg.address.split(', Varanasi, ');
const cityLine='Varanasi, '+city;
const time=cfg.time;
const og=wrap(1200,1000,`
 <rect x="20" y="20" width="1160" height="960" rx="20" fill="none" stroke="#b4864e" stroke-width="3"/>
 <rect x="30" y="30" width="1140" height="940" rx="14" fill="none" stroke="#cc9e68" stroke-width="1.5"/>
 <rect x="694" y="88" width="450" height="824" rx="220" fill="#fff9ed" stroke="#b7884c" stroke-width="2"/>
 <rect x="695" y="305" width="448" height="606" fill="#fff9ed"/>
 <path d="M694 305V912H1144V305" fill="none" stroke="#b7884c" stroke-width="2"/>
 <clipPath id="arch"><path d="M706 900V313a213 213 0 0 1 426 0V900Z"/></clipPath>
 <g clip-path="url(#arch)">${img(couple,706,100,426,800)}</g>
 ${img(ganesha,306,43,116,108)}
 ${txt(364,189,'श्री गणेशाय नमः',39,'Noto Serif Devanagari','#87432d','middle')}
 ${rule(125,220,478)}
 ${txt(364,286,'शुभ सगाई समारोह',53,'Noto Serif Devanagari','#743329','middle')}
 ${txt(364,423,cfg.couple[0]+' &',119,'Great Vibes','#894017','middle')}
 ${txt(364,545,cfg.couple[1],124,'Great Vibes','#894017','middle')}
 ${rule(125,583,478)}
 ${txt(364,646,date,55,'Cormorant Garamond','#532719','middle','font-weight="bold"')}
 ${txt(364,707,time,49,'Cormorant Garamond','#733621','middle','font-weight="bold"')}
 ${txt(364,776,venue,49,'Cormorant Garamond','#532719','middle','font-weight="bold"')}
 ${txt(364,832,street.replace(/, Baragaon$/, ''),41,'Cormorant Garamond','#532719','middle','font-weight="bold"')}
 ${txt(364,878,'Baragaon, Varanasi',41,'Cormorant Garamond','#532719','middle','font-weight="bold"')}
 ${txt(364,924,cityLine.replace('Varanasi, ',''),40,'Cormorant Garamond','#532719','middle','font-weight="bold"')}
 `);
const portrait=wrap(1080,1920,`
 <rect x="28" y="28" width="1024" height="1864" fill="none" stroke="#b78e5e" stroke-width="2.8"/>
 <rect x="39" y="39" width="1002" height="1842" fill="none" stroke="#d0a97b" stroke-width="1.5"/>
 ${rule(300,103,155)}
 ${rule(625,103,155)}
 ${img(ganesha,478,48,124,112)}
 ${txt(540,185,'श्री गणेशाय नमः',37,'Noto Serif Devanagari','#90592c','middle')}
 ${txt(540,294,cfg.couple.join(' & '),93,'Great Vibes','#9c612d','middle')}
 ${img(couple,256.23046875,325,567.5390625,1002)}
 ${rule(175,1350,730)}
 ${txt(540,1410,date,56,'Cormorant Garamond','#714735','middle')}
 ${txt(540,1460,cfg.dateHindi,36,'Noto Serif Devanagari','#754b36','middle')}
 ${txt(540,1516,time,44,'Cormorant Garamond','#714735','middle')}
 ${txt(540,1575,venue,48,'Cormorant Garamond','#714735','middle')}
 ${txt(540,1625,street,35,'Cormorant Garamond','#714735','middle')}
 ${txt(540,1667,cityLine,35,'Cormorant Garamond','#714735','middle')}
 ${rule(175,1700,730)}
 ${txt(540,1748,'प्रगति एवं शिवम की शुभ सगाई के इस मंगल अवसर पर',31,'Noto Serif Devanagari','#754b36','middle')}
 ${txt(540,1792,'आपकी गरिमामयी उपस्थिति एवं आशीर्वाद सादर प्रार्थनीय है।',31,'Noto Serif Devanagari','#754b36','middle')}
 ${txt(540,1846,'With love and blessings from both families',32,'Cormorant Garamond','#754b36','middle')}
 `);
for(const [file,svg] of (process.argv.includes('--card-only')?[['photo-card',portrait]]:process.argv.includes('--preview-only')?[['photo-preview',og]]:[['photo-preview',og],['photo-card',portrait]])){
 fs.writeFileSync(tmp+'/'+file+'.svg',svg);
 execFileSync('inkscape',[tmp+'/'+file+'.svg','--export-type=png','--export-filename='+dir+file+'.png'],{stdio:'inherit'});
}
if(!process.argv.includes('--card-only')) execFileSync('magick',[dir+'photo-preview.png','-strip','-quality','90',dir+'invitation-preview.jpg']);
fs.rmSync(tmp,{recursive:true,force:true});
