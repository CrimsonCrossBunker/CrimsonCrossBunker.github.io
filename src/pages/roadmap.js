import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import PageHero from '@site/src/components/PageHero';
import styles from './roadmap.module.css';

const WORK = [
  {id: '01', title: 'SDL3 GPU 与性能管线', state: '持续打磨', desc: '全桌面与 Android 统一采用 SDL3（.spv/.dxil/.msl 着色器），持续优化渲染批处理、子图预取与大型存档体验。'},
  {id: '02', title: '100% Lua Platform v1 统一', state: '已落地 · 扩展中', desc: '彻底移除 EOC 与 Lua v5，以 require("ccb")（*.data.lua + main.lua + mod.lua）作为唯一原生内容与玩法扩展接口。'},
  {id: '03', title: '四层架构与无头 / Co-op 基础', state: '重点推进', desc: '基于 L0–L3 单向边界、WorldRuntime&、Character + PlayerSessionState、ChoiceSpec 与 ccb_headless，持续推进多人 Co-op 联机能力。'},
  {id: '04', title: '选择性模块化上游移植', state: '持续', desc: '按 <800L 领域模块拆分并剥离 g->/avatar/EOC 后选择性移植 CDDA/CBN 特性，由具名 Responsible human 负责审查。'},
  {id: '05', title: '贴图与翻译自动化供给', state: '进行中', desc: '完善 CCB_UNDEAD_PEOPLE compose 流水线与 Transifex 中文校对，持续降低非代码贡献门槛。'},
  {id: '06', title: 'CCB-Docs 与生态协同', state: '持续', desc: '保持 CCB-Docs 源码契约单向同步、主站导航与 CCB-MOD 注册目录一致性。'},
];

const LANES = [
  ['CODE', '代码线', 'L0-L3 拆分 → CMake/三层测试 → Responsible human PR'],
  ['LUA', 'MOD 线', 'main.lua + mod.lua → LuaLS/--check-mods → CCB-MOD 登记'],
  ['PIX', '贴图线', '缺失 ID → 认领绘制 → compose 校验归置'],
  ['L10N', '翻译线', '词条上下文 → Transifex 校对 → 本地验证同步'],
];

export default function Roadmap() {
  return <Layout title="开发路线" description="CCB 四层架构、SDL3 GPU、Lua Platform v1 与社区贡献方向。"><PageHero eyebrow="PROJECT VECTOR / 开发路线" title="让每一步都可验证" description="路线图反映已落地底座与长期演进方向，具体进度以项目动态、CCB-Docs 与仓库合并记录为准。"><Link className="button button--primary button--lg" to="/blog">查看项目动态</Link></PageHero><main className={`container ${styles.main}`}><section><div className={styles.heading}><span>ACTIVE OBJECTIVES</span><Heading as="h2">当前方向</Heading></div><div className={styles.grid}>{WORK.map((item) => <article key={item.id} className={styles.card}><header><b>{item.id}</b><span>{item.state}</span></header><Heading as="h3">{item.title}</Heading><p>{item.desc}</p></article>)}</div></section><section><div className={styles.heading}><span>CONTRIBUTION LANES</span><Heading as="h2">贡献流水线</Heading></div><div className={styles.lanes}>{LANES.map(([code,title,flow]) => <div key={code}><b>{code}</b><Heading as="h3">{title}</Heading><p>{flow}</p></div>)}</div></section><aside className={styles.cta}><div><span>READY FOR INPUT</span><Heading as="h2">从一个小任务开始</Heading><p>路线图不是任务分配表。开始较大工作前，请先阅读 CCB-Docs 架构边界或到社区与 Issue 确认范围。</p></div><Link className="button button--outline button--lg" to="/docs/contribute/intro">选择贡献路线</Link></aside></main></Layout>;
}
