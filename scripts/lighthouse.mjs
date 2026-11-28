import fs from 'node:fs/promises'
import path from 'node:path'
import lighthouse from 'lighthouse'
import desktopConfig from 'lighthouse/core/config/desktop-config.js'
import { launch } from 'chrome-launcher'
import { preview } from 'vite'
const server = await preview({ preview: { host: '127.0.0.1', port: 4174, strictPort: true } })
const chrome = await launch({
  chromePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  chromeFlags: ['--headless=new', '--disable-gpu', '--no-first-run'],
})
const output = path.resolve('qa/lighthouse')
await fs.mkdir(output, { recursive: true })
const summary = { measuredAt: new Date().toISOString(), environment: 'Local Vite production preview, Chrome headless, Lighthouse simulated throttling, no analytics configured', profiles: {} }
try {
  for (const mode of ['mobile', 'desktop']) {
    const result = await lighthouse('http://127.0.0.1:4174/', { port: chrome.port, output: ['json', 'html'], logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] }, mode === 'desktop' ? desktopConfig : undefined)
    if (!result) throw new Error('Lighthouse returned no report')
    await fs.writeFile(path.join(output, mode + '.json'), result.report[0])
    await fs.writeFile(path.join(output, mode + '.html'), result.report[1])
    const scores = Object.fromEntries(Object.entries(result.lhr.categories).map(([key, value]) => [key, Math.round(value.score * 100)]))
    const failures = Object.values(result.lhr.audits).filter(a => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative').map(a => ({ id: a.id, title: a.title, score: a.score, details: a.details?.items }))
    summary.profiles[mode] = { scores, metrics: { fcp: result.lhr.audits['first-contentful-paint'].displayValue, lcp: result.lhr.audits['largest-contentful-paint'].displayValue, cls: result.lhr.audits['cumulative-layout-shift'].displayValue, tbt: result.lhr.audits['total-blocking-time'].displayValue }, failures }
    console.log(mode + ': ' + JSON.stringify(scores))
  }
  await fs.writeFile(path.join(output, 'summary.json'), JSON.stringify(summary, null, 2))
} finally {
  await chrome.kill()
  await new Promise(resolve => server.httpServer.close(resolve))
}
