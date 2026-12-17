import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'

const OUT_DIR = path.resolve('docs/assets')
const DOCS_SITE_DIR = path.resolve('docs-site/public/showcase')
fs.mkdirSync(OUT_DIR, { recursive: true })
fs.mkdirSync(DOCS_SITE_DIR, { recursive: true })

const chrome = spawn(
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  [
    '--headless=new',
    '--remote-debugging-port=9235',
    '--window-size=1440,900',
    '--no-first-run',
    '--hide-scrollbars',
    '--user-data-dir=/tmp/sg-chrome-shots',
    'about:blank',
  ],
  { stdio: 'ignore' },
)

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function run() {
  const pages = await (await fetch('http://127.0.0.1:9235/json')).json()
  const page = pages.find((p) => p.type === 'page')
  const ws = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise((r) => ws.addEventListener('open', r))

  let id = 1
  const call = (method, params = {}) =>
    new Promise((res, rej) => {
      const mid = id++
      const onMsg = (e) => {
        const d = JSON.parse(e.data)
        if (d.id === mid) {
          ws.removeEventListener('message', onMsg)
          if (d.error) rej(new Error(d.error.message))
          else res(d.result)
        }
      }
      ws.addEventListener('message', onMsg)
      ws.send(JSON.stringify({ id: mid, method, params }))
    })

  const evalJs = async (expression) =>
    (await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }))
      ?.result?.value

  const setViewport = (width, height, deviceScaleFactor = 1.5) =>
    call('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor,
      mobile: false,
    })

  const snap = async (filename) => {
    const { data } = await call('Page.captureScreenshot', { format: 'png' })
    const buf = Buffer.from(data, 'base64')
    const outPath = path.join(OUT_DIR, filename)
    fs.writeFileSync(outPath, buf)
    fs.writeFileSync(path.join(DOCS_SITE_DIR, filename), buf)
    const kb = Math.round(buf.length / 1024)
    console.log(`Saved docs/assets/${filename} & docs-site/public/showcase/${filename} (${kb} KB)`)
  }

  await call('Page.enable')
  await call('Runtime.enable')

  // 1. Web Admin — Dashboard (Light)
  await setViewport(1380, 860, 1.5)
  await call('Page.navigate', { url: 'http://localhost:5173' })
  await sleep(1600)
  await evalJs(
    `document.documentElement.setAttribute("data-theme", "light"); localStorage.setItem("shygon-theme", "light");`,
  )
  await sleep(450)
  await snap('web-dashboard-light.png')

  // 2. Web Admin — Charts Center (Dark)
  await evalJs(
    `(() => { const b = [...document.querySelectorAll(".nav__child")].find(x => x.textContent.includes("数据图表中心")); if (b) b.click(); })()`,
  )
  await sleep(650)
  await evalJs(`document.querySelector(".theme-pill")?.click()`)
  await sleep(750)
  await snap('web-charts-dark.png')

  // 3. Web Admin — Components Library (Light)
  await evalJs(`document.querySelector(".theme-pill")?.click()`)
  await sleep(450)
  await evalJs(
    `(() => { const b = [...document.querySelectorAll(".nav__child")].find(x => x.textContent.includes("组件全景库")); if (b) b.click(); })()`,
  )
  await sleep(750)
  await snap('web-components-light.png')

  // 4. Web Admin — Login View (Light)
  await evalJs(
    `sessionStorage.setItem("shygon-admin-auth", "logged-out"); localStorage.removeItem("shygon-admin-auth"); location.reload();`,
  )
  await sleep(1500)
  await snap('web-login-light.png')

  // 5. Mobile H5 — Home (Light)
  await setViewport(1120, 920, 1.5)
  await call('Page.navigate', { url: 'http://localhost:5174' })
  await sleep(1500)
  await evalJs(`document.documentElement.setAttribute("data-theme", "light");`)
  await sleep(450)
  await snap('mobile-home-light.png')

  // 6. Mobile H5 — Explore & Touch Charts (Dark)
  await evalJs(
    `(() => {
      const items = [...document.querySelectorAll(".sm-tabbar button, .sm-dock button")];
      const b = items.find(x => x.textContent.includes("发现"));
      if (b) b.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, clientX: b.getBoundingClientRect().left + 10, clientY: b.getBoundingClientRect().top + 10 }));
      if (b) b.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, clientX: b.getBoundingClientRect().left + 10, clientY: b.getBoundingClientRect().top + 10 }));
      if (b) b.click();
    })()`,
  )
  await sleep(650)
  await evalJs(
    `(() => {
      const b = [...document.querySelectorAll("button")].find(x => x.textContent.includes("暮林") || x.textContent.includes("暗色"));
      if (b) b.click();
    })()`,
  )
  await sleep(650)
  await snap('mobile-explore-dark.png')

  ws.close()
}

setTimeout(async () => {
  try {
    await run()
  } catch (e) {
    console.error(e)
    process.exitCode = 1
  } finally {
    chrome.kill()
    setTimeout(() => process.exit(process.exitCode ?? 0), 150)
  }
}, 1800)
