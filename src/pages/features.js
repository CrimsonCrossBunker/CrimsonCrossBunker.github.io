import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import PageHero from '@site/src/components/PageHero';
import styles from './features.module.css';

const COPY = {
  'zh-Hans': {
    layoutTitle: '游戏特色与主要改动',
    description:
      '《大灾变：净化协议》目前的主要改动：底层代码重构、全面改用 Lua 脚本、真实北美大地图、精细载具、SDL3 光影与多人联机。',
    eyebrow: '项目概况',
    heroTitle: '游戏特色与主要改动',
    heroDesc:
      '《大灾变：净化协议》从上游 CDDA 分叉独立维护，按需挑选同步原版不冲突的更新。我们把老旧的底层代码重新拆开整理，用 Lua 脚本彻底换掉了 JSON EOC，并加入了真实北美地图、精细载具驾驶、SDL3 图形渲染和多人联机。',
    download: '下载最新版 ↗',
    roadmap: '开发方向与全阶段纪实',
    statsKicker: '目前规模',
    statsTitle: '仓库现状',
    statsIntro:
      '当前主仓库已经合入主线的实际数字：',
    stats: [
      {
        value: '3,200+',
        label: '拆分整理后的源码文件',
        detail: '拆开延续十多年的老代码耦合，修完迁移期积压的大量旧 Bug。',
      },
      {
        value: '55 个',
        label: '全部迁完 Lua 的内置 Mod',
        detail: '本体与 55 个随游戏内置的大型 Mod（7,200+ 个脚本文件）已全部改用 Lua，旧 EOC 已清零。',
      },
      {
        value: '1,000+',
        label: '已合并 PR',
        detail: '累计 13,000+ 次提交，包含底层重构、新功能开发与上游内容同步。',
      },
      {
        value: '4,400+',
        label: '自动化测试',
        detail: '每次提交自动跑回归测试与模块边界检查，减少改一处坏一片的情况。',
      },
    ],
    pillarsKicker: '核心改动',
    pillarsTitle: '主要改了哪六块',
    pillarsIntro:
      '保留《大灾变》原本的生存底子，重点重做了下面六件事：',
    pillars: [
      {
        code: '01',
        tag: '底层重构',
        title: '拆开十多年的陈旧代码，集中治理后期卡顿',
        desc: '原版代码堆了十几年，游戏逻辑和界面弹窗绑在一起，改一个地方经常连着报错。我们把底层重新拆成职责清楚的模块，清掉了重构与迁移期的大量遗留 Bug；目前正基于新结构重点解决大城区、开车跑图、密集战斗和自动存档时的掉帧。',
      },
      {
        code: '02',
        tag: 'Lua 脚本',
        title: '用 Lua 编程语言全面取代笨重的 JSON EOC',
        desc: '以前写复杂玩法，得在 JSON 里拼几百行嵌套伪代码（EOC）和字符串公式，难写又难查错。现在本体和内置的 55 个大型 Mod 全部改成了原生 Lua 脚本：编辑器有代码提示、报错能直接定位、运行更快，还带跨 Mod 钩子，几个 Mod 改同一块逻辑也不容易打架。',
      },
      {
        code: '03',
        tag: '北美世界',
        title: '真实地理生成的北美地图与贯通高速公路网',
        desc: '除了随机拼块地图，还能生成真实比例的北美大陆。接入了真实地形海拔、水深海岸、矿脉湿地和 611 个气象站的历史气候数据，农作物生长随南北纬度变化，洲际高速公路、立交匝道、城市高架和跨海大桥全部打通，开车远行不用再绕断头路。',
      },
      {
        code: '04',
        tag: '精细载具',
        title: '细腻车身与转向碰撞，还原换挡、转速和空调',
        desc: '车辆不再只是粗糙的整格方块，支持更细腻的车身外形（1/8 格精度）、流线车壳和刚体转向。模拟了手动与自动变速箱、发动机转速扭矩曲线、传动轴、轮胎规格、海拔对油耗的影响，以及可开合引擎盖和车载、建筑冷暖空调。',
      },
      {
        code: '05',
        tag: 'SDL3 画面',
        title: '彩色光影、爆炸冲击波、实验性 3D 与安卓端统一',
        desc: '去掉了老式字符终端，Windows、Linux、macOS 和新版 Android 触控端统一用 SDL3 渲染。支持彩色动态灯光、爆炸火光与冲击波震屏、弹道烟雾、寒冷结霜遮罩，同时在推进实验性 3D 远景渲染和新一代图形界面。',
      },
      {
        code: '06',
        tag: '联机与平衡',
        title: '支持好友联机合作，平衡讲逻辑、不给玩家添堵',
        desc: '改掉了原本写死单机的老结构，支持单机和多人联机，怪物、法术、背包、队友灯光音效、聊天和地图笔记都能同步。机制设计讲现实逻辑、对玩家和怪物双向一致，不搞“为了硬核强行削弱玩家”；内置原创《净化协议》和《FCL》科幻模组，也重做了队友 NPC 的自主行动。',
      },
    ],
    compareKicker: '对比一览',
    compareTitle: '和原版 CDDA 有什么区别',
    compareIntro:
      '直接看两边做法的差别：',
    headers: ['方面', '原版 CDDA', '《大灾变：净化协议》'],
    rows: [
      [
        '底层代码与流畅度',
        '十多年老代码堆在一起，游戏逻辑和弹窗互相卡死，后期容易掉帧',
        '底层重新拆开隔离，清掉大量遗留 Bug，持续治理大城区、开车和自动存档卡顿',
      ],
      [
        '写 Mod 与脚本',
        '在 JSON 里套几百行伪代码（EOC）和字符串算式，难写难排查',
        '全部改用 Lua 编程语言：本体 + 55 个内置大型 Mod 已迁完，带代码提示、清晰报错与跨 Mod 钩子',
      ],
      [
        '大地图与气候',
        '随机区块拼接地形，各地气候与农耕季节基本一样',
        '可选真实北美地图：真实海拔水系、611 个气象站气候、按纬度变化的农作物，以及贯通高速立交与跨海大桥',
      ],
      [
        '载具与驾驶',
        '整格方块拼车，动力和油耗计算比较粗',
        '精细车身外形与刚体转向，模拟手动/自动换挡、发动机转速扭矩、轮胎规格、海拔油耗与冷暖空调',
      ],
      [
        '画面与平台',
        '传统 2D 瓦片与老式字符界面并存',
        '电脑与安卓统一换用 SDL3：彩色光照、爆炸冲击波震屏、弹道烟雾、结霜遮罩与实验性 3D 远景',
      ],
      [
        '单机与联机',
        '底层写死单人模式，没法联机',
        '支持单人与好友联机：战斗、背包、队友灯光音效、聊天与地图笔记同步',
      ],
      [
        '平衡取向与内置内容',
        '不少改动偏向频繁削弱玩家',
        '挑原版好内容同步，拒绝纯添堵的一刀切削弱，规则对玩家与怪物一致；内置《净化协议》《FCL》并重做队友 NPC',
      ],
    ],
    modKicker: 'Mod 兼容',
    modTitle: '外部下载的第三方 Mod 能用吗？',
    modIntro:
      '游戏本体已经自带并用 Lua 重做好了 55 个常用大型 Mod（包括魔法大灾变 Magiclysm、心灵超能 MindOverMatter、Xedra 进化、余波 Aftershock、天岛 Sky Island、FCL 近未来科幻、原创《净化协议》等），装好就能玩。至于从外面找来的第三方 Mod：',
    modPoints: [
      '只加物品、配方、建筑或普通怪物的纯 JSON 数据 Mod：基本能直接放进去用，顶多改一两个字段。',
      '带老版 EOC 脚本的原版 Mod：因为我们已经把笨重的 JSON EOC 彻底换成了 Lua，里面的旧脚本要照着迁移文档改成 Lua 才能跑；反过来，用我们这套 Lua 接口写的新 Mod 也只能在《净化协议》里跑。',
    ],
    modHub: '浏览社区 MOD',
    modMigrate: 'EOC 转 Lua 对照文档 ↗',
    docsBtn: '开发文档 ↗',
    ctaKicker: '下一步',
    ctaTitle: '下载试玩或加群交流',
    ctaDesc: '第一次玩建议先翻一下新人教程；遇到 Bug、想提建议或者来帮忙写代码、画贴图、做翻译，直接看社区页。',
    newbieBtn: '新人教程',
    communityBtn: '进入社区',
  },
  en: {
    layoutTitle: 'Features & What Changed',
    description:
      'What changed in Cataclysm: Cleanwater Bomb—engine code refactor, full Lua scripting replacing JSON EOC, real-scale North America map, detailed vehicles, SDL3 lighting, and co-op.',
    eyebrow: 'OVERVIEW',
    heroTitle: 'Features & What Changed',
    heroDesc:
      'Cataclysm: Cleanwater Bomb is an independently maintained fork of CDDA with selective upstream sync. We untangled the legacy engine code, replaced JSON EOC pseudo-code with real Lua across all 55 bundled mods, and built a real-scale North America map, gear-shifting vehicles, SDL3 visuals, and co-op.',
    download: 'Download latest ↗',
    roadmap: 'Roadmap & chronicle',
    statsKicker: 'CURRENT SCALE',
    statsTitle: 'Repository Snapshot',
    statsIntro:
      'What is currently merged on the main branch:',
    stats: [
      {
        value: '3,200+',
        label: 'Modularized Source Files',
        detail: 'Split a decade of coupled legacy code into isolated modules and cleared migration bugs.',
      },
      {
        value: '55 Mods',
        label: 'Bundled Mods Fully in Lua',
        detail: 'Core data and all 55 bundled mods (7,200+ Lua files) migrated, with 0 legacy C++ EOC left.',
      },
      {
        value: '1,000+',
        label: 'Merged Pull Requests',
        detail: 'Over 13,000 commits across refactoring, new features, and compatible upstream ports.',
      },
      {
        value: '4,400+',
        label: 'Automated Tests',
        detail: 'Regression and module-boundary checks run automatically to catch breakage early.',
      },
    ],
    pillarsKicker: 'CORE CHANGES',
    pillarsTitle: 'Six Major Areas We Reworked',
    pillarsIntro:
      'Keeping the core survival sandbox of Cataclysm while reworking six major parts:',
    pillars: [
      {
        code: '01',
        tag: 'Engine Refactor',
        title: 'Untangled a Decade of Legacy Code to Fix Late-Game Lag',
        desc: 'Years of layered code left gameplay rules tied directly to blocking UI pop-ups. We split the engine into clean modules, cleared migration bugs, and are now optimizing frame drops in big cities, fast driving, heavy fights, and autosaves.',
      },
      {
        code: '02',
        tag: 'Lua Scripting',
        title: 'Real Lua Code Replacing Clumsy Nested JSON EOC',
        desc: 'Writing complex mods used to mean nesting hundreds of lines of pseudo-code inside JSON files. Core data and all 55 bundled mods now use native Lua—with IDE autocomplete, line-accurate errors, faster runtime, and cross-mod hooks so mods do not overwrite each other.',
      },
      {
        code: '03',
        tag: 'North America',
        title: 'Real-Geography North America World & Connected Highways',
        desc: 'Alongside random maps, generate a real-scale North America backed by real elevation, coastlines, wetlands, records from 611 weather stations, latitude-based farming seasons, and connected interstate highways, viaducts, and cross-sea bridges.',
      },
      {
        code: '04',
        tag: 'Vehicles',
        title: 'Finer Vehicle Bodies, Gear Shifting, RPM & Air Conditioning',
        desc: 'Cars go beyond whole-tile boxes with 1/8-tile body shapes and rigid-body turning—simulating manual and automatic gearboxes, engine RPM torque curves, driveshafts, tire specs, altitude fuel consumption, openable hoods, and vehicle/building A/C.',
      },
      {
        code: '05',
        tag: 'SDL3 Graphics',
        title: 'Colored Lighting, Blast Shockwaves, Experimental 3D & Android',
        desc: 'Retired the old terminal text backend and unified Windows, Linux, macOS, and revamped Android touch UI on SDL3—supporting colored dynamic lights, explosion shockwaves, projectile smoke, frost masks, experimental 3D views, and an upcoming graphical UI.',
      },
      {
        code: '06',
        tag: 'Co-op & Balance',
        title: 'Multiplayer Co-op & Logical Rules Without Arbitrary Nerfs',
        desc: 'Play solo or co-op with friends with synced combat, spells, inventories, partner lighting/audio, chat, and map notes. Mechanics follow real-world logic applied equally to players and monsters—bundling Isolation Protocol, FCL, and smarter companion NPCs.',
      },
    ],
    compareKicker: 'SIDE BY SIDE',
    compareTitle: 'How It Differs From Upstream CDDA',
    compareIntro:
      'Direct comparison across the main parts of the game:',
    headers: ['Area', 'Upstream CDDA', 'Cataclysm: Cleanwater Bomb'],
    rows: [
      [
        'Engine Code & Lag',
        'A decade of coupled files with simulation tied to pop-up UI, prone to late-game lag',
        'Refactored modular codebase with UI decoupled, migration bugs cleared, and ongoing city/driving/autosave optimization',
      ],
      [
        'Modding & Scripts',
        'Hundreds of lines of nested pseudo-code (EOC) and math strings in JSON',
        'Native Lua across core + 55 bundled mods, with autocomplete, clear errors, and conflict-free cross-mod hooks',
      ],
      [
        'World Map & Weather',
        'Random stitched map chunks with uniform seasonal farming',
        'Optional real-scale North America: real elevation, 611 weather stations, latitude-based crops, and connected highways & bridges',
      ],
      [
        'Vehicles & Driving',
        'Whole-tile blocky cars with simplified fuel and propulsion',
        '1/8-tile body shapes, rigid turning, manual/auto gearboxes, RPM torque curves, tire specs, altitude fuel use, and A/C',
      ],
      [
        'Graphics & Platforms',
        '2D tiles alongside legacy terminal text UI',
        'Unified SDL3 on PC & Android: colored lights, explosion shockwaves, projectile smoke, frost effects, and experimental 3D',
      ],
      [
        'Solo & Co-op',
        'Hardcoded for single-player only',
        'Solo and co-op multiplayer with synced combat, inventories, partner lighting/audio, chat, and map notes',
      ],
      [
        'Balance & Bundled Mods',
        'Frequent player-targeted nerfs',
        'Syncs good upstream content without arbitrary player nerfs; fair rules for players and monsters, plus Isolation Protocol, FCL & smarter NPCs',
      ],
    ],
    modKicker: 'MOD COMPATIBILITY',
    modTitle: 'Do Third-Party Mods Work?',
    modIntro:
      '55 major mods are already bundled and converted to Lua out of the box (Magiclysm, MindOverMatter, Xedra Evolved, Aftershock, Sky Island, FCL, Isolation Protocol, etc.). For external third-party mods:',
    modPoints: [
      'Pure JSON content mods (items, recipes, buildings, ordinary monsters): usually load directly or need minor field tweaks.',
      'Old mods using JSON EOC scripts: since JSON EOC was replaced by Lua, their scripts need to be converted to Lua using our migration guide; likewise, mods written with our Lua API run only on Cleanwater Bomb.',
    ],
    modHub: 'Browse Community MODs',
    modMigrate: 'EOC-to-Lua Guide ↗',
    docsBtn: 'Developer Docs ↗',
    ctaKicker: 'NEXT',
    ctaTitle: 'Try It Out or Join the Community',
    ctaDesc: 'Check the player guide to install the game, or head to our community page to report bugs and contribute.',
    newbieBtn: 'Player guide',
    communityBtn: 'Community',
  },
};

