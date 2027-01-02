import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import HomepageCarousel from '@site/src/components/HomepageCarousel';
import styles from './index.module.css';

const COPY = {
  'zh-Hans': {
    eyebrow: '开源末日生存游戏 · 基于 CDDA 独立维护',
    titleTop: '大灾变：',
    titleAccent: '净化协议',
    lead: '从《大灾变》（CDDA）分叉出来的回合制末日生存游戏。我们把延续十多年的老旧底层代码拆开重做，用 Lua 脚本换掉了笨重的 JSON EOC，并加上了真实北美地图、精细载具驾驶、SDL3 动态光影和多人联机。',
    play: '新人教程',
    download: '下载游戏 ↗',
    features: '全部改动说明',
    pillars: [
      ['底层代码重构', '拆开旧代码耦合，集中修掉迁移期积压的大量 Bug'],
      ['全面改用 Lua', '不用再写几百行嵌套 JSON，内置 55 个 Mod 已全部迁完'],
      ['北美地图与新载具', '真实地形气候、贯通高速公路，支持换挡与细腻转向'],
      ['SDL3 画面与联机', '彩色光影、爆炸冲击波、实验性 3D，支持联机与安卓端'],
    ],
    hudTag: '目前开发进度',
    hudState: '持续更新',
    hudTitle: '目前开发进度',
    metrics: [
      {val: '底层重构', label: '旧代码拆分清理已完成'},
      {val: '55 个内置 Mod', label: '全部改用 Lua 脚本'},
      {val: '电脑 + 安卓', label: 'Windows / Linux / macOS / Android'},
      {val: '支持联机', label: '可单人玩，也可和朋友联机'},
    ],
    subsystems: [
      [
        '底层重构与修 Bug',
        '清掉十多年攒下的代码耦合，修完重构和玩法迁移中的大量旧问题',
        '已完成',
      ],
      [
        'Lua 脚本替代 EOC',
        '写复杂玩法直接用 Lua 编程语言，带代码提示、跨 Mod 钩子和清晰报错',
        '已完成',
      ],
      [
        '后期卡顿优化',
        '正在重点处理大城区、开车跑图、密集战斗和自动存档时的掉帧',
        '进行中',
      ],
      [
        '新界面、实验 3D 与联机打磨',
        '推进新一代图形界面、实验性 3D 渲染、贴图补齐与长时间联机稳定性',
        '进行中',
      ],
    ],
    hudLinks: [
      {label: '和原版的详细对比 →', to: '/features'},
      {label: '管理结构与规矩 →', to: '/team'},
      {label: '官方社区 →', to: '/community'},
    ],
    changesKicker: '项目特色',
    changesTitle: '主要改了什么',
    changesDesc: '挑最影响游玩和写 Mod 的几件事说：',
    changesMoreBtn: '查看和原版 CDDA 的对比表 →',
    changes: [
      {
        code: '01',
        badge: '底层重构',
        title: '清掉十多年的老代码包袱，专治后期卡顿',
        desc: '原版十几年的老代码互相缠绕，改一处容易坏一片。我们把底层拆成了互不干扰的模块，集中修了重构和迁移里的大量旧 Bug；现在正基于这套新底子优化大城区、高速开车、密集战斗和自动存档时的掉帧。',
      },
      {
        code: '02',
        badge: 'Lua 脚本',
        title: '用真正的 Lua 语言换掉几百行嵌套 JSON',
        desc: '去掉了老旧笨重的 JSON EOC。以前做复杂玩法得在 JSON 里硬套几百行伪代码，很难查错；现在本体和内置的 55 个大型 Mod 全部改用 Lua，编辑器自带代码提示、报错直接指到行、运行更快，多个 Mod 一起开也不容易互相覆盖冲突。',
      },
      {
        code: '03',
        badge: '北美世界',
        title: '按真实地理生成的北美地图与贯通高速网',
        desc: '在随机地图之外提供真实比例的北美世界。接入了真实地形海拔、水系海岸、611 个气象站的气候记录和南北生态带，种地随纬度变化，高速公路、立交高架和跨海大桥全程贯通，能一路开车跑长途。',
      },
      {
        code: '04',
        badge: '精细载具',
        title: '车不再是粗糙方块，带换挡、转速和空调',
        desc: '重做了车身轮廓和转向碰撞，不再局限于整格方块拼车。模拟了手动与自动挡、发动机转速扭矩、传动轴、轮胎规格、高海拔油耗，还有能打开的引擎盖以及车载、室内冷暖空调。',
      },
      {
        code: '05',
        badge: 'SDL3 画面',
        title: '动态光影、爆炸冲击波、实验性 3D 与手机端',
        desc: '去掉了老式字符终端，电脑端和新版安卓触控端统一换到 SDL3 图形底座。加入了彩色动态光照、爆炸火光与冲击波震屏、弹道烟雾和寒冷结霜画面，同时在做实验性 3D 远景和新一代图形界面。',
      },
      {
        code: '06',
        badge: '联机与平衡',
        title: '支持好友联机，规则讲逻辑、不刻意折腾玩家',
        desc: '改掉了老架构只能单人玩的限制，支持多人联机，怪物、背包、队友灯光音效和地图笔记都能同步。平衡上不搞“为了真实一刀切削弱玩家”，规则对玩家和怪物一视同仁；内置原创《净化协议》与《FCL》，也重做了更聪明的队友 NPC。',
      },
    ],
    field: '实机画面',
    gallery: '游戏截图',
    galleryDesc: '当前版本的地形、载具、光影与日常生存画面。',
    roadmapKicker: '开发路线',
    roadmapTitle: '正在做与接下来的方向',
    roadmapDesc: '底层重构和 55 个内置 Mod 的 Lua 迁移已经收尾，接下来的精力主要放在下面三块：',
    roadmapBtn: '查看完整开发方向与全阶段 PR 纪实 →',
    roadmapStages: [
      {
        code: '当前重点',
        badge: '正在做',
        title: '专治后期卡顿、清迁移尾声 Bug 与补齐贴图',
        desc: '集中压降大城区、高速开车、密集战斗和自动存档时的掉帧；结合社区 Bug 跟踪表清理重构与 Lua 迁移留下的边角问题，补齐默认游玩路径缺失的载具与物品贴图。',
      },
      {
        code: '下一阶段',
        badge: '近期推进',
        title: '扩展社区 Lua MOD 生态、新界面与联机稳定性',
        desc: '完善 Lua Mod 脚手架与官方示例，降低社区作者写新玩法和登记分享的门槛；推进基于 SDL3 的新一代图形界面、实验性 3D 远景渲染与长时间多人联机同步打磨。',
      },
      {
        code: '长期演进',
        badge: '持续投入',
        title: '深化北美长途生存、工业建设与模块化选优移植',
        desc: '围绕真实地理北美地图、铁路/飞艇长途交通与亚格载具继续做深中后期工业生产与据点建设，同时按模块化标准持续从上游择优同步有价值的新内容。',
      },
    ],
    open: '参与项目',
    unfinished: '一起来做',
    join: '代码、像素贴图、Crowdin 翻译、Lua Mod 和按格式报 Bug 都长期缺人。动手前先看一下仓库规矩和提交流程，省得返工。',
    contribute: '查看贡献指南',
    teamBtn: '管理结构与规章制度 →',
    layoutTitle: '官方网站与文档',
    description: '《大灾变：净化协议》（Cataclysm: Cleanwater Bomb）官网：主要改动说明、版本下载、Lua Mod 教程、管理制度与 QQ 群入口。',
  },
  en: {
    eyebrow: 'OPEN-SOURCE SURVIVAL · MAINTAINED FORK OF CDDA',
    titleTop: 'Cataclysm:',
    titleAccent: 'Cleanwater Bomb',
    lead: 'An open-source turn-based survival game forked from Cataclysm: Dark Days Ahead. We refactored over a decade of tangled engine code, replaced nested JSON EOC scripts with Lua across all 55 bundled mods, and added a real-scale North America map, gear-shifting vehicles, SDL3 lighting, and co-op.',
    play: 'Player guide',
    download: 'Download ↗',
    features: 'What changed',
    pillars: [
      ['Engine Refactor', 'Split tangled legacy code into clean modules and cleared migration bugs'],
      ['Full Lua Scripting', 'Replaced hundreds-line JSON scripts with Lua across all 55 bundled mods'],
      ['North America & Vehicles', 'Real elevation, weather, connected highways, and gear-shifting cars'],
      ['SDL3 Visuals & Co-op', 'Dynamic lighting, shockwaves, experimental 3D, co-op, and Android support'],
    ],
    hudTag: 'CURRENT STATUS',
    hudState: 'ACTIVE',
    hudTitle: 'Current Development Status',
    metrics: [
      {val: 'Refactored', label: 'Legacy engine split completed'},
      {val: '55 Mods', label: 'All bundled mods running on Lua'},
      {val: 'PC + Android', label: 'Windows / Linux / macOS / Android'},
      {val: 'Co-op Ready', label: 'Play solo or co-op with friends'},
    ],
    subsystems: [
      [
        'Engine Refactor & Bug Cleanup',
        'Untangled a decade of coupled code and fixed bugs from the migration phase',
        'DONE',
      ],
      [
        'Lua Replacing JSON EOC',
        'Write complex mods in real Lua with autocomplete, cross-mod hooks, and clear errors',
        'DONE',
      ],
      [
        'Late-Game Lag Optimization',
        'Reducing frame drops in big cities, fast driving, dense fights, and autosaves',
        'ACTIVE',
      ],
      [
        'New UI, Experimental 3D & Co-op Polish',
        'Working on the new graphical UI, experimental 3D views, missing sprites, and co-op stability',
        'ACTIVE',
      ],
    ],
    hudLinks: [
      {label: 'Comparison with CDDA →', to: '/features'},
      {label: 'Governance & rules →', to: '/team'},
      {label: 'Community & bug reports →', to: '/community'},
    ],
    changesKicker: 'HIGHLIGHTS',
    changesTitle: 'What We Changed',
    changesDesc: 'The main differences you will notice when playing or making mods:',
    changesMoreBtn: 'See side-by-side comparison with CDDA →',
    changes: [
      {
        code: '01',
        badge: 'Refactor',
        title: 'Cleaned Up a Decade of Legacy Code to Fix Late-Game Lag',
        desc: 'Old Cataclysm code was tightly tangled—fixing one thing often broke another. We split the engine into isolated modules, fixed piles of migration bugs, and are now optimizing stutter in big cities, driving, heavy combat, and autosaves.',
      },
      {
        code: '02',
        badge: 'Lua System',
        title: 'Real Lua Code Instead of Hundreds of Lines of Nested JSON',
        desc: 'Removed the clumsy JSON EOC scripting system. Core data and all 55 bundled mods now use Lua—giving modders IDE autocomplete, clear line-number errors, faster execution, and hooks that let multiple mods run together without overwriting each other.',
      },
      {
        code: '03',
        badge: 'North America',
        title: 'Real-Geography North America Map & Connected Highways',
        desc: 'Alongside random maps, generate a real-scale North America using actual elevation, rivers, coastlines, records from 611 weather stations, latitude-based crop seasons, and continuous interstate highways, viaducts, and cross-sea bridges.',
      },
      {
        code: '04',
        badge: 'Vehicles',
        title: 'Finer Car Shapes, Gear Shifting, RPM & Air Conditioning',
        desc: 'Cars are no longer rough whole-tile boxes. Vehicle bodies turn and collide smoothly, with manual and automatic gearboxes, engine RPM torque curves, driveshafts, tire specs, altitude fuel effects, openable hoods, and cabin/building A/C.',
      },
      {
        code: '05',
        badge: 'SDL3 Graphics',
        title: 'Dynamic Lighting, Blast Shockwaves, Experimental 3D & Android',
        desc: 'Retired the old text terminal backend and unified PC and Android touch controls on SDL3—adding colored lighting, explosion shockwaves, projectile smoke, frost visuals, experimental 3D distant terrain, and an upcoming graphical UI.',
      },
      {
        code: '06',
        badge: 'Co-op & Balance',
        title: 'Multiplayer Co-op & Fair Rules That Do Not Punish Fun',
        desc: 'Play co-op with friends with synced combat, inventories, partner lighting/audio, and map notes. Mechanics follow real-world logic applied equally to players and monsters rather than arbitrary player nerfs—bundling Isolation Protocol, FCL, and smarter NPCs.',
      },
    ],
    field: 'Screenshots',
    gallery: 'In-Game Screenshots',
    galleryDesc: 'Terrain, vehicles, lighting, and survival gameplay from current builds.',
    roadmapKicker: 'ROADMAP',
    roadmapTitle: 'What We Are Working On Next',
    roadmapDesc: 'With the engine refactor and 55-mod Lua migration wrapped up, current work focuses on three tracks:',
    roadmapBtn: 'Read full roadmap & PR chronicle →',
    roadmapStages: [
      {
        code: 'NOW',
        badge: 'In Progress',
        title: 'Late-Game Frame Pacing, Bug Sweeps & Missing Sprites',
        desc: 'Cutting frame drops in dense cities, fast driving, heavy combat, and autosaves; clearing post-migration edge bugs from the community bug sheet and filling missing default sprites.',
      },
      {
        code: 'NEXT',
        badge: 'Upcoming',
        title: 'Community Lua MOD Ecosystem, New UI & Co-op Stability',
        desc: 'Expanding Lua modding templates and examples for community authors while advancing the new SDL3 graphical UI, experimental 3D distant terrain, and long-session co-op stability.',
      },
      {
        code: 'LONG-TERM',
        badge: 'Ongoing',
        title: 'North America Survival Depth, Industry & Selective Ports',
        desc: 'Deepening late-game industrial production, rail/airship logistics, and base building across the real-scale North America world alongside selective modular upstream ports.',
      },
    ],
    open: 'Contribute',
    unfinished: 'Build With Us',
    join: 'We welcome bugfixes, pixel art sprites, Crowdin translations, Lua mods, and clear bug reports. Check our rules and PR workflow before starting.',
    contribute: 'Contribution guide',
    teamBtn: 'Governance & policies →',
    layoutTitle: 'Official Website & Docs',
    description: 'Cataclysm: Cleanwater Bomb official site: major changes, downloads, Lua modding guides, project rules, and community channels.',
  },
};

