import { createContentLoader } from 'vitepress'

interface Guide {
  title: string
  category: string
  date: string
  order: number
  url: string
}

interface Game {
  name: string
  subtitle: string
  cover: string
  url: string
  guides: Guide[]
}

export declare const data: Game[]

export default createContentLoader('games/*/*.md', {
  includeSrc: true,
  transform(pages): Game[] {
    return pages.filter(page => page.url.endsWith('/')).map(({ url, frontmatter }) => {
      const guides = pages
        .filter(page => page.url.startsWith(url) && page.url !== url)
        .map(({ url, src, frontmatter: { category, date, order } }) => {
          const title = src?.match(/^# (.+)$/m)?.[1].trim()
          if (!title || !category || !date) throw new Error(`攻略缺少一级标题、分类或日期：${url}`)
          return {
            title, category, url,
            date: date instanceof Date ? date.toISOString().slice(0, 10) : String(date),
            order: order ?? Number.MAX_SAFE_INTEGER,
          }
        })
        .sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order)
      return {
        name: frontmatter.game,
        subtitle: frontmatter.subtitle,
        cover: frontmatter.cover,
        url,
        guides,
      }
    }).filter(game => game.guides.length > 0)
  },
})
