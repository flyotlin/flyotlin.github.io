import {themes as prismThemes} from 'prism-react-renderer';

const title = "Poru's blog";

export default {
  title,
  tagline: '記錄我的生活、想法以及一些閱讀心得',
  url: 'https://flyotlin.github.io',
  baseUrl: '/',
  organizationName: 'flyotlin',
  projectName: 'flyotlin.github.io',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  i18n: {
    defaultLocale: 'zh-Hant',
    locales: ['zh-Hant'],
  },
  markdown: {
    format: 'detect',
    async parseFrontMatter({defaultParseFrontMatter, ...params}) {
      const parsed = await defaultParseFrontMatter(params);
      const {date} = parsed.frontMatter;
      if (typeof date === 'string' && /(?:Z|[+-]\d{2}:\d{2})$/.test(date)) {
        parsed.frontMatter.date = new Date(date);
      }
      return parsed;
    },
  },
  presets: [
    ['classic', {
      docs: false,
      blog: {
        path: 'content/posts',
        routeBasePath: 'posts',
        archiveBasePath: null,
        blogSidebarCount: 0,
        postsPerPage: 15,
        onInlineTags: 'ignore',
        onUntruncatedBlogPosts: 'ignore',
        feedOptions: {
          type: ['rss'],
          copyright: '© Poru · 內容使用政策：https://flyotlin.github.io/copyright/',
          limit: false,
          title,
          async createFeedItems({defaultCreateFeedItems, ...params}) {
            const items = await defaultCreateFeedItems(params);
            return items.map((item) => ({...item, id: encodeURI(item.id), link: encodeURI(item.link)}));
          },
        },
      },
      theme: {customCss: './src/css/custom.css'},
    }],
  ],
  plugins: ['./plugins/content.mjs'],
  themeConfig: {
    colorMode: {defaultMode: 'light', respectPrefersColorScheme: true},
    navbar: {
      title: 'Poru',
      items: [
        {to: '/posts/', label: '所有文章', position: 'right'},
        {
          type: 'dropdown', label: '歸檔', position: 'right',
          items: [
            {to: '/archives/', label: '歷年歸檔'},
            {to: '/categories/', label: '分類'},
            {to: '/tags/', label: '標籤'},
          ],
        },
        {
          type: 'dropdown', label: '關於', position: 'right',
          items: [
            {to: '/about/', label: '關於'},
            {to: '/cv/', label: 'CV'},
          ],
        },
        {
          type: 'dropdown', label: '其他', position: 'right',
          items: [
            {to: '/txt/', label: '純文字'},
            {href: 'pathname:///index.xml', html: 'RSS', target: '_self'},
            {href: 'pathname:///llms.txt', html: 'llms.txt', target: '_self'},
            {href: 'pathname:///robots.txt', html: 'robots.txt', target: '_self'},
            {to: '/copyright/', label: 'Copyright'},
          ],
        },
        {to: '/search/', label: '搜尋', position: 'right'},
      ],
    },
    footer: {
      copyright: '© 2020–2026 Poru',
      links: [
        {label: '內容使用政策', to: '/copyright/'},
        {label: 'CV', to: '/cv/'},
        {label: '純文字版', to: '/txt/'},
        {html: '<a class="footer__link-item" href="/index.xml">RSS</a>'},
        {html: '<a class="footer__link-item" href="/llms.txt">llms.txt</a>'},
      ],
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['bash', 'cpp', 'rust'],
    },
  },
};
