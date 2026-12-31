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
  await page.locator('#walk').click()
  assert.equal(await page.locator('body').getAttribute('data-walking'),'true')
  assert.equal(await page.locator('body').getAttribute('data-fov'),'44')
  await page.locator('#places').selectOption('spot:plaza')
  assert.match(await page.locator('#status').textContent(),/資訊大樓廣場/)
  await page.locator('#places').selectOption('spot:pond')
  assert.match(await page.locator('#status').textContent(),/資工系池塘/)
  await page.locator('#places').selectOption({label:'工業設計系二館'})
  await page.locator('#door-action').waitFor({state:'visible',timeout:10000})
  await page.locator('#door-action').click()
  await page.waitForFunction(()=>document.querySelector('#door-action').textContent.includes('關門'))
  assert.match(await page.locator('#door-action').textContent(),/關門/)
  await page.keyboard.down('w')
  try {
    await page.waitForFunction(()=>document.body.dataset.walkInterior==='true',null,{timeout:20000})
  } finally {await page.keyboard.up('w')}
  await page.locator('#places').selectOption('spot:banyan')
  await page.locator('#places').selectOption({label:'測量系館'})
  await page.locator('#enter-building').click()
  assert.equal(await page.locator('body').getAttribute('data-interior'),'true')
  await page.locator('#plan-floor').selectOption('2')
  assert.match(await page.locator('#status').textContent(),/3F/)
  await page.locator('#exit-building').click()
  assert.equal(await page.locator('body').getAttribute('data-interior'),'false')
  await page.keyboard.down('w')
  await page.waitForTimeout(250)
  await page.keyboard.up('w')
  await page.evaluate(()=>{
    const tap=()=>{
      window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space',bubbles:true,cancelable:true}))
      window.dispatchEvent(new KeyboardEvent('keyup',{code:'Space',bubbles:true,cancelable:true}))
    }
    tap();tap()
  })
  assert.equal(await page.locator('body').getAttribute('data-flying'),'true')
  assert.match(await page.locator('#status').textContent(),/創造模式/)
  await page.evaluate(()=>{
    const tap=()=>{
      window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space',bubbles:true,cancelable:true}))
      window.dispatchEvent(new KeyboardEvent('keyup',{code:'Space',bubbles:true,cancelable:true}))
    }
    tap();tap()
  })
  assert.equal(await page.locator('body').getAttribute('data-flying'),'false')
  await page.locator('#walk').click()
  assert.equal(await page.locator('body').getAttribute('data-walking'),'false')
  assert.equal(errors.length,0,errors.join('\n'))
  console.log('Browser scene loaded and controls responded.')
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
