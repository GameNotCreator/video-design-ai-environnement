// Render one approved design system, with distinct text and a different scene for every proposal.
const fs=require('node:fs'), path=require('node:path'), {execFileSync}=require('node:child_process')
const {Resvg}=require('@resvg/resvg-js')
const [input,source,to]=process.argv.slice(2).map(f=>path.resolve(f))
if(!input||!source||!to)throw Error('Usage: node render.cjs content.json background.png folder/')
process.chdir(__dirname)
const {line,grad,rect,black,bold,medium,svg,img,foot,paper,red}=require('./design.cjs')
const ad=JSON.parse(fs.readFileSync(input,'utf8'))
const {hook,guide,steps,end,body}=ad
if(![3,4].includes(hook.length)||steps.length!==3||steps.some(step=>step.length!==3)||body.length!==2||end.length!==2)throw Error('Check the layout in '+input)
let bg=fs.readFileSync(source).toString('base64')
const dim=execFileSync('magick',['identify','-format','%w %h',source],{encoding:'utf8'}).split(' ').map(Number)
const [cols,rows,col,row]=ad.tile||[1,1,0,0]
const [w,h]=[dim[0]/cols,dim[1]/rows]
// Isolate a single photo at source resolution before drawing the two crops.
// This avoids oversized raster layers when positioning a quadrant far off-canvas.
if (cols>1 || rows>1){
 if (!Number.isInteger(w)||!Number.isInteger(h)||col>=cols||row>=rows)throw Error('Bad sheet layout')
 const raster='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+w+'" height="'+h+'"><image x="'+(-col*w)+'" y="'+(-row*h)+'" width="'+dim[0]+'" height="'+dim[1]+'" xlink:href="data:image/png;base64,'+bg+'"/></svg>'
 bg=new Resvg(raster).render().asPng().toString('base64')
}
const photo=(height,anchor,zoom=1)=>{
 const scale=Math.max(1080/w,height/h)*zoom*1.025
 const dx=(1080-w*scale)/2,dy=(height-h*scale)*anchor
 return '<svg x="0" y="0" width="1080" height="'+height+'" overflow="hidden"><defs><clipPath id="photo"><rect width="1080" height="'+height+'"/></clipPath></defs><image clip-path="url(#photo)" x="'+dx+'" y="'+dy+'" width="'+w*scale+'" height="'+h*scale+'" xlink:href="data:image/png;base64,'+bg+'"/></svg>'
}
const fit=(s,n,limit,base=black)=>Math.min(n,limit/base.getAdvanceWidth(s.replaceAll('|',''),1,{kerning:true,letterSpacing:-.02}))
function cover(){
 let start=hook.length===4?518:625
 let s=photo(1350,ad.anchor??.43)+grad('shade','#060302',[[0,0],[15,.04],[28,.18],[42,.5],[51,.72],[70,.89],[95,.98],[100,1]])+rect(0,start,1080,1350-start,'url(#shade)')
 let sz=Math.min(125,...hook.map(t=>fit(t,125,1115)))
 let gap=hook.length===4?96:101
 hook.forEach((text,j)=>s+=line(text,{size:sz,sy:(gap-15)*1.42/sz,spacing:-.018,y:1228-(hook.length-1-j)*gap,limit:962,sw:.74}))
 return s+foot()
}
function tips(){
 let s=rect(0,0,1080,1350,'#100e0d')+photo(446,ad.detail??.46,1.21)
 s+=grad('fade','#100e0d',[[0,0],[20,.1],[50,.48],[85,.96],[100,1]])+rect(0,210,1080,236,'url(#fade)')
 s+=line(guide,{y:474,size:fit(guide,91,1010),sw:.4,spacing:-.025,limit:964})
 steps.forEach((row,j)=>{
   let top=539+j*232
   s+=rect(67,top-22,946,1.6,'#61534d')
   const ty=top+55
   s+=line('0'+(j+1),{x:68,y:ty,size:51,col:red,align:'left',spacing:-.02})
   s+=line(row[0],{x:182,y:ty,size:55,col:paper,align:'left',font:black,limit:830})
   row.slice(1).forEach((l,k)=>s+=line(l,{x:182,y:ty+61+k*53,size:43,col:'#f6f1ea',align:'left',font:medium,limit:842,spacing:-.009}))
 })
 return s+foot()
}
function illustration(){
 const c='#241c18',r='#ae251d'
 const [big,sub,m1,m2,m3]=ad.art
 const t='<g filter="url(#cast)" opacity=".17">'+rect(161,100,758,557,'#501508',36)+'</g>'+rect(161,84,758,557,'#fff7ec',36)
 if(ad.style==='list'){
  let s=t+img('../../brand/welockin/app-icon.png',212,127,100,100)+line(sub,{x:344,y:197,size:58,align:'left',col:c,limit:536})
  ;[m1,m2,m3].forEach((what,i)=>{
   let y=310+119*i
   s+=rect(211,y-60,656,2,'#e3cdb7')+line(what,{x:217,y:y+21,size:54,font:bold,align:'left',col:c,limit:535})
   s+='<g transform="translate(823 '+(y-4)+')" fill="none" stroke="'+r+'" stroke-width="7"><path d="M -19 -2 V -13 a 19 19 0 0 1 38 0 V -2"/><rect x="-29" y="-4" width="58" height="42" rx="10"/><path stroke-linecap="round" d="M0 10V25"/></g>'
  })
  return s
 }
 let s=t+line(sub,{size:43,spacing:.05,col:c,y:193,limit:640})
 s+=line(big,{size:fit(big,215,675),col:r,y:413,limit:680})
 s+=rect(227,475,626,2,'#e5cdb7')
 ;[m1,m2,m3].forEach((item,j)=>s+=line(item,{x:324+j*216,y:562,size:36,col:c,limit:194,font:bold}))
 return s
}
function product(){
 const i=ad.style==="devices"?0:1
 let s=rect(0,0,1080,1350,'#0b0807')
 s+='<defs><radialGradient id="l" cx="50%" cy="135%" r="111%"><stop offset="0%" stop-color="#d0ac92"/><stop offset=".6" stop-color="#ebd7c2"/><stop offset="1" stop-color="#fbf1e5"/></radialGradient><filter id="cast" x="-24%" y="-32%" width="152%" height="200%"><feGaussianBlur stdDeviation="18"/></filter></defs>'+rect(0,0,1080,890,'url(#l)')
 if(i===0){
 s+='<g fill="#41291b" opacity=".44" filter="url(#cast)"><ellipse cx="545" cy="603" rx="130" ry="11"/><ellipse cx="317" cy="653" rx="256" ry="23" transform="rotate(-4 317 653)"/><ellipse cx="867" cy="631" rx="143" ry="10" transform="rotate(6 867 631)"/><ellipse cx="985" cy="678" rx="63" ry="7"/></g>'
 s+='<g fill="#f2e9dd"><rect x="274" y="105" width="564" height="393" rx="17" transform="rotate(.68 274 105)"/><rect x="744" y="265" width="252" height="367" rx="20" transform="rotate(2.35 744 265)"/><rect x="937" y="450" width="105" height="239" rx="18" transform="rotate(3.6 937 450)"/></g>'
 s+='<defs><clipPath id="presentation"><rect x="274" y="105" width="564" height="393" rx="17" transform="rotate(.68 274 105)"/><rect x="744" y="265" width="260" height="367" rx="20" transform="rotate(2.35 744 265)"/><rect x="937" y="450" width="109" height="238" rx="18" transform="rotate(3.6 937 450)"/><path d="M80 375 Q80 361 96 361 L414 357 Q429 358 430 373 L449 606 L577 651 Q581 661 572 664 L191 699 Q181 700 170 693 L96 639 Z M491 493 H619 L622 563 Q622 578 644 589 V600 H484 L496 589 L491 582 Z M412 452 H792 V507 H412Z"/></clipPath></defs>'
 s+=img('devices.png',-14,44,1108,1108*2/3,'clip-path="url(#presentation)"');
 }else{s+=illustration()}
 s+=grad('base','#0d0908',[[0,0],[10,.04],[29,.25],[47,.65],[62,.94],[76,.99],[84,1],[100,1]])+rect(0,i===0?535:606,1080,i===0?440:290,'url(#base)')
 end.forEach((t,k)=>s+=line(t,{size:107,y:845+k*98,sw:.85,limit:966}))
 body.forEach((t,k)=>s+=line(t,{size:42,y:1026+k*53,spacing:-.01,font:medium,col:paper,limit:945}))
 s+=line('GET WELOCKIN',{y:1205,size:48,col:red,font:black,spacing:.006})
 return s+foot()
}
fs.mkdirSync(to,{recursive:true})
for(let [i,draw] of [cover,tips,product].entries()){
 if(process.argv[5]==='--photos-only'&&i===2) continue
 let data=new Resvg(svg(draw())).render().asPng()
 execFileSync('magick',['png:-','-colorspace','sRGB','-sampling-factor','4:4:4','-quality','94','-strip',path.join(to,'0'+(i+1)+'.jpg')],{input:data})
}
