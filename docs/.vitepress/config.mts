import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(defineConfig({
  title: 'Wwweinuo',
  description: '个人技术博客 - 记录学习与思考',
  lang: 'zh-CN',
  base: '/',
  lastUpdated: true,
  cleanUrls: true,
  ignoreDeadLinks: true,

  mermaid: {
    theme: 'base',
    securityLevel: 'strict',
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    themeVariables: {
      primaryColor: '#ecfdf5',
      primaryTextColor: '#2c3e50',
      primaryBorderColor: '#059669',
      lineColor: '#10b981',
      secondaryColor: '#f6f6f7',
      tertiaryColor: '#ffffff',
      noteBkgColor: '#fffbeb',
      noteBorderColor: '#f59e0b',
    },
  },
  mermaidPlugin: {
    class: 'mermaid-diagram',
  },

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#059669' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
  ],

  themeConfig: {
    logo: null,
    search: {
      provider: 'local',
    },
    nav: [
      { text: '博客', link: '/blog/' },
      { text: '归档', link: '/archives/' },
      { text: '标签', link: '/tags/' },
      { text: '友链', link: '/friends/' },
      { text: '关于', link: '/about/' },
      { text: '画廊', link: '/gallery/', activeMatch: '^/gallery(?:/|$)' },
      { text: '游戏攻略', link: '/games/', activeMatch: '^/games(?:/|$)' },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Wwweinuo' },
    ],
    footer: {
      copyright: `© ${new Date().getFullYear()} Wwweinuo`,
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    outline: {
      label: '目录',
      level: [1, 4],
    },
    lastUpdated: {
      text: '最后更新于',
    },
    notFound: {
      title: '页面未找到',
      quote: '你访问的页面不存在，或许可以看看其他文章。',
      linkLabel: '返回首页',
      linkText: '返回首页',
    },
  },
}))
