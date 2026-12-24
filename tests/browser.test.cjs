const assert=require('node:assert/strict')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const {chromium}=require('playwright-core')

;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const page=await browser.newPage({viewport:{width:1280,height:800}})
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  await page.goto(pathToFileURL(path.resolve('index.html')).href,{waitUntil:'load',timeout:60000})
  await page.waitForFunction(()=>document.querySelector('#status')?.textContent.includes('棟 OSM 建物'),null,{timeout:30000})
  assert.equal(await page.title(),'成功大學｜校園漫遊模型')
  assert.equal(await page.locator('#places option').count()>100,true)
  assert.equal(await page.locator('#labels').textContent(),'顯示建物名')
  await page.locator('#labels').click()
  assert.equal(await page.locator('#labels').textContent(),'隱藏建物名')
  await page.locator('#places').selectOption({index:1})
  assert.equal(errors.length,0,errors.join('\n'))
  console.log('Browser scene loaded and controls responded.')
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
