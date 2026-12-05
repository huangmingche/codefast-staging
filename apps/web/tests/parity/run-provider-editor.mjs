#!/usr/bin/env node
/** Actual official DeepSeek provider editor with fake credential transport. */
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { acceptanceLaunchOptions } from '../../scripts/acceptance-config.mjs'
const app = resolve(import.meta.dirname, '../..')
const requireFromApp = createRequire(resolve(app, 'package.json'))
const puppeteer = requireFromApp('puppeteer-core').default
const vite = await import(requireFromApp.resolve('vite'))
const output = resolve(app, 'dist/parity-evidence/provider-editor')
let browser, server
try {
  await mkdir(output, { recursive: true })
  await vite.build({ configFile: resolve(app, 'vite.parity.config.ts'), logLevel: 'error' })
  server = await vite.preview({ configFile: resolve(app, 'vite.parity.config.ts'), logLevel: 'error', preview: { host: '127.0.0.1', port: 0, strictPort: true } })
  const origin = `http://127.0.0.1:${server.httpServer.address().port}`
  browser = await puppeteer.launch(acceptanceLaunchOptions())
  const shots = []
  for (const locale of ['en', 'zh']) {
    const page = await browser.newPage()
    await page.setViewport({ width: 1440, height: 1000 })
    const errors = []
    page.on('pageerror', error => errors.push(String(error)))
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
    await page.goto(`${origin}/?${new URLSearchParams({ surface: 'provider-editor', locale })}`, { waitUntil: 'networkidle0' })
    try { await page.waitForSelector('.provider-editor-fixture') } catch (error) { console.error('EDITOR DEBUG', JSON.stringify({ body: (await page.evaluate(() => document.body.innerText)).slice(0,1200), errors })); throw error }
    const applyLabel = locale === 'zh' ? '保存' : 'Apply'
    const clickApply = async () => page.evaluate(label => [...document.querySelectorAll('.provider-editor-fixture button')].find(button => button.textContent.trim() === label)?.click(), applyLabel)
    await page.type('input[type="password"]', 'fake-deepseek-key-1')
    await clickApply()
    await page.waitForFunction(() => document.querySelector('[data-testid="credential"]')?.textContent === 'fake-deepseek-key-1')
    const writesAfterSave = await page.$eval('[data-testid="writes"]', element => element.textContent)
    await clickApply()
    await new Promise(resolveWait => setTimeout(resolveWait, 200))
    assert.equal(await page.$eval('[data-testid="credential"]', element => element.textContent), 'fake-deepseek-key-1', `${locale}: blank save keeps key`)
    assert.equal(await page.$eval('[data-testid="writes"]', element => element.textContent), writesAfterSave, `${locale}: blank save does not rewrite settings`)
    await page.evaluate(() => window.__PROVIDER_EDITOR_FIXTURE__.failNext())
    await page.type('input[type="password"]', 'fake-deepseek-key-2')
    await clickApply()
    await page.waitForFunction(text => (document.querySelector('.provider-editor-fixture')?.textContent ?? '').includes(text), {}, 'fixture credential transport failure')
    const enabled = await page.evaluate(label => [...document.querySelectorAll('.provider-editor-fixture button')].some(button => button.textContent.trim() === label && !button.disabled), applyLabel)
    assert.equal(enabled, true, `${locale}: failed save releases busy for retry`)
    await clickApply()
    await page.waitForFunction(() => document.querySelector('[data-testid="credential"]')?.textContent === 'fake-deepseek-key-2')
    // Real settings operations: custom endpoint and catalog persist across remount.
    const baseLabel = locale === 'zh' ? 'API 地址' : 'Base URL'
    const openAdvanced = async () => {
      const label = locale === 'zh' ? '高级设置' : 'Advanced settings'
      const button = await page.waitForSelector(`.provider-editor-fixture section[aria-label=${JSON.stringify(label)}] button[aria-expanded]`)
      if (await button.evaluate(item => item.getAttribute('aria-expanded') === 'false')) await button.click()
      await page.waitForSelector(`input[aria-label=${JSON.stringify(baseLabel)}]`, { visible: true })
    }
    await openAdvanced()
    const modelIdLabel = locale === 'zh' ? '模型 ID' : 'Model ID'
    await page.click(`input[aria-label=${JSON.stringify(baseLabel)}]`)
    await page.type(`input[aria-label=${JSON.stringify(baseLabel)}]`, 'https://owner.example/v1')
    const options = locale === 'zh' ? '模型选项 1' : 'Model options 1'
    await page.click(`button[aria-label=${JSON.stringify(options)}][aria-expanded="false"]`)
    const modelInput = await page.waitForSelector(`input[aria-label=${JSON.stringify(modelIdLabel + ' 1')}]`, { visible: true })
    await modelInput.evaluate(input => { input.focus(); input.select() })
    await page.keyboard.type('custom-model')
    const reenterKey = locale === 'zh' ? '请重新输入 API 密钥以授权该地址。' : 'Re-enter the API key to authorize this endpoint.'
    await page.waitForFunction(text => document.querySelector('.provider-editor-fixture')?.textContent.includes(text), {}, reenterKey)
    await clickApply()
    assert.equal(await page.$eval('[data-testid="endpoint"]', node => node.textContent), '', `${locale}: switching origins requires a new key`)
    assert.equal(await page.$eval('[data-testid="credential"]', node => node.textContent), 'fake-deepseek-key-2')
    await page.type('input[type="password"]', 'fake-owner-key')
    await clickApply()
    await page.waitForFunction(() => document.querySelector('[data-testid="endpoint"]')?.textContent === 'https://owner.example/v1')
    assert.match(await page.$eval('[data-testid="catalog"]', element => element.textContent ?? ''), /custom-model/, `${locale}: custom model persisted`)
    await page.waitForFunction(() => document.querySelector('[data-testid="credential"]')?.textContent === 'fake-owner-key')
    assert.equal(await page.$eval('[data-testid="credential-endpoint"]', node => node.textContent), 'https://owner.example/v1')
    await page.click('[data-testid="remount"]')
    await openAdvanced()
    await page.waitForFunction(label => document.querySelector(`input[aria-label=${JSON.stringify(label)}]`)?.value === 'https://owner.example/v1', {}, baseLabel)
    const shot = resolve(output, `deepseek-editor-${locale}.png`)
    await page.screenshot({ path: shot, captureBeyondViewport: false }); shots.push(shot)
    assert.deepEqual(errors, [])
    await page.close()
  }
  await writeFile(resolve(output, 'report.json'), JSON.stringify({ ok: true, scope: 'actual official DeepSeek ProviderEditor, fake credential transport: save, blank keeps key, failed saves retry, new origins require a key, endpoint and catalog persist', shots }, null, 2))
  console.log(JSON.stringify({ ok: true, screenshots: shots }))
} finally {
  await browser?.close().catch(() => undefined)
  await server?.close().catch(() => undefined)
}
