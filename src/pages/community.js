import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import PageHero from '@site/src/components/PageHero';
import styles from './community.module.css';

const COPY = {
  'zh-Hans': {
    title: '社区',
    desc: '《大灾变：净化协议》协作平台、官方 QQ 群列表、详细交流群规、管理员履职边界与报 Bug 规范。',
    eyebrow: '官方社区',
    heroTitle: '官方群聊、完整群规与反馈规范',
    heroDesc: '汇总公共协作平台、六个官方 QQ 群分工，以及群内完整交流规则、报 Bug 标准格式和管理员权限边界。',
    btnTeam: '管理结构与仓库规矩',
    btnContribute: '查看贡献指南 →',
    extKicker: '外部平台',
    extTitle: '代码、翻译与海外频道',
    online: [
      {
        code: '源码',
        name: 'GitHub 主仓库',
        desc: '源码、提 Issue 报 Bug、领待办任务与下载发布包',
        href: 'https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb',
      },
      {
        code: '翻译',
        name: 'Crowdin 翻译平台',
        desc: '《大灾变：净化协议》多语言在线词条翻译、核对术语与文本校对',
        href: 'https://zh.crowdin.com/project/cataclysm-cleanwater-bomb',
      },
      {
        code: '国际',
        name: 'Discord 频道',
        desc: '海外玩家与开发交流频道',
        href: 'https://discord.gg/tUG9MFwCqf',
      },
      {
        code: '论坛',
        name: 'Reddit 社区',
        desc: '长篇战报、存档分享与外网讨论',
        href: 'https://www.reddit.com/r/CataclysmCB/',
      },
    ],
    qqKicker: '中文社区',
    qqTitle: '官方 QQ 群分工',
    qrAltSuffix: '二维码',
    groups: [
      {
        name: '官方 1 群',
        number: '552610319',
        img: 'img/qq/jiaoliu.jpg',
        desc: '下载资源、新人提问、日常交流与按格式报 Bug',
      },
      {
        name: '官方 2 群',
        number: '1060664292',
        img: 'img/qq/jiaoliu-2.jpg',
        desc: '1 群满了加 · 与 1 群同步版本资源、公告与群规',
      },
      {
        name: '开发讨论群',
        number: '252513599',
        img: 'img/qq/dev.jpg',
        desc: '代码开发讨论、实验版测试报错与 GitHub 待办同步（方案拍板以 GitHub Issue 为准）',
      },
      {
        name: 'MOD 群',
        number: '362723152',
        img: 'img/qq/mod.jpg',
        desc: 'Lua MOD 制作、旧 MOD 适配与兼容性问题交流',
      },
      {
        name: '贴图贡献群',
        number: '694984594',
        img: 'img/qq/tileset.jpg',
        desc: 'CCB_UNDEAD_PEOPLE 缺贴图认领、绘制与打包校验',
      },
      {
        name: '翻译贡献群',
        number: '316558115',
        img: 'img/qq/qrcode.jpg',
        desc: 'Crowdin 词条翻译、术语统一与游戏内错漏字反馈',
      },
    ],
    s1Title: '一、入群必看与日常提醒',
    entryNotices: [
      [
        '先关掉 QQ“AI 聊天总结”功能',
        'QQ 自带的聊天记录 AI 总结曾多次触发误举报困扰，进群后请先在群设置中把聊天总结关掉。',
      ],
      [
        '改好群名片，禁止空白或单符号昵称',
        '为了方便日常交流和区分发言人，群内禁止留空白群名片，也不要用空格、逗号或其他单个标点符号当昵称。',
      ],
      [
        '别反复催问“稳定版什么时候出”',
        '实验版跟着主分支提交持续自动发包；稳定版会在重大重构收口并通过稳定性核验后发置顶通知，群内反复催问不会加快排期。',
      ],
    ],
    s2Title: '二、交流群基本规则（13 条通用红线）',
    s2Lead: '以下规则适用于官方 1 群、官方 2 群及所有官方专项协作群：',
    basicRules: [
      '群内一切交流不得违反国家法律法规，珍爱生命，远离黄赌毒；',
      '严禁讨论政治敏感话题，禁止任何反社、反党、反宪、反国、反人类言论；',
      '不得恶意骚扰其他群员，禁止对他人进行侮辱谩骂、人身攻击或恶意挑衅；',
      '禁止发布极端平权、极端群体特权，或地域、性别、国籍、少数群体等歧视与对立言论；',
      '禁止散布、人肉或讨论任何危害其他群友个人信息与隐私安全的内容；',
      '禁止恶意引导争论、拱火带节奏或煽动其他成员进行违规事项；',
      '禁止恶意刷屏、连续高频斗图、长时间吵架以致刷掉正常提问和讨论；',
      '不得发布兼职、刷单、中奖、低价会员等虚假广告与诈骗信息；',
      '禁止冒充管理人员或官方人员进行欺诈或其他行为；严禁在社区内讨论、设置或推广针对本体、MOD、贴图的内容付费门槛；',
      '禁止发布具有高淫秽、血腥暴力含量的不良信息（例如：露点图、R18G、文爱等）；',
      '提交信息、机制建议或参与辩论时，禁止拿任何网页或手机端通用聊天 AI（如 ChatGPT、DeepSeek、豆包等）的输出当作信源——通用 AI 不掌握本分支重构后的源码，极易把旧版或臆测机制说得头头是道，讨论请以当前仓库代码与游戏内实测为准；',
      '禁止强迫、道德绑架或使用偏激言行要求开发组向游戏中添加或删除内容；禁止在自己提出的建议收到相反论点评价后，反过来用同样手段要求他人“自证能力 / 你行你上”；合理建议请走下方标准反馈格式与正规渠道；',
      '当多数群友已明确对当前话题感到不适时，请主动停止发散或转移交流阵地；发现群友出现违规行为时，请直接告知管理员处理，不要亲自下场对违规者辱骂、引战或教唆围攻，否则可能因引战行为面临比轻度违规更重的禁言处罚。',
    ],
    s3Title: '三、玩家反馈与报 Bug 标准格式',
    template: `【类型】[BUG] / [建议] / [平衡] / [翻译] / [贴图] / [模组兼容]
【标题】一句话说清问题或建议目标
【游戏版本】具体版本号或发包日期 + 平台 (Windows / Linux / macOS / Android)
【问题或建议】Bug 写清具体异常现象；功能建议写清要解决什么问题、具体规则和可能影响
【复现方式 / 使用场景】做哪几步能稳定触发，开了哪些 MOD
【预期结果】正常情况下应该是什么表现
【截图、日志或存档】附报错截图、crash.log / debug.log 日志或最小复现存档压缩包`,
    s4Title: '四、代码、翻译与贴图协作群约定',
    collabRules: [
      [
        '代码与 AI 辅助开发须知',
        '开发规则与辅助工具不是万能药。归根结底，你要为自己的 PR 负责，而不是让 AI 替你的 PR 负责；开发组也没有必须合入每一个 PR 的义务。纯“许愿式生成”毫无检查、存在较大缺陷，或者实现方式不符合当前四层架构与原生 Lua 规范的 PR 会被直接退回。动手改一个系统前，请先读懂它的现有代码、理清思路再改。',
      ],
      [
        'Crowdin 多语言翻译约定',
        '翻译主旨是“进游戏能正常顺畅阅读”，不限制用 AI 辅助初翻，以实际结果为导向；如果在游戏内语句不通、术语混乱或弄坏了占位符，会直接打回返工。普通词条翻译与错别字修改请直接在 Crowdin 翻译平台提交。',
      ],
      [
        '贴图与 MOD 分享约定',
        '缺贴图请先在贴图群或工作表查看认领情况，避免多人撞车画同一个 ID；玩家自制的优秀 MOD、工具与生存攻略除了登记到 CCB-MOD，也欢迎投递至社区维护的灾变数据库（cataclysm.wenxiverse.com）分享。',
      ],
    ],
    s5Title: '五、官方消息口径与群管理底线',
    adminBoundaries: [
      [
        '官方消息与发版口径唯一',
        '项目的开发方向、稳定版发版时间与规则调整，统一以官方网站、GitHub Release 及群内正式置顶公告为准。任何开发者平时在群里晒的截图或聊的想法，只代表个人手头正在试验的内容，不算官方发布承诺。',
      ],
      [
        '多群同一套规矩，开发与群管职责分开',
        '各官方交流群与专项群统一执行本页群规并同步置顶资源。社区群管理员权限与项目开发身份相互独立：写代码的不自动挂群管理员，群管理员职责也仅限于维持日常聊天秩序与新人引导，不介入游戏开发决策。',
      ],
      [
        '管理员执法边界（严禁因观点分歧乱踢人）',
        '除违法涉政、诈骗兼职广告及露点 / R18G / 文爱等恶劣违规账号可立即踢出外，针对普通群友或创作者之间的言语争执、吐槽冲撞，管理员只采取提醒、撤回单条消息或短期禁言降温措施。严禁任何管理员因私人恩怨或技术观点不同直接踢人、长期封禁，严禁假借群主或官方名义越权执法；确需清退的严重个案须留完整聊天截图经项目主管确认，滥用管理权限者直接解除管理职务。',
      ],
    ],
  },
  en: {
    title: 'Community',
    desc: 'Cataclysm: Cleanwater Bomb collaboration platforms, official community channels, moderation rules, and bug-reporting standards.',
    eyebrow: 'COMMUNITY',
    heroTitle: 'Community Channels, Moderation Rules & Bug Reports',
    heroDesc: 'Public collaboration platforms, official chat channels, community conduct rules, structured bug-reporting templates, and moderator boundaries.',
    btnTeam: 'Governance & Repo Rules',
    btnContribute: 'Contribution Guide →',
    extKicker: 'PLATFORMS',
    extTitle: 'Source Code, Localization & Global Channels',
    online: [
      {
        code: 'GIT',
        name: 'GitHub Repository',
        desc: 'Source code, bug reports, issue tracking, and release downloads',
        href: 'https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb',
      },
      {
        code: 'CRD',
        name: 'Crowdin Translation Platform',
        desc: 'Multi-language string translation, terminology review, and proofreading',
        href: 'https://zh.crowdin.com/project/cataclysm-cleanwater-bomb',
      },
      {
        code: 'DIS',
        name: 'Discord Server',
        desc: 'Global player discussion, modding Q&A, and developer chat',
        href: 'https://discord.gg/tUG9MFwCqf',
      },
      {
        code: 'RDT',
        name: 'Reddit Community',
        desc: 'Survival stories, world showcases, and long-form discussions',
        href: 'https://www.reddit.com/r/CataclysmCB/',
      },
    ],
    qqKicker: 'QQ CHANNELS',
    qqTitle: 'Official QQ Groups',
    qrAltSuffix: ' QR Code',
    groups: [
      {
        name: 'Official Group 1',
        number: '552610319',
        img: 'img/qq/jiaoliu.jpg',
        desc: 'Release downloads, newcomer Q&A, daily gameplay chat, and structured bug reports',
      },
      {
        name: 'Official Group 2',
        number: '1060664292',
        img: 'img/qq/jiaoliu-2.jpg',
        desc: 'Join when Group 1 is full · Syncs the exact same releases, announcements, and rules',
      },
      {
        name: 'Development Discussion Group',
        number: '252513599',
        img: 'img/qq/dev.jpg',
        desc: 'Engine development, build troubleshooting, and experimental testing (final decisions live on GitHub Issues)',
      },
      {
        name: 'MOD Group',
        number: '362723152',
        img: 'img/qq/mod.jpg',
        desc: 'Lua MOD creation, legacy mod porting, and compatibility troubleshooting',
      },
      {
        name: 'Tileset Contribution Group',
        number: '694984594',
        img: 'img/qq/tileset.jpg',
        desc: 'Missing sprite ID claims, pixel art review, and CCB_UNDEAD_PEOPLE compose checks',
      },
      {
        name: 'Translation Contribution Group',
        number: '316558115',
        img: 'img/qq/qrcode.jpg',
        desc: 'Crowdin multi-language translation, glossary consistency, and in-game typo fixes',
      },
    ],
    s1Title: '1. Before Joining & Daily Reminders',
    entryNotices: [
      [
        'Disable QQ AI Chat Summary After Joining',
        'QQ’s built-in AI chat summary has repeatedly caused false-positive automated report prompts; please turn it off in group settings upon joining.',
      ],
      [
        'Use a Readable Nickname (No Blank or Single-Punctuation Names)',
        'Blank group nicknames or single punctuation characters (spaces, commas, periods) are not allowed so members can tell speakers apart.',
      ],
      [
        'Do Not Spam “When Is Stable Coming Out?”',
        'Experimental builds ship continuously from master; stable releases are announced via pinned notices once major refactors and stability checks conclude.',
      ],
    ],
    s2Title: '2. Core Community Conduct Rules (13 Red Lines)',
    s2Lead: 'These rules apply across all official player and contributor channels:',
    basicRules: [
      'Comply with applicable laws and regulations; illegal gambling, drugs, and illicit content are strictly prohibited.',
      'Sensitive political agitation and extremist hate speech are prohibited.',
      'Do not harass, insult, dox, or make personal attacks against other members.',
      'Discrimination or hostility based on region, gender, nationality, or minority status is prohibited.',
      'Never share or solicit private personal information of other community members.',
      'Do not bait arguments, stir drama, or incite others to break community rules.',
      'Avoid message flooding, sticker spam, or drawn-out public arguments that drown out normal Q&A.',
      'Scams, fake part-time job ads, giveaway phishing, and commercial spam result in immediate removal.',
      'Never impersonate project staff; paywalling game builds, mods, or tilesets within the community is strictly forbidden.',
      'Explicit NSFW, gore/R18G, and graphic adult roleplay content are prohibited.',
      'Do not cite generic web/app chat AI answers (ChatGPT, DeepSeek, etc.) as factual evidence in bug reports or balance debates—generic chat bots do not know our refactored codebase and routinely hallucinate mechanics. Base arguments on current repository code and in-game testing.',
      'Do not coerce or guilt-trip developers into adding or removing features, and do not demand “prove you can code it yourself” when someone critiques your proposal; submit structured proposals through official channels.',
      'Step back when a topic makes most members uncomfortable, and report rule violations to moderators instead of escalating into vigilante flame wars.',
    ],
    s3Title: '3. Structured Bug Report & Proposal Format',
    template: `[Category] [BUG] / [Proposal] / [Balance] / [Translation] / [Tileset] / [Mod Compat]
[Title] One-sentence summary of the symptom or proposal
[Build & OS] Exact build date/version + OS (Windows / Linux / macOS / Android)
[Symptom / Proposal] What went wrong (or what problem your proposal solves and its expected impact)
[Reproduction Steps] Exact 1 -> 2 -> 3 steps to trigger it, plus active extra MODs
[Expected Behavior] What should happen normally
[Screenshots / Logs / Save] Attach screenshot, crash.log / debug.log, or minimal save ZIP (ESC -> d)`,
    s4Title: '4. Code, Translation & Tileset Collaboration Etiquette',
    collabRules: [
      [
        'Code & AI-Assisted Development',
        'AI coding assistants and rule skills are tools, not substitutes for human ownership. Every PR author is personally accountable for understanding existing code, checking the full diff, respecting the 4-layer architecture and Lua Platform v1 boundaries, and running tests. Unchecked “wishful prompt” PR dumps are closed.',
      ],
      [
        'Crowdin Multi-Language Translation',
        'Translations are judged by natural in-game readability. AI-assisted drafts are allowed, but stiff machine output, broken format placeholders (%s, <color_...>), or mismatched terminology will be sent back for revision. Submit string fixes on Crowdin rather than raw .po PRs.',
      ],
      [
        'Tileset & Community MOD Sharing',
        'Check the sprite tracking sheet or tileset channel before drawing so two artists do not duplicate the same ID. Community Lua MODs, tools, and guides can be registered in CCB-MOD and shared on the community database (cataclysm.wenxiverse.com).',
      ],
    ],
    s5Title: '5. Official Announcements & Moderation Boundaries',
    adminBoundaries: [
      [
        'Single Authoritative Release Voice',
        'Roadmaps, stable release schedules, and policy changes are authoritative only when published on this website, GitHub Releases, or official pinned announcements. Work-in-progress screenshots shared casually by developers are personal experiments, not release promises.',
      ],
      [
        'Unified Rules & Separation of Chat Admin vs. Dev Roles',
        'All official channels share these rules. Chat moderator permissions are separate from engine development: developers do not automatically get chat-admin rights, and chat moderators do not decide game design or PR merges.',
      ],
      [
        'Strict Ban on Arbitrary Kicks Over Technical Opinions',
        'Immediate removal applies only to illegal posts, scam/spam bots, and explicit NSFW/R18G violations. For ordinary arguments between members, moderators use reminders, single-message recalls, or short cooling-off mutes—never unilateral kicks or permanent bans over personal or technical disagreements.',
      ],
    ],
  },
};

