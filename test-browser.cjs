const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
(async()=>{
 const server = spawn('python3',['-m','http.server','8767','--bind','127.0.0.1'], {stdio:'ignore'});
 let browser;
 try {
  browser = await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {}),args:['--no-sandbox','--disable-dev-shm-usage']});
  const page=await browser.newPage({viewport:{width:390,height:844}});
  const failures=[];
  page.on('pageerror',err=>failures.push(err.message));
  let external=0;
  await page.route('**/*', route=>{if(!route.request().url().startsWith('http://127.0.0.1:8767/')){external++;return route.abort();}return route.continue();});
  await page.goto('http://127.0.0.1:8767');
  const buttons=page.locator('#scenarios button');
  assert.equal(await buttons.count(),5);
  for(let i=0;i<5;i++){
   await buttons.nth(i).click();
   assert.equal(await buttons.nth(i).getAttribute('aria-pressed'),'true');
   assert.ok((await page.locator('#steps li').count())>=4);
   assert.match(await page.locator('#report').innerText(),/Privacy:/);
  }
  const downloadPromise=page.waitForEvent('download');
  await page.locator('#download').click();
  const download=await downloadPromise;
  assert.equal(download.suggestedFilename(),'support-handoff.txt');
  assert.equal(await page.locator('#widget-status').textContent(),'Not connected. No SDK has been loaded.');
  assert.equal(external,0);
  assert.deepEqual(failures,[]);
  assert.ok(await page.locator('body').evaluate(body=>body.scrollWidth<=window.innerWidth));
  console.log('PASS: mobile scenario selection, handoff generation, report download, no external requests before opt-in, no page errors or overflow');
 } finally {if(browser) await browser.close();server.kill();}
})().catch(error=>{console.error(error);process.exitCode=1;});
