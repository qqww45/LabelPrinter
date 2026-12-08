/** MIIT ICP 备案 — 静态 SEO 壳与 Vue 页脚共用，勿在别处改写备案号。 */
export const ICP_BEIAN_NUMBER = '粤ICP备20041194号-2'
export const ICP_BEIAN_URL = 'https://beian.miit.gov.cn/#/Integrated/recordQuery'
export const ICP_BEIAN_LINK_TITLE = '工业和信息化部 ICP/IP 地址/域名信息备案管理系统'

/** 无 JS / prerender 首屏页脚：备案号 + 主要营销内链，供百度等不执行 Vue 的爬虫读取。 */
export function renderStaticSeoFooterHtml() {
  return `<footer id="seo-static-footer" class="seo-static-footer" lang="zh-CN">
    <nav class="seo-static-footer-nav" aria-label="站点导航">
      <a href="/">首页</a>
      <a href="/templates">模板库</a>
      <a href="/help">帮助</a>
      <a href="/use-cases/price-tag">价签场景</a>
      <a href="/en">English</a>
      <a href="/privacy">隐私说明</a>
    </nav>
    <p class="seo-static-footer-beian">
      <a href="${ICP_BEIAN_URL}" target="_blank" rel="noopener noreferrer" title="${ICP_BEIAN_LINK_TITLE}">${ICP_BEIAN_NUMBER}</a>
    </p>
  </footer>`
}