function HomepageHeader({copy}) {
  return (
    <header className={styles.hero}>
      <div className={styles.gridOverlay} aria-hidden="true" />
      <div className={`container ${styles.heroInner}`}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            <span className={styles.pulseDot} aria-hidden="true" />
            <span>{copy.eyebrow}</span>
          </div>
          <Heading as="h1" className={styles.heroTitle}>
            {copy.titleTop}
            <span>{copy.titleAccent}</span>
          </Heading>
          <p className={styles.heroLead}>{copy.lead}</p>

          <div className={styles.heroActions}>
            <Link className="button button--primary button--lg" to="/docs/newbie/intro">
              {copy.play}
            </Link>
            <Link
              className="button button--outline button--lg"
              href="https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/releases">
              {copy.download}
            </Link>
            <Link className="button button--outline button--lg" to="/features">
              {copy.features}
            </Link>
          </div>

          <div className={styles.pillars}>
            {copy.pillars.map(([title, desc]) => (
              <div key={title} className={styles.pillarItem}>
                <strong>{title}</strong>
                <span>{desc}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className={styles.hudCard} aria-label={copy.hudTitle}>
          <div className={styles.hudHeader}>
            <span className={styles.hudCode}>{copy.hudTag}</span>
            <span className={styles.hudBadge}>{copy.hudState}</span>
          </div>

          <div className={styles.metricsGrid}>
            {copy.metrics.map((m) => (
              <div key={m.label} className={styles.metricBox}>
                <b>{m.val}</b>
                <span>{m.label}</span>
              </div>
            ))}
          </div>

          <dl className={styles.subsystemList}>
            {copy.subsystems.map(([k, v, tag]) => (
              <div key={k} className={styles.subsystemRow}>
                <div>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
                <span className={styles.subTag}>{tag}</span>
              </div>
            ))}
          </dl>

          <div className={styles.hudFooter}>
            {copy.hudLinks.map((item) => (
              <Link key={item.label} to={item.to} href={item.href} className={styles.hudLink}>
                {item.label}
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </header>
  );
}

export default function Home() {
  const {i18n} = useDocusaurusContext();
  const copy = COPY[i18n.currentLocale] || COPY.en;
  return (
    <Layout title={copy.layoutTitle} description={copy.description}>
      <HomepageHeader copy={copy} />
      <main className={styles.main}>
        <section className={styles.changesSection}>
          <div className="container">
            <div className={styles.sectionHead}>
              <div>
                <span className={styles.kicker}>{copy.changesKicker}</span>
                <Heading as="h2">{copy.changesTitle}</Heading>
              </div>
              <p>{copy.changesDesc}</p>
            </div>
            <div className={styles.changesGrid}>
              {copy.changes.map((item) => (
                <article key={item.code} className={styles.changeCard}>
                  <header>
                    <span className={styles.changeCode}>{item.code}</span>
                    <span className={styles.changeBadge}>{item.badge}</span>
                  </header>
                  <Heading as="h3">{item.title}</Heading>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
            <div className={styles.changesFooter}>
              <Link className="button button--outline button--lg" to="/features">
                {copy.changesMoreBtn}
              </Link>
            </div>
          </div>
        </section>
        <HomepageFeatures />
        <section className={styles.roadmapSection}>
          <div className="container">
            <div className={styles.sectionHead}>
              <div>
                <span className={styles.kicker}>{copy.roadmapKicker}</span>
                <Heading as="h2" id="roadmap">{copy.roadmapTitle}</Heading>
              </div>
              <p>{copy.roadmapDesc}</p>
            </div>
            <div className={styles.changesGrid}>
              {copy.roadmapStages.map((stage) => (
                <article key={stage.code} className={styles.changeCard}>
                  <header>
                    <span className={styles.changeCode}>{stage.code}</span>
                    <span className={styles.changeBadge}>{stage.badge}</span>
                  </header>
                  <Heading as="h3">{stage.title}</Heading>
                  <p>{stage.desc}</p>
                </article>
              ))}
            </div>
            <div className={styles.changesFooter}>
              <Link className="button button--outline button--lg" to="/blog/roadmap-and-full-chronicle">
                {copy.roadmapBtn}
              </Link>
            </div>
          </div>
        </section>
        <section className={styles.gallerySection}>
          <div className="container">
            <div className={styles.sectionHead}>
              <div>
                <span className={styles.kicker}>{copy.field}</span>
                <Heading as="h2">{copy.gallery}</Heading>
              </div>
              <p>{copy.galleryDesc}</p>
            </div>
          </div>
          <HomepageCarousel />
        </section>
        <section className={styles.join}>
          <div className={`container ${styles.joinInner}`}>
            <div>
              <span className={styles.kicker}>{copy.open}</span>
              <Heading as="h2">{copy.unfinished}</Heading>
              <p>{copy.join}</p>
            </div>
            <div className={styles.joinActions}>
              <Link className="button button--primary button--lg" to="/docs/contribute/intro">
                {copy.contribute}
              </Link>
              <Link className="button button--outline button--lg" to="/team">
                {copy.teamBtn}
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
