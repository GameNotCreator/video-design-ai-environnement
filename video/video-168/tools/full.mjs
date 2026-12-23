// node tools/full.mjs <t> <out.png>   one frame at 1080x1920
import path from 'path';const {openDemo,closeServer}=await import(path.join(process.env.LIB,'core/render/page.mjs'));
const {browser,page}=await openDemo(path.resolve('.'),{w:1080,h:1920});const a=process.argv.slice(2);for(let i=0;i<a.length;i+=2){await page.evaluate(t=>window.render(t),+a[i]);await page.screenshot({path:a[i+1]})}await browser.close();closeServer();