export default function Features() {
  const {i18n} = useDocusaurusContext();
  const isZh = i18n.currentLocale === 'zh-Hans';
  const copy = COPY[i18n.currentLocale] || COPY.en;
  const docsBase = isZh
    ? 'https://crimsoncrossbunker.github.io/CCB-Docs/'
    : 'https://crimsoncrossbunker.github.io/CCB-Docs/en/';
  const migrateUrl = isZh
    ? 'https://crimsoncrossbunker.github.io/CCB-Docs/api/lua/v1/cookbook/cdda-eoc-migration/'
    : 'https://crimsoncrossbunker.github.io/CCB-Docs/en/api/lua/v1/cookbook/cdda-eoc-migration/';

  return (
    <Layout title={copy.layoutTitle} description={copy.description}>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.heroTitle}
        description={copy.heroDesc}
      >
        <Link
          className="button button--primary button--lg"
          href="https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/releases"
        >
          {copy.download}
        </Link>
        <Link className="button button--outline button--lg" to="/blog/roadmap-and-full-chronicle">
          {copy.roadmap}
        </Link>
      </PageHero>

      <main className={`container ${styles.main}`}>
        <section>
          <div className={styles.heading}>
            <span>{copy.statsKicker}</span>
            <Heading as="h2">{copy.statsTitle}</Heading>
            <p>{copy.statsIntro}</p>
          </div>
          <div className={styles.statsGrid}>
            {copy.stats.map((item) => (
              <article key={item.label} className={styles.statCard}>
                <strong className={styles.statValue}>{item.value}</strong>
                <Heading as="h3" className={styles.statLabel}>
                  {item.label}
                </Heading>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className={styles.heading}>
            <span>{copy.pillarsKicker}</span>
            <Heading as="h2">{copy.pillarsTitle}</Heading>
            <p>{copy.pillarsIntro}</p>
          </div>
          <div className={styles.pillarsGrid}>
            {copy.pillars.map((pillar) => (
              <article key={pillar.code} className={styles.pillarCard}>
                <header>
                  <b>{pillar.code}</b>
                  <span>{pillar.tag}</span>
                </header>
                <Heading as="h3">{pillar.title}</Heading>
                <p>{pillar.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className={styles.heading}>
            <span>{copy.compareKicker}</span>
            <Heading as="h2">{copy.compareTitle}</Heading>
            <p>{copy.compareIntro}</p>
          </div>
          <div className={styles.tableWrap}>
            <table className={styles.compareTable}>
              <thead>
                <tr>
                  {copy.headers.map((header) => (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {copy.rows.map(([dim, cdda, ccb]) => (
                  <tr key={dim}>
                    <td className={styles.dimCell}>{dim}</td>
                    <td className={styles.cddaCell}>{cdda}</td>
                    <td className={styles.ccbCell}>{ccb}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <div className={styles.modBox}>
            <span>{copy.modKicker}</span>
            <Heading as="h2">{copy.modTitle}</Heading>
            <p>{copy.modIntro}</p>
            <ul className={styles.modList}>
              {copy.modPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className={styles.modActions}>
              <Link className="button button--primary" to="/mods">
                {copy.modHub}
              </Link>
              <Link className="button button--outline" href={migrateUrl}>
                {copy.modMigrate}
              </Link>
              <Link className="button button--outline" href={docsBase}>
                {copy.docsBtn}
              </Link>
            </div>
          </div>
        </section>

        <aside className={styles.cta}>
          <div>
            <span>{copy.ctaKicker}</span>
            <Heading as="h2">{copy.ctaTitle}</Heading>
            <p>{copy.ctaDesc}</p>
          </div>
          <div className={styles.ctaActions}>
            <Link className="button button--primary button--lg" to="/docs/newbie/intro">
              {copy.newbieBtn}
            </Link>
            <Link className="button button--outline button--lg" to="/community">
              {copy.communityBtn}
            </Link>
          </div>
        </aside>
      </main>
    </Layout>
  );
}
