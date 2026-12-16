import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import PageHero from '@site/src/components/PageHero';
import styles from './roadmap.module.css';

const COPY = {
  'zh-Hans': {
    title: '开发路线',
    description: '《大灾变：净化协议》现代图形与新 UI、真实世界与工程载具、多人 Co-op、Lua Platform v1 与社区贡献方向。',
    eyebrow: 'PROJECT VECTOR / 开发路线',
    heroTitle: '让每一步都可验证',
    heroDesc: '路线图反映已落地底座与长期演进方向，详细特色与对比可查看游戏特色页，具体进度以项目动态、CCB-Docs 与仓库合并记录为准。',
    blogBtn: '查看项目动态',
    featuresBtn: '查看已落地特色对比',
    activeTitle: '当前与未来方向',
    lanesTitle: '贡献流水线',
    work: [
      {
        id: '01',
        title: '现代图形、实验性 3D 与下一代 SDL3 + RmlUi UI',
        state: '重点推进',
        desc: '全桌面与 Android 统一基于 SDL3 GPU 着色器管线；在四层解耦架构基础上，持续打磨实验性现代 3D 渲染与远景地形，并推进下一代 SDL3 + RmlUi 现代化图形 UI 工程。',
      },
      {
        id: '02',
        title: '真实北美地理、亚格载具与长线家园建设',
        state: '已落地 · 演进中',
        desc: '持续丰富北美 GIS 真实高程/水文/生态/洲际公路与 0.125m 亚格刚体载具动力系统，并向工业化生产与重建家园等长线生存玩法演进。',
      },
      {
        id: '03',
        title: '100% Lua Platform v1 与 ccb_hooks 创作者生态',
        state: '已落地 · 扩展中',
        desc: '彻底拔除旧 C++ EOC 与 Lua v5，核心与 55 个内置大型 MOD 已全面原生 Lua 化；持续完善 require("ccb")、ccb_hooks 无冲突挂载与 20,000+ 行 LuaLS 智能补全。',
      },
      {
        id: '04',
        title: '四层架构与权威多人 Co-op 联机会话',
        state: '重点推进',
        desc: '基于 L0–L3 单向边界、WorldSession、非阻塞 ChoiceSpec 与 ccb_headless，持续打磨实体/法术/背包同步、伙伴光源音效转发与多人协同稳定性。',
      },
      {
        id: '05',
        title: '选择性模块化上游移植与特色内容',
        state: '持续',
        desc: '精选同步上游 CDDA 不冲突的优质修复与内容（按模块化边界剥离旧耦合），同时持续扩展《净化协议》《FCL》与深度 NPC 智能。',
      },
      {
        id: '06',
        title: '贴图、翻译与文档生态协同',
        state: '持续',
        desc: '完善 CCB_UNDEAD_PEOPLE 贴图流水线、Transifex 简中校对，以及 CCB-Docs / 官网 / CCB-MOD 的双语一致体验。',
      },
    ],
    lanes: [
      ['CODE', '代码线', 'L0-L3 模块化拆分 → CMake / 三层测试 → Responsible human PR'],
      ['LUA', 'MOD 线', 'require("ccb") + ccb_hooks → LuaLS / --check-mods → CCB-MOD 登记'],
      ['PIX', '贴图线', '缺失 ID → 认领绘制 → compose 校验归置'],
      ['L10N', '翻译线', '词条上下文 → Transifex 校对 → 本地验证同步'],
    ],
    ctaTitle: '从一个小任务开始',
    ctaDesc: '路线图不是任务分配表。开始较大工作前，请先阅读 CCB-Docs 架构边界或到社区与 Issue 确认范围。',
    ctaBtn: '选择贡献路线',
  },
  en: {
    title: 'Roadmap',
    description: 'Cataclysm: Cleanwater Bomb roadmap across modern SDL3 + RmlUi UI, North America GIS world & sub-tile vehicles, co-op multiplayer, Lua Platform v1, and community lanes.',
    eyebrow: 'PROJECT VECTOR / ROADMAP',
    heroTitle: 'Every Step Verifiable',
    heroDesc: 'This roadmap captures both landed foundations and long-term direction. Explore the Features page for detailed comparisons, and follow Updates, CCB-Docs, and merged PRs for exact status.',
    blogBtn: 'Project updates',
    featuresBtn: 'Explore features & comparison',
    activeTitle: 'Active & Upcoming Objectives',
    lanesTitle: 'Contribution Lanes',
    work: [
      {
        id: '01',
        title: 'Modern SDL3 Graphics, Experimental 3D & Next-Gen RmlUi UI',
        state: 'In focus',
        desc: 'Unified SDL3 GPU shader pipeline across desktop and Android; advancing experimental modern 3D rendering with real distant terrain and building the next-generation SDL3 + RmlUi graphical interface atop our decoupled 4-layer core.',
      },
      {
        id: '02',
        title: 'Continental North America GIS, Sub-Tile Vehicles & Rebuilding',
        state: 'Landed · Expanding',
        desc: 'Expanding real DEM/hydrology/climate/interstate worldgen and 0.125m sub-tile rigid-body vehicle physics while progressing toward future industrialization and homestead rebuilding gameplay.',
      },
      {
        id: '03',
        title: '100% Lua Platform v1 & ccb_hooks Creator Ecosystem',
        state: 'Landed · Growing',
        desc: 'Legacy C++ EOC and Lua v5 removed; core data and all 55 bundled mods migrated to require("ccb"), supported by conflict-free ccb_hooks and 20,000+ lines of LuaLS IDE completion.',
      },
      {
        id: '04',
        title: '4-Layer Architecture & Authoritative Co-op Sessions',
        state: 'In focus',
        desc: 'Building on L0–L3 boundaries, WorldSession, deterministic non-blocking ChoiceSpec prompts, and ccb_headless to refine multiplayer replication, partner VFX/audio forwarding, and co-op stability.',
      },
      {
        id: '05',
        title: 'Selective Modular Upstream Sync & Original Content',
        state: 'Ongoing',
        desc: 'Selectively porting compatible upstream CDDA improvements in clean modular form while expanding Isolation Protocol, Futurism Cataclysm Legacy, and deep NPC autonomy.',
      },
      {
        id: '06',
        title: 'Tileset, Localization & Ecosystem Alignment',
        state: 'Ongoing',
        desc: 'Advancing the CCB_UNDEAD_PEOPLE compose pipeline, Transifex localization workflows, and unified navigation across the website, CCB-Docs, and CCB-MOD.',
      },
    ],
    lanes: [
      ['CODE', 'Engine lane', 'L0-L3 modular design → CMake / 3-tier tests → Responsible human PR'],
      ['LUA', 'MOD lane', 'require("ccb") + ccb_hooks → LuaLS / --check-mods → CCB-MOD catalog'],
      ['PIX', 'Tileset lane', 'Missing IDs → Draw & claim → compose validation'],
      ['L10N', 'Localization lane', 'String context → Transifex review → Local verification'],
    ],
    ctaTitle: 'Start With One Small Task',
    ctaDesc: 'This roadmap is not a rigid assignment queue. Before tackling larger work, review the CCB-Docs boundaries or coordinate in Issues and Community channels.',
    ctaBtn: 'Choose a contribution path',
  },
};

