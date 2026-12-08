import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  ICP_BEIAN_LINK_TITLE,
  ICP_BEIAN_NUMBER,
  ICP_BEIAN_URL,
  renderStaticSeoFooterHtml
} from '../src/utils/siteBeian.js'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')

function assert(cond, msg) {
  if (!cond) throw new Error(msg)
}

const footer = renderStaticSeoFooterHtml()
assert(footer.includes(ICP_BEIAN_NUMBER), 'static footer has beian number')
assert(footer.includes(ICP_BEIAN_URL), 'static footer has miit link')
assert(footer.includes('target="_blank"'), 'static footer new tab')
assert(footer.includes('rel="noopener noreferrer"'), 'static footer rel')
assert(footer.includes(`title="${ICP_BEIAN_LINK_TITLE}"`), 'static footer title')
assert(footer.includes('id="seo-static-footer"'), 'static footer id')
assert(footer.includes('href="/templates"'), 'static footer internal links')

const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
assert(indexHtml.includes(ICP_BEIAN_NUMBER), 'index.html shell has beian')
assert(indexHtml.includes(ICP_BEIAN_URL), 'index.html shell has miit href')
assert(indexHtml.includes('id="seo-static-footer"'), 'index.html static footer')

/** @param {string} rel */
function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8')
}

for (const rel of ['src/components/site/SiteFooter.vue', 'src/components/WelcomeGate.vue']) {
  const src = read(rel)
  assert(!src.includes('粤ICP备'), `${rel} must use siteBeian constants, not literal number`)
  assert(src.includes('ICP_BEIAN_NUMBER'), `${rel} imports beian constant`)
}

console.log('siteBeian ok')