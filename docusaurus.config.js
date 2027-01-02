// @ts-check
// Docusaurus 配置 - 《大灾变：净化协议》（Cataclysm: Cleanwater Bomb）官方网站

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Cataclysm: Cleanwater Bomb',
  tagline: '在末日中活下去，也亲手塑造它',
  favicon: 'img/favicon.ico',

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],

  plugins: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['zh'],
        indexBlog: true,
        indexPages: true,
        docsRouteBasePath: '/docs',
      },
    ],
    [
      '@docusaurus/plugin-content-blog',
      {
        id: 'legacy-archive',
        path: 'blog-archive',
        routeBasePath: 'blog-archive',
        blogTitle: '早期每日动态归档（2026.06 – 2026.12）',
        blogDescription: '《大灾变：净化协议》2026 年 6 月至 12 月每日自动生成提交归档记录',
        postsPerPage: 20,
        blogSidebarTitle: '历史每日归档',
        blogSidebarCount: 30,
        feedOptions: {type: null},
        onInlineTags: 'ignore',
        onInlineAuthors: 'ignore',
        onUntruncatedBlogPosts: 'ignore',
      },
    ],
  ],

  future: {
    v4: true,
  },

  url: 'https://crimsoncrossbunker.github.io',
  baseUrl: '/',

  organizationName: 'CrimsonCrossBunker',
  projectName: 'CrimsonCrossBunker.github.io',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'warn',

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans', 'en'],
    localeConfigs: {
      'zh-Hans': {label: '简体中文'},
      en: {label: 'English'},
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl:
            'https://github.com/CrimsonCrossBunker/CrimsonCrossBunker.github.io/tree/main/',
        },
        blog: {
          showReadingTime: true,
          blogTitle: '项目动态',
          blogDescription: '《大灾变：净化协议》独立开发方向、按月归档的月度总结与每周开发周报',
          postsPerPage: 'ALL',
          blogSidebarTitle: '动态目录',
          blogSidebarCount: 'ALL',
          processBlogPosts: async ({blogPosts}) => {
            return [...blogPosts].sort((a, b) => {
              const aPin = a.metadata.frontMatter?.pinned ? 1 : 0;
              const bPin = b.metadata.frontMatter?.pinned ? 1 : 0;
              if (bPin !== aPin) return bPin - aPin;
              const aOrder = Number(a.metadata.frontMatter?.pin_order ?? 999);
              const bOrder = Number(b.metadata.frontMatter?.pin_order ?? 999);
              if (aPin && aOrder !== bOrder) return aOrder - bOrder;
              return new Date(b.metadata.date).getTime() - new Date(a.metadata.date).getTime();
            });
          },
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl:
            'https://github.com/CrimsonCrossBunker/CrimsonCrossBunker.github.io/tree/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'ignore',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        defaultMode: 'dark',
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: '大灾变：净化协议',
        logo: {
          alt: '《大灾变：净化协议》Logo',
          src: 'img/logo.png',
        },
        items: [
          {to: '/features', label: '游戏特色', position: 'left'},
          {to: '/mods', label: '社区 MOD', position: 'left'},
          {
            type: 'dropdown',
            label: '教程指南',
            position: 'left',
            items: [
              {type: 'docSidebar', sidebarId: 'newbieSidebar', label: '新人游玩教程'},
              {type: 'docSidebar', sidebarId: 'modSidebar', label: '制作社区 MOD'},
              {type: 'docSidebar', sidebarId: 'devSidebar', label: '编译与开发教程'},
              {type: 'docSidebar', sidebarId: 'contributeSidebar', label: '参与贡献指南'},
            ],
          },
          {to: '/team', label: '管理与制度', position: 'left'},
          {to: '/blog', label: '动态', position: 'left'},
          {to: '/community', label: '社区', position: 'left'},
          {
            href: 'https://crimsoncrossbunker.github.io/CCB-GUIDE/',
            label: '物品维基 ↗',
            position: 'right',
          },
          {
            href: 'https://crimsoncrossbunker.github.io/CCB-Docs/',
            label: '开发文档 ↗',
            position: 'right',
          },
          {
            href: 'https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb',
            label: 'GitHub ↗',
            position: 'right',
          },
          {type: 'localeDropdown', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: '教程与文档',
            items: [
              {label: '新人教程', to: '/docs/newbie/intro'},
              {label: '开发者教程', to: '/docs/dev/intro'},
              {label: 'MOD 制作教程', to: '/docs/mod/intro'},
              {label: '社区 MOD', to: '/mods'},
              {label: '贡献指南', to: '/docs/contribute/intro'},
            ],
          },
          {
            title: '社区与治理',
            items: [
              {label: '管理与制度', to: '/team'},
              {label: '社区', to: '/community'},
              {label: 'Crowdin 翻译平台', href: 'https://zh.crowdin.com/project/cataclysm-cleanwater-bomb'},
              {label: 'Discord', href: 'https://discord.gg/tUG9MFwCqf'},
              {label: 'Reddit', href: 'https://www.reddit.com/r/CataclysmCB/'},
            ],
          },
          {
            title: '项目生态',
            items: [
              {label: '项目动态', to: '/blog'},
              {label: '开发方向与全阶段纪实', to: '/blog/roadmap-and-full-chronicle'},
              {label: '游戏特色与对比', to: '/features'},
              {label: '《净化协议》主仓库', href: 'https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb'},
              {label: '游戏资料指南 (CCB-GUIDE)', href: 'https://crimsoncrossbunker.github.io/CCB-GUIDE/'},
              {label: '双语开发文档 (CCB-Docs)', href: 'https://crimsoncrossbunker.github.io/CCB-Docs/'},
              {label: '社区 MOD 目录 (CCB-MOD)', href: 'https://crimsoncrossbunker.github.io/CCB-MOD/'},
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Cataclysm: Cleanwater Bomb`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['json', 'bash', 'cpp', 'lua'],
      },
    }),
};

export default config;
