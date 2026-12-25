const fs=require('node:fs'),op=require('opentype.js'),{Resvg}=require('@resvg/resvg-js');
const black=op.loadSync('FigtreeBlack.ttf'),bold=op.loadSync('FigtreeBold.ttf'),medium=op.loadSync('FigtreeMedium.ttf');
const logo='../../brand/welockin/logo-mascot.png';
const red='#ff493b',paper='#fceede',white='#fffefd';
const num=x=>+x.toFixed(3);
const b64=src=>fs.readFileSync(src).toString('base64');
const img=(src,x,y,w,h,opts='')=>`<image x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" xlink:href="data:image/png;base64,${b64(src)}" ${opts}/>`;
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const path=(d,opts)=>`<path d="${d}" ${opts}/>`;
function line(s,{y,x=540,size=110,col=white,font=black,spacing=-.021,limit=971,align='middle',sy=1,sw=0}={}){
 const opt={letterSpacing:spacing,kerning:true};let gp=[],cur=0; const bits=s.split('|');
 for (let j=0;j<bits.length;j++){
 const word=bits[j]; if(!word)continue
 const p=font.getPath(word,cur,0,size,opt);gp.push([p,j%2?red:col])
 cur+=font.getAdvanceWidth(word,size,opt);
 }
 let p0=gp[0][0].getBoundingBox().x1,p1=gp.at(-1)[0].getBoundingBox().x2,w=p1-p0;
 const sx=Math.min(1,limit/w);
 const tx=x-sx*(p0+(align==='middle'?w/2:align==='right'?w:0));
 if (sx<.82) console.log('Tight line',s,num(sx));
 return `<g transform="translate(${num(tx)},${y}) scale(${num(sx)} ${sy})">${gp.map(([p,c])=>path(p.toPathData(2),`fill="${c}" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round"`)).join('')}</g>`;
}
function grad(key,col,stops){return `<defs><linearGradient id="${key}" x1="0%" x2="0%" y1="0%" y2="100%">${stops.map(([p,a])=>`<stop offset="${p}%" stop-color="${col}" stop-opacity="${a}"/>`).join('')}</linearGradient></defs>`}
function foot(){return `<defs><clipPath id="logo">${rect(504,1262,72,72,'#fff',16)}</clipPath></defs>`+img(logo,504,1262,72,72,'clip-path="url(#logo)"')+rect(82,1297,396,2,'#fffcf0')+rect(602,1297,396,2,'#fffcf0')}
const svg=(s)=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1080" height="1350" viewBox="0 0 1080 1350">${s}</svg>`;
module.exports={line,grad,rect,black,bold,medium,svg,img,path,foot,paper,red,white}
