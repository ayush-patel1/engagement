import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import cfg from '../invitation.json' with {type:'json'};
const dir='public/assets/';
const tmp=fs.mkdtempSync('/tmp/engagement-card-');
execFileSync('magick',[dir+'ring-exchange.webp',tmp+'/couple.png']);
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
const og=wrap(1200,630,`
 <image href="${rings}" xlink:href="${rings}" x="0" y="0" width="1200" height="630" preserveAspectRatio="xMidYMid slice" opacity=".13"/>
 <rect x="19" y="19" width="1162" height="592" fill="none" stroke="#b69060" stroke-width="2"/>
 <rect x="27" y="27" width="1146" height="576" fill="none" stroke="#d3ad7d"/>
 <rect x="777" y="42" width="390" height="546" rx="4" fill="#fff1de" stroke="#b48956" stroke-width="2"/>
 ${img(couple,790,50,364,532)}
 ${txt(68,87,'सगाई समारोह',34,'Noto Serif Devanagari','#884c3a')}
 ${txt(68,129,'ENGAGEMENT INVITATION',22,'Cormorant Garamond','#8a5941','start','letter-spacing="3"')}
 ${rule(68,148,645)}
 ${txt(68,223,cfg.couple[0]+' &',77,'Great Vibes','#9c612d')}
 ${txt(68,301,cfg.couple[1],82,'Great Vibes','#9c612d')}
 ${txt(68,365,date,37,'Cormorant Garamond','#6c4435')}
 ${txt(68,403,time,31,'Cormorant Garamond','#754b36')}
 ${txt(68,443,venue,33,'Cormorant Garamond','#754b36')}
  ${txt(68,474,street,27)}
 ${txt(68,501,cityLine,27)}
 ${rule(68,518,645)}
 ${txt(68,552,'सादर आमंत्रण',27,'Noto Serif Devanagari','#774c37')}
 ${txt(68,580,'With love and blessings from both families',25,'Cormorant Garamond','#754b36')}
 `);
const portrait=wrap(1080,1920,`
 <rect x="28" y="28" width="1024" height="1864" fill="none" stroke="#b78e5e" stroke-width="2.8"/>
 <rect x="39" y="39" width="1002" height="1842" fill="none" stroke="#d0a97b" stroke-width="1.5"/>
 ${rule(300,103,155)}
 ${rule(625,103,155)}
 ${img(ganesha,478,48,124,112)}
 ${txt(540,185,'श्री गणेशाय नमः',37,'Noto Serif Devanagari','#90592c','middle')}
 ${txt(540,294,cfg.couple.join(' & '),93,'Great Vibes','#9c612d','middle')}
 ${img(couple,206,325,668,1002)}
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
for(const [file,svg] of (process.argv.includes('--card-only')?[['illustrated-card-11am',portrait]]:process.argv.includes('--preview-only')?[['illustrated-preview-11am',og]]:[['illustrated-preview-11am',og],['illustrated-card-11am',portrait]])){
 fs.writeFileSync(tmp+'/'+file+'.svg',svg);
 execFileSync('inkscape',[tmp+'/'+file+'.svg','--export-type=png','--export-filename='+dir+file+'.png'],{stdio:'inherit'});
}
fs.rmSync(tmp,{recursive:true,force:true});
