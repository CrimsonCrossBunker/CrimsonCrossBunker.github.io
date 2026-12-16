import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import PageHero from '@site/src/components/PageHero';
import styles from './features.module.css';

const COPY = {
  'zh-Hans': {
    layoutTitle: '游戏特色与进化全景',
    description:
      '了解《大灾变：净化协议》相对上游 CDDA 的六大代际进化、七维对比总览、已落地工程里程碑与 MOD 生态兼容指南。',
    eyebrow: 'PROJECT OVERVIEW / 游戏特色与进化',
    heroTitle: '站在巨人的肩膀上走向下一代',
    heroDesc:
      '致敬并承接上游 CDDA 十余年开源生存生态（基于 cdda/master 221c786e7d 分叉演进并持续精选同步），同时从真实地理世界、亚格载具物理、现代 SDL3 图形、多人联机底座到 100% 原生 Lua 平台完成引擎级重铸。',
    download: '下载最新版 ↗',
    roadmap: '查看开发路线',
    statsKicker: 'VERIFIED MILESTONES / 真实工程进度',
    statsTitle: '看得见的工程底气',
    statsIntro:
      '以下指标均提取自 Cataclysm-Cleanwater-Bomb 主仓库真实合并历史与当前主干代码库。',
    stats: [
      {
        value: '1,000+',
        label: '合并 Pull Requests',
        detail: '20+ 位社区贡献者累计交付超过 13,000 次提交，持续推进特性研发与上游同步。',
      },
      {
        value: '55',
        label: '原生 Lua 内置大型 MOD',
        detail: '核心数据与 55 个内置 MOD（7,200+ 个 .lua 模块）全部原生化，旧 C++ EOC 残留为 0。',
      },
      {
        value: '3,200+',
        label: '模块化 C++ 源码文件',
        detail: '严格四层单向依赖隔离（L0–L3），规则模拟层零 UI 阻塞耦合。',
      },
      {
        value: '4,400+',
        label: '自动化测试与架构门禁',
        detail: 'Catch2 回归与集成测试套件配合静态边界检查，持续护航主干质量。',
      },
    ],
    pillarsKicker: 'GENERATIONAL LEAPS / 六大核心进化',
    pillarsTitle: '在《大灾变：净化协议》中，你能体验到什么？',
    pillarsIntro:
      '我们保留大灾变深厚的生存与叙事底蕴，同时在玩家体验与创作者工具链两个维度实现了代际跃升。',
    pillars: [
      {
        code: '01 / WORLD',
        tag: '真实地理尺度',
        title: '洲际尺度真实北美 GIS 世界',
        desc: '告别单一棋盘格拼凑：引入真实数字高程模型（DEM）与水深测量、地盾地质与矿床、表层土壤与湿地分布，接入 611 个官方气象站气候记录，构建自然加美生态过渡带、随纬度变化的区域农田与越冬作物物候，以及贯通的洲际高速公路网、立交匝道、城市高架桥与跨海大桥。',
      },
      {
        code: '02 / VEHICLE',
        tag: '机械与动力工程',
        title: '0.125m 亚格刚体载具与真实动力总成',
        desc: '突破传统整格方块载具限制：实装 0.125m（1/8 格）亚格车体几何、流线型气动外壳与刚体转向；完整模拟手动 / AMT 变速箱、基于转速（RPM）的发动机扭矩曲线、传动轴、轮胎规格装配、排气系统、海拔油耗变化，以及可开合引擎盖/前备箱和车载/建筑空调温控系统。',
      },
      {
        code: '03 / GRAPHICS',
        tag: '现代图形底座',
        title: '纯现代 SDL3 图形管线、动态视效与实验性 3D',
        desc: '彻底退役历史终端字符包袱，桌面（Windows D3D12/OpenGL、Linux、macOS）与新版 Android 触控界面统一拥抱 SDL3；带来 GPU 彩色光照着色器、预烘焙光照图集、现代爆炸动态光效 + 冲击波空间扭曲 + 声强震屏、异步弹道动画与烟雾特效、动态霜冻色彩遮罩，以及持续演进的实验性现代 3D 渲染器与真实远景地形。',
      },
      {
        code: '04 / CO-OP',
        tag: '联机会话底座',
        title: 'WorldSession 单机与权威多人联机统一底座',
        desc: '攻克大灾变十余年全局单例写死单机的历史限制，以 WorldSession 与确定性非阻塞 ChoiceSpec 交互协议统一单机与联机命令流；已实装实体/怪物/法术/背包状态同步、伙伴光源渲染与音效转发、联机聊天/喊叫中继与地图笔记同步。',
      },
      {
        code: '05 / DESIGN & CONTENT',
        tag: '玩家友好哲学',
        title: '不与玩家作对的设计哲学与特色内容矩阵',
        desc: '摒弃“真实性等于一刀切削弱 / No fun allowed”，坚持现实物理、生理与工程逻辑支撑、规则透明且对玩家与怪物双向公平；内置原创模组《净化协议（Isolation-Protocol）》，完整复活经典近未来科幻模组《Futurism Cataclysm Legacy（FCL）》，并对 NPC 深度自主智能进行了系统大修。',
      },
      {
        code: '06 / LUA & ENGINE',
        tag: '创作者与性能基石',
        title: '100% 原生 Lua Platform v1、ccb_hooks 与四层架构',
        desc: '物理拔除旧 C++ JSON EOC 与字符串算术解析器，核心与 55 个官方/主流大型 MOD 全面迁移至表驱动 require("ccb")；提供跨 MOD 无冲突钩子 ccb_hooks（define / call / query / override / before / after / wrap）与 20,000+ 行 VS Code 智能补全契约（ccb_platform_v1.d.lua）；L0–L3 四层架构结合 FlexBuffers 静态缓存、AI 并行批处理与 snmalloc，为下一代 SDL3 + RmlUi 新 UI 铺平道路。',
      },
    ],
    compareKicker: 'EVOLUTION COMPARISON / 全景对比',
    compareTitle: '《大灾变：净化协议》与上游 CDDA 核心维度速览',
    compareIntro:
      'CDDA 拥有生存游戏史上最庞大细腻的开源内容宝库；《净化协议》在尊重并精选同步这座宝库的基础上，把底层引擎、世界尺度与创作生态推向了下一代。',
    headers: ['对比维度', '上游 CDDA 生态基石', '《大灾变：净化协议》的代际进化'],
    rows: [
      [
        '内容生态与设计哲学',
        '十余年全球开源社区沉淀的庞大末日生存内容库',
        '完整承接并持续精选同步上游优质内容；摒弃“真实性=削弱/添堵”，坚持现实逻辑依据、规则透明且双向公平；内置《净化协议》并复活《FCL》经典近未来内容，深度升级 NPC 自主智能',
      ],
      [
        '大地图与自然世界',
        '传统程序随机区块拼接地形与统一季节农耕',
        '北美洲际真实 GIS 世界：DEM 高程与水深、地盾矿床、土壤湿地、611 官方气象站气候、加美生态过渡带、随纬度变化的越冬作物物候，以及洲际高速立交与跨海大桥',
      ],
      [
        '载具物理与动力工程',
        '传统整格方块载具与简化动力消耗',
        '0.125m（1/8 格）亚格刚体载具：流线型气动外壳、刚体转向、手动/AMT 变速箱、RPM 转速引擎曲线、传动轴/轮胎规格、海拔油耗建模、可开合引擎盖与车载/建筑温控空调',
      ],
      [
        '图形渲染与视效',
        '传统 2D 瓦片与终端字符（CURSES）并存',
        '纯现代 SDL3 跨平台底座（彻底退役终端 TUI）：GPU 彩色光照着色器、预烘焙图集、现代爆炸光效与冲击波震屏、异步弹道烟雾、动态霜冻遮罩，以及实验性现代 3D 渲染与真实远景地形',
      ],
      [
        '单机与多人联机',
        '全局单例绑定单机架构',
        'WorldSession 单机与权威多人联机统一底座：确定性非阻塞 ChoiceSpec 交互协议，支持实体/怪物/法术/背包同步、伙伴光源音效转发与聊天地图笔记同步',
      ],
      [
        'MOD 脚本与扩展生态',
        'JSON effect_on_condition（EOC）与字符串公式为主',
        '100% 原生 Lua Platform v1 + ccb_hooks：物理拔除旧 C++ EOC 引擎，核心与 55 个内置 MOD（7,200+ 脚本模块）全部原生 Lua 化；支持跨 MOD 无冲突 override/wrap 与 20,000+ 行 VS Code 智能补全',
      ],
      [
        '引擎架构与运行性能',
        '巨石型源文件、模拟规则与阻塞弹窗耦合',
        '严格四层单向隔离墙（L0–L3，3,200+ 模块化文件）：模拟层零 UI 耦合，为下一代 SDL3 + RmlUi 新界面铺路；FlexBuffers 静态缓存、AI 寻路批处理、snmalloc 与视口内存回收，配 4,400+ Catch2 测试',
      ],
    ],
    modKicker: 'MOD ECOSYSTEM / MOD 生态与兼容性',
    modTitle: '给玩家与 MOD 作者的兼容性说明',
    modIntro:
      '《大灾变：净化协议》原生随仓内置并 100% 原生 Lua 化了 55 个官方与主流大型扩展（包括 Magiclysm、MindOverMatter、Xedra Evolved、Aftershock、BombasticPerks、Sky Island、Futurism Cataclysm Legacy、Isolation Protocol 等）。对于外部第三方 MOD：',
    modPoints: [
      '纯 JSON 内容型第三方 MOD（新增物品、配方、建筑、普通怪物等）：通常可直接加载，或仅需极少量字段适配。',
      '含复杂脚本逻辑的 CDDA 第三方 MOD：由于《净化协议》已彻底退役旧式 JSON EOC 伪代码与字符串算术解释器、全面转向更高性能且支持跨 MOD 无冲突挂载的 Lua Platform v1（require("ccb")）与 ccb_hooks，原 EOC 逻辑需按迁移速查表转为原生 Lua；而基于《净化协议》Lua Platform v1 开发的现代 MOD 属于《净化协议》独有生态，无法在上游旧架构中运行。',
    ],
    modHub: '浏览 MOD 中心',
    modMigrate: 'CDDA EOC 迁移速查表 ↗',
    docsBtn: '开发文档 ↗',
    ctaKicker: 'START EXPLORING / 准备出发',
    ctaTitle: '亲自进入《净化协议》的废土世界',
    ctaDesc: '不论你是首次接触大灾变的新幸存者，还是想用现代 Lua 打造新玩法的创作者，这里都有清晰的下一步。',
    newbieBtn: '查看新人教程',
    communityBtn: '加入社区交流',
  },
  en: {
    layoutTitle: 'Features & Evolution',
    description:
      'Explore the six generational leaps of Cataclysm: Cleanwater Bomb, a 7-dimension comparison with upstream CDDA, verified milestones, and the native Lua MOD ecosystem.',
    eyebrow: 'PROJECT OVERVIEW / FEATURES & EVOLUTION',
    heroTitle: 'Standing on the Shoulders of Giants for the Next Generation',
    heroDesc:
      'Cataclysm: Cleanwater Bomb honors and builds upon upstream CDDA’s decade-plus open-source survival ecosystem (forked from cdda/master 221c786e7d with ongoing selective sync), while re-engineering world scale, vehicle physics, SDL3 graphics, co-op multiplayer, and a 100% native Lua modding platform.',
    download: 'Download latest ↗',
    roadmap: 'View roadmap',
    statsKicker: 'VERIFIED MILESTONES / ENGINEERING RECORD',
    statsTitle: 'Proven Engineering Depth',
    statsIntro:
      'Every figure below is verified directly against the Cataclysm-Cleanwater-Bomb repository history and current mainline codebase.',
    stats: [
      {
        value: '1,000+',
        label: 'Merged Pull Requests',
        detail: 'Over 13,000 commits delivered by 20+ contributors across core features and selective upstream sync.',
      },
      {
        value: '55',
        label: 'Native-Lua Built-in MODs',
        detail: 'Core data plus all 55 bundled/major MODs (7,200+ .lua modules) migrated to native Lua, with 0 legacy C++ EOC files left.',
      },
      {
        value: '3,200+',
        label: 'Modular C++ Source Files',
        detail: 'Strict L0–L3 unidirectional 4-layer architecture keeping simulation free of UI blocking.',
      },
      {
        value: '4,400+',
        label: 'Automated Tests & Gates',
        detail: 'Catch2 regression and integration tests backed by automated architecture boundary checks.',
      },
    ],
    pillarsKicker: 'GENERATIONAL LEAPS / SIX CORE PILLARS',
    pillarsTitle: 'What Sets Cataclysm: Cleanwater Bomb Apart?',
    pillarsIntro:
      'Preserving the full survival depth of Cataclysm while delivering generational upgrades for both players and mod creators.',
    pillars: [
      {
        code: '01 / WORLD',
        tag: 'Continental Scale',
        title: 'Continental North America GIS World',
        desc: 'Moving beyond uniform grid patchwork: real DEM elevation and bathymetry, shield geology and mineral deposits, surficial soils and wetlands, 611 official weather station climate records, smooth US–Canada ecotones, latitude-aware regional farmland and winter-crop phenology, plus connected interstate highways, ramps, urban viaducts, and cross-sea bridges.',
      },
      {
        code: '02 / VEHICLE',
        tag: 'Drivetrain & Physics',
        title: '0.125m Sub-Tile Rigid-Body Vehicles & Drivetrain',
        desc: 'Breaking past blocky whole-tile vehicles with 0.125m (1/8-tile) chassis geometry, aerodynamic shells, and rigid-body turning—complete with manual/AMT transmissions, RPM-based engine torque curves, driveshafts, tire specifications, exhaust systems, altitude fuel economy, openable hoods/frunks, and vehicle/building HVAC climate control.',
      },
      {
        code: '03 / GRAPHICS',
        tag: 'Modern Rendering',
        title: 'Pure SDL3 Graphics Pipeline, Dynamic VFX & Experimental 3D',
        desc: 'Legacy terminal TUI baggage is retired in favor of a unified SDL3 foundation across Windows (D3D12/OpenGL), Linux, macOS, and revamped Android touch UI—bringing GPU colored-light shaders, pre-baked lighting atlases, dynamic explosion lighting with shockwave distortion and sound-driven screen shake, async projectile & smoke VFX, frost color-grading masks, and an experimental modern 3D renderer with real distant terrain.',
      },
      {
        code: '04 / CO-OP',
        tag: 'Multiplayer Foundation',
        title: 'Unified Single-Player & Authoritative Co-op (WorldSession)',
        desc: 'Eliminates legacy single-player global singletons through WorldSession and deterministic non-blocking ChoiceSpec prompts—delivering entity, monster, spell, and inventory replication, partner lighting and sound forwarding, co-op chat/yell relay, and map-note synchronization.',
      },
      {
        code: '05 / DESIGN & CONTENT',
        tag: 'Player-First Ethos',
        title: 'Player-Respecting Philosophy & Exclusive Content',
        desc: 'Rejects "realism = arbitrary nerfs / No fun allowed" in favor of physics-, physiology-, and engineering-grounded mechanics that stay transparent and fair to both players and monsters. Includes original Isolation Protocol, revived near-future sci-fi Futurism Cataclysm Legacy (FCL), and an overhauled deep NPC autonomy system.',
      },
      {
        code: '06 / LUA & ENGINE',
        tag: 'Modding & Performance',
        title: '100% Native Lua Platform v1, ccb_hooks & 4-Layer Engine',
        desc: 'Physically removes legacy C++ JSON EOC and string-math interpreters; migrates core data and all 55 bundled/major MODs to table-driven require("ccb") with conflict-free cross-mod ccb_hooks (define / call / query / override / before / after / wrap) and 20,000+ lines of VS Code LuaLS completion (ccb_platform_v1.d.lua). Combined with L0–L3 decoupling (paving the way for next-gen SDL3 + RmlUi UI), FlexBuffers caching, parallel AI batching, and snmalloc.',
      },
    ],
    compareKicker: 'EVOLUTION COMPARISON / FULL OVERVIEW',
    compareTitle: 'Cataclysm: Cleanwater Bomb vs. Upstream CDDA',
    compareIntro:
      'Upstream CDDA created one of the richest open-source survival content libraries in gaming history. Cataclysm: Cleanwater Bomb honors and selectively syncs that library while taking the engine, world simulation, and modding platform into the next generation.',
    headers: ['Dimension', 'Upstream CDDA Foundation', 'Cataclysm: Cleanwater Bomb Generational Evolution'],
    rows: [
      [
        'Content Ecosystem & Philosophy',
        'Vast survival content library built by a global open-source community over a decade',
        'Inherits and selectively syncs compatible upstream content; rejects "realism = nerfs / No fun allowed" in favor of transparent, fair, real-world-grounded mechanics; ships Isolation Protocol, revives FCL, and overhauls deep NPC autonomy',
      ],
      [
        'Worldgen & Natural Scale',
        'Traditional grid-stitched procedural terrain with uniform seasonal farming',
        'Continental North America GIS world: real DEM elevation & bathymetry, shield geology & wetlands, 611 official weather stations, smooth US–Canada ecotones, latitude-aware winter-crop phenology, interstate ramps, viaducts, and cross-sea bridges',
      ],
      [
        'Vehicle Physics & Engineering',
        'Whole-tile blocky vehicles with simplified propulsion',
        '0.125m (1/8-tile) sub-tile rigid-body vehicles: aerodynamic shells, rigid-body turning, manual/AMT transmissions, RPM engine curves, driveshafts, tire specs, altitude fuel economy, openable hoods/frunks, and vehicle/building HVAC',
      ],
      [
        'Graphics & Visual Effects',
        'Legacy 2D tiles coexisting with terminal character UI (CURSES)',
        'Pure modern SDL3 cross-platform base (terminal TUI retired): GPU colored-light shaders, pre-baked atlases, dynamic explosion light with shockwave distortion & screen shake, async projectile/smoke VFX, frost masks, and experimental 3D rendering with real distant terrain',
      ],
      [
        'Single-Player & Multiplayer',
        'Global-singleton architecture bound to single-player execution',
        'WorldSession unified single-player & authoritative co-op base with deterministic non-blocking ChoiceSpec prompts, entity/spell/inventory replication, partner lighting/audio forwarding, chat relay, and map-note sync',
      ],
      [
        'MOD Scripting & Ecosystem',
        'JSON effect_on_condition (EOC) scripts and string-math formulas',
        '100% native Lua Platform v1 + ccb_hooks: legacy C++ EOC removed, core + 55 bundled MODs (7,200+ modules) migrated to native Lua, conflict-free cross-mod override/wrap hooks, and 20,000+ lines of VS Code LuaLS completion',
      ],
      [
        'Engine Architecture & Performance',
        'Monolithic source files with simulation coupled to blocking UI modals',
        'Strict 4-layer unidirectional architecture (L0–L3, 3,200+ modular files) with zero UI blocking in simulation, paving the road for next-gen SDL3 + RmlUi UI; FlexBuffers cache, parallel AI/pathfinding batching, snmalloc, and 4,400+ Catch2 tests',
      ],
    ],
    modKicker: 'MOD ECOSYSTEM / COMPATIBILITY GUIDE',
    modTitle: 'Compatibility Notes for Players & Mod Authors',
    modIntro:
      'Cataclysm: Cleanwater Bomb ships with 55 official and major mods already 100% migrated to native Lua Platform v1 (including Magiclysm, MindOverMatter, Xedra Evolved, Aftershock, BombasticPerks, Sky Island, Futurism Cataclysm Legacy, and Isolation Protocol). For external third-party mods:',
    modPoints: [
      'Pure-JSON content mods (items, recipes, mapgen, standard monsters, etc.): typically load directly or require minimal field adaptation.',
      'Scripted upstream mods using legacy JSON EOC: because Cataclysm: Cleanwater Bomb has retired the legacy C++ EOC and string-math interpreters in favor of Lua Platform v1 (require("ccb")) and ccb_hooks, EOC logic should be migrated using the developer documentation migration cookbook. Modern mods built on Cataclysm: Cleanwater Bomb’s native Lua Platform v1 are exclusive to Cataclysm: Cleanwater Bomb and do not run on upstream CDDA.',
    ],
    modHub: 'Visit MOD hub',
    modMigrate: 'EOC Migration Cookbook ↗',
    docsBtn: 'Developer Docs ↗',
    ctaKicker: 'START EXPLORING / READY TO DEPLOY',
    ctaTitle: 'Step Into the Wasteland of Cataclysm: Cleanwater Bomb',
    ctaDesc: 'Whether you are a first-time survivor or a modder eager to build with modern Lua, pick your starting lane.',
    newbieBtn: 'New player guide',
    communityBtn: 'Join the community',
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
        <Link className="button button--outline button--lg" to="/roadmap">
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
