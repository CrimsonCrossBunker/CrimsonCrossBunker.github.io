import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const COPY = {
  'zh-Hans': {
    kicker: '快速导航', title: '常用入口', intro: '按游玩、装 Mod、写 Mod、改代码、做翻译和数据查询直接进对应页面。',
    paths: [
      {code: '01', label: '教程', title: '新人教程', desc: '下载安装、启动器设置，以及刚开局前几天怎么活下来。', to: '/docs/newbie/intro', meta: '新手必看'},
      {code: '02', label: '目录', title: '社区 MOD', desc: '看有哪些社区 Mod、谁在维护、适配哪个版本，用启动器直接装。', to: '/mods', meta: '找 Mod'},
      {code: '03', label: '创作', title: '写社区 MOD', desc: '用现在的 Lua 接口写新玩法、跑本地检查并登记分享。', to: '/docs/mod/intro', meta: 'Mod 教程'},
      {code: '04', label: '代码', title: '编译与开发', desc: '配编译环境、跑测试，按仓库规矩提 Pull Request。', to: '/docs/dev/intro', meta: '开发文档'},
      {code: '05', label: '翻译', title: '参与翻译', desc: '不用写代码，直接在 Crowdin 上翻词条或校对游戏里的多语言文本。', to: '/docs/contribute/translation', meta: 'Crowdin'},
      {code: '06', label: '查询', title: '物品与数据查询器', desc: '网页端直接搜当前版本的物品、怪物、合成配方和地形数据。', to: 'https://crimsoncrossbunker.github.io/CCB-GUIDE/', meta: '在线工具'},
    ],
  },
  en: {
    kicker: 'Quick Links', title: 'Where to Go Next', intro: 'Direct links for playing, installing mods, writing Lua mods, building from source, translating, and searching game data.',
    paths: [
      {code: '01', label: 'PLAY', title: 'New player guide', desc: 'Download, set up the launcher, and survive your first days.', to: '/docs/newbie/intro', meta: 'Player guide'},
      {code: '02', label: 'MODS', title: 'Community MODs', desc: 'See available community mods, maintainers, and compatible versions.', to: '/mods', meta: 'Browse mods'},
      {code: '03', label: 'LUA', title: 'Write a Lua MOD', desc: 'Build new mechanics in Lua, validate locally, and list your mod.', to: '/docs/mod/intro', meta: 'Modding docs'},
      {code: '04', label: 'CODE', title: 'Build & develop', desc: 'Set up your compiler, run tests, and submit pull requests.', to: '/docs/dev/intro', meta: 'Dev docs'},
      {code: '05', label: 'L10N', title: 'Translate on Crowdin', desc: 'Translate or proofread in-game strings without writing code.', to: '/docs/contribute/translation', meta: 'Localization'},
      {code: '06', label: 'DATA', title: 'Item & data lookup', desc: 'Search items, monsters, recipes, and terrain data in your browser.', to: 'https://crimsoncrossbunker.github.io/CCB-GUIDE/', meta: 'Web tool'},
    ],
  },
};

export default function HomepageFeatures() {
  const {i18n} = useDocusaurusContext();
  const copy = COPY[i18n.currentLocale] || COPY.en;
  return (
    <section className={styles.paths}>
      <div className="container">
        <header className={styles.head}>
          <div><span>{copy.kicker}</span><Heading as="h2">{copy.title}</Heading></div>
          <p>{copy.intro}</p>
        </header>
        <div className={styles.grid}>
          {copy.paths.map((path) => (
            <Link key={path.code} to={path.to} className={styles.card}>
              <div className={styles.cardTop}><span>{path.code}</span><i>{path.label}</i></div>
              <Heading as="h3">{path.title}</Heading>
              <p>{path.desc}</p>
              <div className={styles.cardFoot}><small>{path.meta}</small><b aria-hidden="true">↗</b></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
