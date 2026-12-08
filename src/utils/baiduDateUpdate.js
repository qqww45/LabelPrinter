const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

/** Source `index.html` placeholder; replaced at production build. */
export const BAIDU_DATE_UPDATE_PLACEHOLDER = '__BAIDU_DATE_UPDATE__'

/**
 * Baidu `dateUpdate` meta value: calendar date in Asia/Shanghai (YYYY-MM-DD).
 * Override with env `BAIDU_DATE_UPDATE` for reproducible builds/tests.
 * @param {Date} [now]
 * @returns {string}
 */
export function getBaiduDateUpdate(now = new Date()) {
  const override = process.env.BAIDU_DATE_UPDATE
  if (override !== undefined && override !== '') {
    if (!DATE_RE.test(override)) {
      throw new Error(`BAIDU_DATE_UPDATE must be YYYY-MM-DD, got: ${override}`)
    }
    return override
  }
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(now)
}

/** @param {string} date */
export function baiduDateUpdateMetaTag(date) {
  return `<meta name="dateUpdate" content="${date}" />`
}

export const BAIDU_DATE_UPDATE_META_RE =
  /<meta name="dateUpdate" content="\d{4}-\d{2}-\d{2}" \/>/