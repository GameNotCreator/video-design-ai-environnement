// node tools/stills.mjs <out.jpg> <f1,f2,…> [query] [cols] [w]   contact sheet of output frames
import {execFileSync} from 'child_process';import fs from 'fs';import path from 'path';
const {openDemo,closeServer}=await import(path.join(process.env.LIB,'core/render/page.mjs'));
const [out,fs_,q='',cols='6',w='540']=process.argv.slice(2),W=+w;const {browser,page}=await openDemo(path.resolve('.'),{w:W,h:Math.round(W*16/9),q});
const d=fs.mkdtempSync('/tmp/st-');let i=0;for(const f of fs_.split(',')){await page.evaluate(t=>window.render(t),+f/30);await page.screenshot({path:`${d}/${pad(i++)}.png`})}
function pad(n){return String(n).padStart(3,'0')}
await browser.close();closeServer();execFileSync('ffmpeg',['-v','error','-y','-i',`${d}/%03d.png`,'-vf',`tile=${cols}x${Math.ceil(i/cols)}`,'-frames:v','1','-update','1','-q:v','3',out]);fs.rmSync(d,{recursive:true});