export default function Roadmap() {
  const {i18n} = useDocusaurusContext();
  const copy = COPY[i18n.currentLocale] || COPY.en;

  return (
    <Layout title={copy.title} description={copy.description}>
      <PageHero eyebrow={copy.eyebrow} title={copy.heroTitle} description={copy.heroDesc}>
        <Link className="button button--primary button--lg" to="/features">
          {copy.featuresBtn}
        </Link>
        <Link className="button button--outline button--lg" to="/blog">
          {copy.blogBtn}
        </Link>
      </PageHero>
      <main className={`container ${styles.main}`}>
        <section>
          <div className={styles.heading}>
            <span>ACTIVE OBJECTIVES</span>
            <Heading as="h2">{copy.activeTitle}</Heading>
          </div>
          <div className={styles.grid}>
            {copy.work.map((item) => (
              <article key={item.id} className={styles.card}>
                <header>
                  <b>{item.id}</b>
                  <span>{item.state}</span>
                </header>
                <Heading as="h3">{item.title}</Heading>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>
        <section>
          <div className={styles.heading}>
            <span>CONTRIBUTION LANES</span>
            <Heading as="h2">{copy.lanesTitle}</Heading>
          </div>
          <div className={styles.lanes}>
            {copy.lanes.map(([code, title, flow]) => (
              <div key={code}>
                <b>{code}</b>
                <Heading as="h3">{title}</Heading>
                <p>{flow}</p>
              </div>
            ))}
          </div>
        </section>
        <aside className={styles.cta}>
          <div>
            <span>READY FOR INPUT</span>
            <Heading as="h2">{copy.ctaTitle}</Heading>
            <p>{copy.ctaDesc}</p>
          </div>
          <Link className="button button--outline button--lg" to="/docs/contribute/intro">
            {copy.ctaBtn}
          </Link>
        </aside>
      </main>
    </Layout>
  );
}