function GroupCard({group, qrAltSuffix}) {
  return (
    <article className={styles.groupCard}>
      <img src={useBaseUrl(group.img)} alt={`${group.name}${qrAltSuffix}`} loading="lazy" />
      <div>
        <span>QQ / {group.number}</span>
        <Heading as="h3">{group.name}</Heading>
        <p>{group.desc}</p>
      </div>
    </article>
  );
}

export default function Community() {
  const {i18n} = useDocusaurusContext();
  const isZh = i18n.currentLocale === 'zh-Hans';
  const copy = COPY[i18n.currentLocale] || COPY.en;

  return (
    <Layout title={copy.title} description={copy.desc}>
      <PageHero eyebrow={copy.eyebrow} title={copy.heroTitle} description={copy.heroDesc}>
        <Link className="button button--primary button--lg" to="/team">
          {copy.btnTeam}
        </Link>
        <Link className="button button--outline button--lg" to="/docs/contribute/intro">
          {copy.btnContribute}
        </Link>
      </PageHero>

      <main className={`container ${styles.main}`}>
        <section>
          <div className={styles.sectionHead}>
            <span>{copy.extKicker}</span>
            <Heading as="h2">{copy.extTitle}</Heading>
          </div>
          <div className={styles.onlineGrid}>
            {copy.online.map((item) => (
              <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" className={styles.onlineCard}>
                <b>{item.code}</b>
                <div>
                  <Heading as="h3">{item.name}</Heading>
                  <p>{item.desc}</p>
                </div>
                <i>↗</i>
              </a>
            ))}
          </div>
        </section>

        <section>
          <div className={styles.sectionHead}>
            <span>{copy.qqKicker}</span>
            <Heading as="h2">{copy.qqTitle}</Heading>
          </div>
          <div className={styles.groupGrid}>
            {copy.groups.map((group) => (
              <GroupCard key={group.number} group={group} qrAltSuffix={copy.qrAltSuffix} />
            ))}
          </div>
        </section>

        <section id="rules" className={styles.openSection}>
          <Heading as="h2">{copy.s1Title}</Heading>
          <ol className={styles.openOrdered}>
            {copy.entryNotices.map(([title, body]) => (
              <li key={title}>
                <strong>{title}{isZh ? '：' : ': '}</strong>
                {body}
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.openSection}>
          <Heading as="h2">{copy.s2Title}</Heading>
          <p className={styles.openLead}>{copy.s2Lead}</p>
          <ol className={styles.openOrdered}>
            {copy.basicRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ol>
        </section>

        <section id="feedback" className={styles.openSection}>
          <Heading as="h2">{copy.s3Title}</Heading>
          {isZh ? (
            <>
              <p className={styles.openLead}>
                玩家可能是开发者，开发者也是玩家，大家互相尊重。一句话想法可以先在群里聊；<strong>只有按格式把信息整理完整、确认开发者受理后，才会进入正式开发队列</strong>。缺少版本号与关键复现步骤、没法重现的问题暂时无法处理。
              </p>
              <p className={styles.openLead}>
                正式反馈请优先填入由<strong>社区 Bug 表格维护组</strong>统一整理去重的{' '}
                <a href="https://docs.qq.com/sheet/DZVJad2t0SkVFcHB0?tab=l5w98p" target="_blank" rel="noopener noreferrer">
                  社区在线 Bug 收集与状态跟踪表 ↗
                </a>{' '}
                或提交到{' '}
                <a href="https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/issues" target="_blank" rel="noopener noreferrer">
                  GitHub Issues ↗
                </a>
                （表格运作流程与维护员招募说明见 <Link to="/team#bug-table">社区 Bug 收集与维护表格机制</Link>；涉及隐私存档或严重紧急崩溃也可带复现描述直接私信群主），并按以下模板写全：
              </p>
            </>
          ) : (
            <>
              <p className={styles.openLead}>
                Players and developers share the same community—treat each other with respect. Casual ideas are fine in chat, <strong>but reports enter the active development queue only when complete reproduction details are provided</strong>. Reports missing build versions or reproduction steps cannot be actioned.
              </p>
              <p className={styles.openLead}>
                Submit verified reports to{' '}
                <a href="https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/issues" target="_blank" rel="noopener noreferrer">
                  GitHub Issues ↗
                </a>{' '}
                or the community-curated{' '}
                <a href="https://docs.qq.com/sheet/DZVJad2t0SkVFcHB0?tab=l5w98p" target="_blank" rel="noopener noreferrer">
                  Community Online Bug Tracking Sheet ↗
                </a>{' '}
                (see <Link to="/team#bug-table">Bug Tracking Sheet Workflow</Link> for triage details), following the template below:
              </p>
            </>
          )}
          <pre className={styles.templateCode}>{copy.template}</pre>
        </section>

        <section className={styles.openSection}>
          <Heading as="h2">{copy.s4Title}</Heading>
          <ol className={styles.openOrdered}>
            {copy.collabRules.map(([title, body]) => (
              <li key={title}>
                <strong>{title}{isZh ? '：' : ': '}</strong>
                {body}
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.openSection}>
          <Heading as="h2" id="moderation">{copy.s5Title}</Heading>
          <ol className={styles.openOrdered}>
            {copy.adminBoundaries.map(([title, body]) => (
              <li key={title}>
                <strong>{title}{isZh ? '：' : ': '}</strong>
                {body}
              </li>
            ))}
          </ol>
        </section>
      </main>
    </Layout>
  );
}
