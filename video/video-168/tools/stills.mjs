// node tools/stills.mjs <out.jpg> <t1,t2,…> [query] [cols]
import {execFileSync} from 'child_process';import fs from 'fs';import path from 'path';
const lib=process.env.LIB;const {openDemo,closeServer}=await import(path.join(lib,'core/render/page.mjs'));
const [out,ts,q='',cols='6']=process.argv.slice(2);const {browser,page}=await openDemo(path.resolve('.'),{w:540,h:960,q});
const d=fs.mkdtempSync('/tmp/st-');let i=0;for(const t of ts.split(',')){await page.evaluate(t=>window.render(t),+t);await page.screenshot({path:`${d}/${String(i++).padStart(3,'0')}.png`})}
await browser.close();closeServer();execFileSync('ffmpeg',['-v','error','-y','-i',`${d}/%03d.png`,'-vf',`tile=${cols}x${Math.ceil(i/cols)}`,'-frames:v','1','-update','1',out]);fs.rmSync(d,{recursive:true});
