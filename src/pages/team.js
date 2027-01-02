import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import PageHero from '@site/src/components/PageHero';
import styles from './team.module.css';

const COPY = {
  'zh-Hans': {
    title: '管理与制度',
    desc: '《大灾变：净化协议》官方仓库架构、权限与岗位分工、社区 Bug 收集维护表机制及代码贴图合入硬规矩。',
    eyebrow: '仓库架构 · 权限分工 · 合入规矩',
    heroTitle: '管理结构与协作规矩',
    heroDesc:
      '本页汇总项目长期执行的固定制度：官方仓库分工、仓库与社区权限边界、玩家 Bug 表格分流机制，以及代码、AI 辅助与贴图的合入标准。',
    btnContrib: '查看 PR 提交步骤',
    btnBugSheet: '打开社区 Bug 跟踪表 ↗',
    btnCommunity: '进入社区 →',
    tocTitle: '本页目录',
    toc: [
      ['#arch', '一、官方仓库与协作总架构'],
      ['#roles', '二、权限机制与岗位分工'],
      ['#bug-table', '三、社区 Bug 收集与维护表'],
      ['#pr-rules', '四、代码、AI 与贴图合入规矩'],
      ['#principles', '五、长期协作准则与权责红线'],
      ['#routing', '六、各类问题与贡献直达入口'],
    ],

    s1Title: '一、官方仓库与协作总架构',
    s1Lead:
      '提 Issue、上 Crowdin 翻词条、画贴图、Fork 提 PR 都不需要先申请进组。项目在主管统筹下把“官方仓库开发权限”与“社区群务/反馈分流职责”拆成独立线条，既防止越权串岗，也让玩家反馈有人收、有人筛：',

    leadNode: {
      badge: '唯一统筹决策',
      title: '项目主管：g1ytx',
      points: [
        '负责整体开发方向、引擎四层模块边界、公共 Lua / JSON 接口与稳定版发版排期的最终拍板',
        '统一分配与回收 GitHub 组织下全部官方仓库权限（写权限只跟实际持续维护的模块走，长期停更收回写权限、永久保留历史署名）',
        '审定官网规章制度、GitHub Release 与正式公告；任免社区管理岗位，对跨模块技术分歧及社区重大争议做最终裁定',
      ],
    },

    branches: [
      {
        tag: '官方仓库线 A',
        title: '核心引擎、默认贴图与多语言翻译仓',
        rule: '管理方式：按主仓 .github/reviewers.yml 与实际维护范围分配写权限；外部贡献者直接 Fork 提 PR 或在 Crowdin 提交译文。',
        nodes: [
          {
            name: 'Cataclysm-Cleanwater-Bomb',
            sub: '游戏主仓库',
            href: 'https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb',
            role: 'C++ 引擎源码、Lua 接口、内置 55 个大型 MOD、底层数据、CMake 构建与版本发布。',
            manage: '全部改动走 PR；必须填真人负责人逐行看差异并自测编译通过；缺贴图半成品只准放默认关闭的实验开关。',
          },
          {
            name: 'CCB_UNDEAD_PEOPLE',
            sub: '默认像素贴图仓',
            href: 'https://github.com/CrimsonCrossBunker/CCB_UNDEAD_PEOPLE',
            role: '游戏默认像素贴图源文件、图集打包脚本与贴图发布包。',
            manage: '按缺失清单认领 ID（长期占坑不交自动放开）；纯手绘与人工精修 AI 贴图按同一成品标准验，跑通打包脚本进游戏实测入库。',
          },
          {
            name: 'Crowdin & CCB-Translations',
            sub: '多语言翻译流水线',
            href: 'https://zh.crowdin.com/project/cataclysm-cleanwater-bomb',
            role: '游戏多语言在线词条翻译、术语统一及模块化翻译模板自动同步（普通译文不直接往主仓提 PR）。',
            manage: '在 Crowdin 在线翻译校对，以进游戏实际顺畅可读为准，机翻生硬错乱的打回返工。',
          },
        ],
      },
      {
        tag: '官方仓库线 B',
        title: '启动器、社区 MOD 目录、数据百科与文档门户仓',
        rule: '管理方式：各工具仓独立收自己的 Issue 与 PR（勿把游戏本体 Bug 提进官网或启动器仓）；契约文档与官网制度由主管审核把关。',
        nodes: [
          {
            name: 'CCB-MOD',
            sub: '社区 Lua MOD 目录仓',
            href: 'https://github.com/CrimsonCrossBunker/CCB-MOD',
            role: '收录社区作者用 Lua 编写的社区 MOD，供官网社区 MOD 页与启动器直接检索下载。',
            manage: 'Mod 作者提登记 PR，通过适配版本、许可证与本地 --check-mods 校验后上架。',
          },
          {
            name: 'Catapult',
            sub: '跨平台官方启动器仓',
            href: 'https://github.com/CrimsonCrossBunker/Catapult',
            role: '实验版 / 稳定版下载更新、存档备份以及一键安装 Mod、贴图包与音效包。',
            manage: '按启动器仓库独立发版；启动器自身问题提至该仓 Issues。',
          },
          {
            name: 'CCB-GUIDE / CCB-GUIDE-DATA',
            sub: '在线物品数据查询器仓',
            href: 'https://github.com/CrimsonCrossBunker/CCB-GUIDE',
            role: '每次发版自动提取物品、怪物、合成配方与地形字段，生成网页百科供玩家检索。',
            manage: '数据随游戏发包自动更新；网页界面与搜索改进提至 CCB-GUIDE。',
          },
          {
            name: 'CCB-Docs & 官网仓库',
            sub: '双语开发文档与官方门户仓',
            href: 'https://crimsoncrossbunker.github.io/CCB-Docs/',
            role: 'CCB-Docs 存放四层架构边界与 Lua 接口契约；官网仓（本站）存放教程指南、固定制度与周报月报。',
            manage: '改公共接口必须同步更新 CCB-Docs；官网规矩与正式公告由项目主管统一审核。',
          },
        ],
      },
      {
        tag: '社区与反馈线 C',
        title: '官方交流群、专项协作群与社区 Bug 表格维护组',
        rule: '管理方式：开发身份与群管理员权限彻底分开；由群管理员维护日常聊天秩序，由社区 Bug 维护员把有效反馈整理进在线表供开发者查阅。',
        nodes: [
          {
            name: '官方玩家交流群',
            sub: '各群群号与群规见社区页',
            to: '/community',
            role: '日常游玩交流、新人答疑、置顶下载资源同步，以及玩家按标准格式发出初步 Bug 反馈。',
            manage: '统一执行社区群规；群管理员只管聊天秩序和清违规广告，日常拌嘴仅撤回或短期禁言降温，严禁因观点分歧乱踢人。',
          },
          {
            name: '社区 Bug 收集与表格维护组',
            sub: '玩家与开发者之间的反馈分流桥梁',
            href: 'https://docs.qq.com/sheet/DZVJad2t0SkVFcHB0?tab=l5w98p',
            role: '把交流群里零散的玩家报错初筛复现、合并重复项、标清模块与严重度，统一维护进在线跟踪表方便开发者按模块修。',
            manage: '面向熟悉游戏的热心玩家长期开放；新包修复后协助回访确认并归档销账。',
          },
          {
            name: '各专项协作群（开发 / MOD / 贴图 / 翻译）',
            sub: '技术排错与素材认领通道',
            to: '/community',
            role: '分别对接编译与代码排错、社区 Lua MOD 制作适配、缺贴图 ID 认领核对、Crowdin 多语言词条与术语对齐。',
            manage: '只做技术与素材协调，不作架构表决；具体改动方案一律落回对应 GitHub 仓库 Issue / PR 留档决定。',
          },
        ],
      },
    ],

    s2Title: '二、权限机制与岗位分工',
    s2Lead:
      '项目不设空挂行政虚职，也不搞考勤摊派；仓库权限与社区管理职责各自独立，一律按实际承担的工作分配与回收：',
    roleHeaders: ['角色岗位', '权限配置规则', '具体职责与权限边界'],
    roles: [
      [
        '项目主管（g1ytx）',
        '项目创立与全局唯一统筹',
        '定整体技术路线、引擎四层边界、公共接口、发版排期和全部官方仓库权限；任免社区管理岗位；跨模块争执不下或社区出重大争议时做最终决定，是官方路线与正式公告的唯一发布出口。',
      ],
      [
        '仓库与模块维护者',
        '按实际持续维护的目录或子仓动态开通（不挂终身头衔）',
        '负责特定代码模块（按主仓 .github/reviewers.yml 路径）、内置 MOD、贴图仓或文档的日常 PR 审查、Issue 分流和回归修复。持续维护期间保留对应写权限；长期停更不参与维护的账号自动收回高危写权限，历史提交与更新日志署名永久保留，恢复维护后可重开。',
      ],
      [
        '开源贡献者（代码 / 贴图 / 翻译 / MOD / 报 Bug）',
        '无需事先申请进组织，随时来去自由',
        '通过 Fork 提 PR、贴图追踪工作表、Crowdin 翻译平台、CCB-MOD 目录或提交有效复现参与建设。只要内容合入仓库或提供了关键复现线索，均在开源许可证、Git 历史或版本更新说明里长期保留署名。',
      ],
      [
        '社区群管理员',
        '由项目主管按群务需要任免，与代码开发身份脱钩',
        '只负责维护交流群日常秩序、清理违法涉政与黄赌毒诈骗广告、引导新人查教程和物品维基。写代码的不自动挂群管理，群管理也不介入游戏怎么改；严禁假借官方名义执法，严禁因私人矛盾或技术观点不同直接踢人、长期封禁。',
      ],
      [
        '社区 Bug 表格维护员',
        '面向熟悉游戏、常玩最新实验版的热心玩家招募（无需会写代码）',
        '收集玩家按格式报出的 Bug 与建议，初筛能否在最新实验版复现、合并重复报错、标清所属模块与 P0–P3 严重度后录入在线跟踪表，并在新包发版后协助验证归档。客观记录复现现象与存档日志，不替开发组承诺具体修复排期。',
      ],
    ],

    s3Title: '三、社区 Bug 收集与维护表格机制',
    s3Lead:
      '群聊消息刷得极快，光在聊天框喊一嗓子很容易被水过去。为了不漏掉真 Bug、也不让开发者每天翻几千条聊天记录找复现，统一采用“玩家按模板报 → 社区表格维护员初筛入表 → 开发者按模块领单修”的四步流转：',
    bugSteps: [
      ['1. 玩家按格式发出反馈', '在官方交流群按标准要素发全（版本号、系统、怎么复现、存档或报错截图），或直接填进在线收集表 / GitHub Issues。'],
      ['2. 社区维护员初筛与去重', '表格维护员把信息齐全的问题录入在线总表，合并同一个 Bug 的重复反馈，在最新实验版核实后标上【所属模块】和【P0–P3 严重度】（缺版本号又复现不了的标“缺信息搁置”）。'],
      ['3. 开发者按模块筛选直修', '开发者打开表格直接筛“已复现待修 + 自己负责的模块”，拿现成的复现步骤和坏档定位修复，把 PR 编号填回表格。'],
      ['4. 新包验证与归档销账', '下个实验版发包后，维护员或原反馈玩家进游戏试一下确认修好，将状态改为“已修复归档”。'],
    ],
    bugTableNote:
      '在线跟踪表统一按下面 10 列维护（想帮忙参与收集维护表格的玩家可直接联系项目主管开通表格编辑权限）：',
    btnOpenSheet: '打开社区在线 Bug 收集维护表 ↗',
    btnGithubIssues: '主仓 GitHub Issues ↗',
    bugColsHeaders: ['表格列名', '谁来填', '填写要求（方便开发者按列筛选）'],
    bugCols: [
      ['编号 / 登记日期', '表格维护员', '如 B-0105 + 日期，方便群内沟通和 PR 直接引用编号销账'],
      ['当前状态', '维护员 & 开发者', '固定流转：待核实 → 已复现待修 → 已转 Issue → 修复中 → 待新包验证 → 已修复归档（或 缺信息搁置）'],
      ['严重度', '表格维护员', 'P0 闪退/坏档/卡死 ｜ P1 核心功能失效 ｜ P2 数值/显示/贴图异常 ｜ P3 优化建议/文本错漏'],
      ['所属模块', '表格维护员', 'C++核心与性能 / Lua与内置Mod / 北美地图与铁路 / 亚格载具与枪械 / SDL3画面与UI / 安卓端 / 多人联机 / 缺贴图 / 翻译'],
      ['问题或建议标题', '玩家 / 维护员', '一句话写清具体异常现象，不写“有个bug”“求助”这种空标题'],
      ['游戏版本与平台', '报 Bug 玩家', '具体实验版日期或构建号 + Windows / Linux / macOS / Android + 额外开了哪些 Mod'],
      ['稳定复现步骤', '玩家 / 维护员', '1 → 2 → 3 具体操作步骤，以及最小坏档压缩包名或 crash.log 关键报错行'],
      ['反馈人', '表格维护员', '报出问题的玩家昵称或 GitHub ID，修好后方便回访验证，也记入社区测试贡献'],
      ['关联 GitHub 单号', '维护员 / 开发者', '重度崩溃或大改动对应的 GitHub Issue #编号 或修复 PR #编号'],
      ['开发者处理备注', '开发者', '接手说明、原因简述，或“已在 #xxx 修复，下个实验版可验”'],
    ],

    s4Title: '四、代码、AI 与贴图合入硬规矩',
    s4Lead:
      '审 PR 和收贴图时固定卡下面五条，碰线直接退回作者改完再合：',
    prRules: [
      [
        'AI 写代码可以，但每个 PR 必须填真人负责人',
        '允许用 AI 辅助写代码、补测试或写文档（不用汇报用了哪个模型），但 PR 模板里必须指定一个真人账号负责。填名字的人必须自己逐行看完代码改动、确认没抄袭侵权、亲自跑过测试并能回答审查提问。连自己都没看懂、编译都没跑就整包甩上来的 AI 稿直接关。',
      ],
      [
        'AI 辅助贴图和纯手绘按同一套成品标准验，不收粗糙生图',
        '默认贴图仓不搞“一刀切禁 AI”，也不收一眼糊的半成品。无论是纯手绘，还是无版权纠纷、经人工精修过的 AI 辅助像素图，一律看最终效果：尺寸透视对齐、背景抠干净、画风能融进现有贴图、打包进游戏实测不违和就能合；糊成一团或风格割裂的都退回重修。',
      ],
      [
        '没配齐贴图或搞坏双端操作的新内容，不准直接进默认流程',
        '往默认游玩流程里加日常能见到的载具、车体部件、常见怪物、地形家具和物品，必须同步配好能用的贴图，且保证电脑端和安卓端都能正常操作。贴图还没补齐的内容必须先放在默认关闭的实验选项或实验 MOD 里，不能让玩家默认开局对着空白无贴图硬玩。',
      ],
      [
        '一个 PR 只干一件事，自己编过测过再交，谁的坑谁收尾',
        '别把几千行上游搬运、格式重排和自己的新功能混进同一个 PR；新玩法一律用现在的 Lua 接口写，不再收旧版 JSON EOC；涉及性能优化的 PR 必须贴同一场景修改前后的实测帧率或耗时数据。没编译验证或合入后引出自身回归 Bug 的，作者需负责跟进修完。',
      ],
      [
        '大改动先开 Issue 对齐，技术异议写进仓库留档',
        '改存档兼容、改公共 Lua 接口或跨模块大改前，先提 GitHub Issue 把问题和方案写清楚。对技术方案有反对意见，请直接写在对应 Issue 或 PR 下并附上复现依据或替代写法；群里随口吐槽不作为卡住开发进度的依据。',
      ],
    ],

    s5Title: '五、长期协作准则与权责红线',
    s5Lead:
      '开源协作来去自由，但涉及公共主线稳定性、署名归属、对外口径与开源版权时，统一按下面五条红线执行：',
    principles: [
      [
        '公共资产无“私人领地”，遗留烂尾可直接回退或接管',
        '所有合入官方仓库的代码、脚本、数据与贴图均属项目公共开源资产，任何模块都不属于某一个人的“私人自留地”。合入主线后若引发崩溃、坏档、严重掉帧或长期遗留缺陷而原提交者未及时修复，项目主管与维护者有权直接回退（Revert）、降级进默认关闭的实验开关或安排他人接手重写，无需无限期等待原作者。',
      ],
      [
        '贡献归属只认仓库留档，严禁抹除署名或口头抢功',
        '谁做了什么唯一以官方仓库的 Git 提交与 PR 记录、贴图仓归置记录、Crowdin 翻译记录及官网周期动态留档为准，不认群聊或外网口头自封。移植上游或他人代码必须完整保留原作者署名；严禁把他人或项目整体基建包装成个人成果。早期参与过但长期未实际维护的人员保留历史贡献记录，不挂特权头衔或一票否决权。',
      ],
      [
        '协作者言论仅代表个人，严禁在公开社群曲解引战',
        '除项目主管在官网、GitHub Release 与群置顶发布的正式公告外，任何维护者或贡献者在交流群及外部平台的发言仅代表个人看法，不得以“官方代表 / 开发组决定”名义对外承诺。对技术路线或规则有异议须回到 GitHub Issue 拿代码和实测数据讨论；在公开场合故意曲解项目规则、挂人引战或煽动社区对立的，直接收回仓库权限与协作身份。',
      ],
      [
        '严格遵守 CC-BY-SA-3.0 开源协议，严禁侵权素材与任何收费门槛',
        '游戏主仓库与内置内容统一遵循 CC-BY-SA-3.0 开源协议（各配套工具仓按对应仓库声明的开源协议执行）。严禁向官方仓库提交商业游戏解包素材、未获授权的闭源模组或版权来源不明的资源；严禁任何个人或团体打着本项目、维护者或官方衍生旗号搞付费下载、收费群、售卖抢先包或有偿定制特权。',
      ],
      [
        '技术复议与管理越权申诉通道公开透明',
        '对 PR 或贴图被退回有异议的，直接在原 PR / Issue 下补充可复现测试数据申请复议，争执不下由项目主管做最终技术裁定；对交流群管理员的禁言或处理有异议的，保留完整上下文聊天截图直接私信项目主管核查，查实管理员滥用权限的直接解除管理职务。',
      ],
    ],

    s6Title: '六、各类问题与贡献直达入口',
    s6Lead:
      '按你要做的事直接点进对应入口，省得跑错仓库：',
    routeHeaders: ['你要做的事', '直接去哪', '最少带上什么'],
    routes: [
      [
        '玩家报游戏 Bug / 查已知问题',
        '社区在线 Bug 收集表',
        'https://docs.qq.com/sheet/DZVJad2t0SkVFcHB0?tab=l5w98p',
        '版本号（或发包日期）、系统平台、怎么复现、报错截图 / crash.log / 坏档（也可直接提主仓 GitHub Bug Issue）',
      ],
      [
        '开发者提确定复现的源码 Issue',
        '主仓 GitHub Bug 模板',
        'https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/issues/new?template=bug_report.yaml',
        '版本 commit、最小复现存档或回放种子、崩溃堆栈或代码定位',
      ],
      [
        '提机制改动 / 平衡建议',
        '主仓功能建议模板',
        'https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/issues/new?template=feature_request.yaml',
        '现在哪儿不合理、具体想怎么改、可能影响什么（拿实际代码或游戏实测说话，勿拿聊天 AI 臆测回答当依据）',
      ],
      [
        '领缺贴图任务 / 交像素图',
        'CCB_UNDEAD_PEOPLE 贴图仓',
        'https://github.com/CrimsonCrossBunker/CCB_UNDEAD_PEOPLE',
        '对应物品/载具/怪物 ID、贴图尺寸、参考图与游戏内实测截图（也可先进贴图贡献群核对）',
      ],
      [
        '翻译多语言词条 / 改错别字',
        'Crowdin 翻译平台',
        'https://zh.crowdin.com/project/cataclysm-cleanwater-bomb',
        '原文词条、游戏内显示截图（如有上下文歧义）与修改译法',
      ],
      [
        '登记你做的社区 Lua MOD',
        'CCB-MOD 目录仓',
        'https://github.com/CrimsonCrossBunker/CCB-MOD',
        'Mod 仓库链接、适配游戏版本与本地 --check-mods 检查结果',
      ],
    ],
  },
  en: {
    title: 'Governance & Rules',
    desc: 'Official repository architecture, role & permission rules, community bug-triage sheet workflow, and PR merge standards.',
    eyebrow: 'REPOSITORIES · PERMISSIONS · RULES',
    heroTitle: 'Governance Structure & Collaboration Rules',
    heroDesc:
      'Long-term project governance: official repository responsibilities, permission boundaries across code and community roles, the player bug-triage sheet workflow, and hard merge standards for code, AI assistance, and sprites.',
    btnContrib: 'PR submission steps',
    btnBugSheet: 'Community Bug Sheet ↗',
    btnCommunity: 'Community →',
    tocTitle: 'On this page',
    toc: [
      ['#arch', '1. Official Repo & Collaboration Map'],
      ['#roles', '2. Permissions & Role Boundaries'],
      ['#bug-table', '3. Community Bug Tracking Sheet'],
      ['#pr-rules', '4. Code, AI & Sprite Merge Rules'],
      ['#principles', '5. Long-Term Conduct & Ownership Red Lines'],
      ['#routing', '6. Direct Submission Links'],
    ],

    s1Title: '1. Official Repository & Collaboration Architecture',
    s1Lead:
      'Anyone can file Issues, translate on Crowdin, draw sprites, or send Fork PRs without joining the org first. Under the Project Lead, repository permissions and community moderation/triage duties run on separate tracks:',

    leadNode: {
      badge: 'SOLE PROJECT LEAD',
      title: 'Project Lead: g1ytx',
      points: [
        'Decides overall technical direction, 4-layer engine boundaries, public Lua/JSON contracts, and stable release schedules',
        'Allocates and rotates write access across all GitHub repositories strictly by active maintenance (preserving permanent historical credit)',
        'Approves official policies, GitHub Releases, and announcements; appoints community moderators and arbitrates cross-module disputes',
      ],
    },

    branches: [
      {
        tag: 'REPO LINE A',
        title: 'Core Engine, Default Tileset & Multi-Language Translation Repos',
        rule: 'Permissions: Write access follows active ownership (.github/reviewers.yml); contributors submit Fork PRs or translate on Crowdin freely.',
        nodes: [
          {
            name: 'Cataclysm-Cleanwater-Bomb',
            sub: 'Main Game Repository',
            href: 'https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb',
            role: 'C++ engine source, Lua Platform v1 API, all 55 bundled mods, game data, CMake build & releases.',
            manage: 'All changes go through PRs with a real Responsible human and passing tests; content lacking sprites stays behind default-off experimental toggles.',
          },
          {
            name: 'CCB_UNDEAD_PEOPLE',
            sub: 'Default Pixel-Art Tileset Repo',
            href: 'https://github.com/CrimsonCrossBunker/CCB_UNDEAD_PEOPLE',
            role: 'Default pixel-art tileset sources, compose build pipeline & sprite packages.',
            manage: 'Voluntary ID claims; hand-drawn and human-refined AI sprites pass the exact same quality & compose check.',
          },
          {
            name: 'Crowdin & CCB-Translations',
            sub: 'Multi-Language Translation Pipeline',
            href: 'https://zh.crowdin.com/project/cataclysm-cleanwater-bomb',
            role: 'Multi-language online string translation, terminology review & automated sync templates.',
            manage: 'Open to translators on Crowdin without coding; verified by natural in-game readability.',
          },
        ],
      },
      {
        tag: 'REPO LINE B',
        title: 'Launcher, Community MOD Registry, Web Data Guide & Docs',
        rule: 'Permissions: Each tool repo tracks its own issues/PRs independently; contract docs and official rules are reviewed under Project Lead oversight.',
        nodes: [
          {
            name: 'CCB-MOD',
            sub: 'Community Lua MOD Registry',
            href: 'https://github.com/CrimsonCrossBunker/CCB-MOD',
            role: 'Catalog of community-made Lua mods surfaced on the website and Catapult launcher.',
            manage: 'Authors open registry PRs checked against version metadata and --check-mods.',
          },
          {
            name: 'Catapult',
            sub: 'Cross-Platform Launcher',
            href: 'https://github.com/CrimsonCrossBunker/Catapult',
            role: 'Downloads/updates builds, backs up saves, and installs mods/tilesets.',
            manage: 'Maintained and released on its own repository schedule.',
          },
          {
            name: 'CCB-GUIDE / CCB-GUIDE-DATA',
            sub: 'Web Game Data Lookup',
            href: 'https://github.com/CrimsonCrossBunker/CCB-GUIDE',
            role: 'Extracts items, monsters, recipes, and terrain from releases into a searchable web encyclopedia.',
            manage: 'Data refreshes automatically on release; frontend search PRs go to CCB-GUIDE.',
          },
          {
            name: 'CCB-Docs & Official Website',
            sub: 'Contract Docs & Official Portal',
            href: 'https://crimsoncrossbunker.github.io/CCB-Docs/',
            role: 'CCB-Docs holds 4-layer architecture & Lua contracts; this website hosts player guides, governance rules & weekly/monthly updates.',
            manage: 'Public API PRs update CCB-Docs in lockstep; official governance pages are approved by the Project Lead.',
          },
        ],
      },
      {
        tag: 'COMMUNITY LINE C',
        title: 'Player Chat Channels, Contributor Channels & Bug Triage Team',
        rule: 'Permissions: Chat moderation is separated from engine development; community bug maintainers curate reproducible reports into the shared developer sheet.',
        nodes: [
          {
            name: 'Official Player Chat Channels',
            sub: 'Channel links & rules on Community page',
            to: '/community',
            role: 'Daily gameplay Q&A, synced release downloads, and structured player bug reports.',
            manage: 'Unified community rules; moderators remove spam/scams and cool disputes without unilateral kicks over technical opinions.',
          },
          {
            name: 'Community Bug Collection & Sheet Team',
            sub: 'Triage Bridge Between Players & Developers',
            href: 'https://docs.qq.com/sheet/DZVJad2t0SkVFcHB0?tab=l5w98p',
            role: 'Collects complete bug reports from chat, checks reproduction, deduplicates, tags modules/severity, and archives verified fixes.',
            manage: 'Open to experienced community testers; keeps developers focused on verified bugs.',
          },
          {
            name: 'Dedicated Contributor Channels (Dev / MOD / Tileset / L10N)',
            sub: 'Technical & Asset Coordination',
            to: '/community',
            role: 'Coordinate code debugging, community Lua mod porting, missing sprite claims, and Crowdin terminology.',
            manage: 'For technical/asset coordination only; architectural decisions are recorded on GitHub Issues.',
          },
        ],
      },
    ],

    s2Title: '2. Permission Model & Role Boundaries',
    s2Lead:
      'We do not grant honorary executive titles or enforce attendance quotas. Repository write access and community staff roles are separated and follow active responsibilities:',
    roleHeaders: ['Role', 'Permission Rule', 'Concrete Duties & Boundaries'],
    roles: [
      [
        'Project Lead (g1ytx)',
        'Project founder & sole overall coordinator',
        'Decides overall technical direction, 4-layer engine boundaries, public APIs, release schedules, and GitHub org permissions; appoints or removes community moderators; serves as the sole authoritative source for official announcements and final arbitration.',
      ],
      [
        'Repository & Module Maintainers',
        'Granted dynamically by active module ownership (not a lifetime title)',
        'Review PRs, triage Issues, and fix regressions within specific code paths (.github/reviewers.yml), bundled mods, tilesets, or docs. Inactive accounts have write access revoked while retaining permanent historical credit, and can re-enable access upon resuming active maintenance.',
      ],
      [
        'Open-Source Contributors (Code / Sprites / L10N / MODs / Bugs)',
        'Open participation without prior org membership',
        'Contribute freely via Fork PRs, sprite tracking workbooks, Crowdin, CCB-MOD, or reproducible bug reports. Merged work and verified bug reports retain permanent credit in Git history, licenses, or release notes.',
      ],
      [
        'Community Chat Moderators',
        'Appointed by Project Lead for chat order; decoupled from dev roles',
        'Keep daily chat order, remove illegal/scam spam, and guide newcomers to docs. Developers do not automatically hold chat-admin rights, and chat moderators do not decide game design or PR merges; unilateral kicks over personal or technical opinions are prohibited.',
      ],
      [
        'Community Bug Sheet Maintainers',
        'Open to experienced players testing experimental builds (no C++ required)',
        'Collect structured bug reports, verify reproduction on latest experimental builds, merge duplicates, tag module & P0–P3 severity in the shared tracking sheet, and confirm fixes after release without promising developer ETAs.',
      ],
    ],

    s3Title: '3. Community Bug Collection & Tracking Sheet Workflow',
    s3Lead:
      'Chat messages scroll fast. To keep real bugs from getting lost without forcing developers to dig through thousands of chat lines, we run a 4-step triage loop:',
    bugSteps: [
      ['1. Structured Report', 'Players post complete details (version, OS, steps, save/log) in official chat channels, the online sheet, or GitHub Issues.'],
      ['2. Community Triage', 'Sheet maintainers log complete reports, merge duplicates, test reproduction, and tag Module + P0–P3 Severity.'],
      ['3. Developer Pickup', 'Developers filter the sheet by "Verified Open + Module", grab the attached save/steps, fix the bug, and link the PR.'],
      ['4. Verification & Close', 'Once the next experimental build ships, maintainers or reporters confirm the fix in-game and mark it Archived.'],
    ],
    bugTableNote:
      'The shared tracking sheet uses 10 standard columns (players interested in helping maintain the bug sheet can contact the Project Lead for edit access):',
    btnOpenSheet: 'Open Community Bug Tracking Sheet ↗',
    btnGithubIssues: 'Main Repo GitHub Issues ↗',
    bugColsHeaders: ['Column', 'Filled By', 'Purpose for Developers'],
    bugCols: [
      ['ID & Date', 'Sheet Maintainer', 'e.g. B-0105 + date for easy PR/chat cross-referencing'],
      ['Status', 'Maintainer & Dev', 'Pending Check → Verified Open → Logged on GitHub → In Progress → Ready to Retest → Fixed & Archived'],
      ['Severity', 'Sheet Maintainer', 'P0 Crash/Save Corruption ｜ P1 Broken Core Mechanic ｜ P2 Balance/UI/Sprite Bug ｜ P3 Suggestion/Typo'],
      ['Module', 'Sheet Maintainer', 'Core/Perf, Lua/Mods, North America/Rail, Vehicles/Guns, SDL3/UI, Android, Co-op, Tileset, Translation'],
      ['One-Line Title', 'Player / Maintainer', 'Clear symptom summary instead of vague titles'],
      ['Build & Platform', 'Reporter', 'Exact experimental build date/version + OS + active extra mods'],
      ['Reproduction Steps', 'Player / Maintainer', 'Numbered steps + minimal save zip name or crash.log snippet'],
      ['Reporter', 'Sheet Maintainer', 'Nickname/GitHub ID for follow-up verification and testing credit'],
      ['GitHub Issue / PR', 'Maintainer / Dev', 'Linked GitHub Issue # or fixing PR #'],
      ['Developer Notes', 'Developer', 'Assignee, root-cause note, or build verification note'],
    ],

    s4Title: '4. Code, AI & Sprite Merge Rules',
    s4Lead:
      'Every PR and asset submission is checked against five practical gates:',
    prRules: [
      [
        'AI Coding Is Allowed, With a Real Responsible Human on Every PR',
        'You may use AI tools to write code, tests, or docs (disclosing the model is optional), but every PR must list a real human Responsible human who read the full git diff, verified licenses, ran the reported tests, and answers review questions. Unread or uncompiled AI dumps are closed.',
      ],
      [
        'Hand-Drawn & Human-Refined AI Sprites Pass the Same Quality Bar',
        'CCB_UNDEAD_PEOPLE neither bans AI assistance outright nor accepts raw unedited outputs. Hand-drawn sprites and license-clean, human-refined AI-assisted pixel art are judged by the same bar: proper dimensions, clean edges, consistent style, passing compose, and looking right in-game.',
      ],
      [
        'No Missing Sprites or Broken Cross-Platform UX in Default Gameplay',
        'New or reworked player-visible vehicles, parts, common monsters, terrain/furniture, and items on the default path must include usable sprites and work on both PC and Android. Unfinished content without sprites must sit behind a default-off experimental option or mod.',
      ],
      [
        'One Topic Per PR, Compiled, Tested & Owned Through Regressions',
        'Do not mix giant upstream dumps, formatting sweeps, and new features in one PR. Write new scripted gameplay in Lua (require("ccb")) rather than removed JSON EOC. Performance PRs must include reproducible before/after timings; authors are expected to follow up on regressions introduced by their changes.',
      ],
      [
        'Open an Issue Before Major Changes; Record Objections on GitHub',
        'Discuss save-breaking, public Lua API, or cross-module changes in a GitHub Issue first. Concrete technical objections must be documented on the Issue/PR with failure cases or alternatives; casual chat remarks do not block work.',
      ],
    ],

    s5Title: '5. Long-Term Conduct, Attribution & License Red Lines',
    s5Lead:
      'Contributors join and step back freely, while mainline stability, credit attribution, public representation, and open-source licensing follow five hard boundaries:',
    principles: [
      [
        'No Private Fiefdoms: Unfixed Regressions May Be Reverted or Taken Over',
        'All code, scripts, data, and sprites merged into official repositories are shared open-source project assets—no module is private turf. If a merged change causes crashes, save corruption, severe lag, or lingering regressions and the original author does not fix it promptly, the Project Lead and maintainers may directly revert it, move it behind a default-off experimental toggle, or assign another developer to rewrite it.',
      ],
      [
        'Attribution Follows Verifiable Repository Records Only',
        'Contribution credit is determined strictly by verifiable Git commits, merged PRs, tileset ingestion logs, Crowdin history, and official periodic summaries—not verbal claims in chat or external forums. Upstream and prior author credits must always be preserved, and claiming others’ work or shared infrastructure as personal work is prohibited. Former inactive contributors retain permanent historical credit without executive titles or veto power.',
      ],
      [
        'Collaborators Speak Only for Themselves Outside Official Announcements',
        'Aside from official announcements published by the Project Lead on this website, GitHub Releases, or pinned notices, statements made by maintainers or contributors in chat groups or external platforms reflect personal views only and never represent official project commitments. Technical disagreements belong on GitHub Issues backed by code and test data; misrepresenting policies or stirring public drama leads to immediate removal of repository and staff permissions.',
      ],
      [
        'Strict CC-BY-SA-3.0 Compliance & Zero Tolerance for Paywalls',
        'The main repository and bundled content are licensed under CC-BY-SA-3.0 (companion tool repositories follow their declared open-source licenses). Submitting ripped commercial assets, unauthorized closed-source mods, or unlicensed material is strictly forbidden, as is charging money for builds, paid groups, early-access packages, or paid privileges under the project’s name.',
      ],
      [
        'Transparent Technical Appeals & Moderation Oversight',
        'If you disagree with a PR or sprite rejection, post reproducible test evidence directly on that PR or Issue for re-evaluation, with final technical arbitration by the Project Lead. If you believe a chat moderator acted unfairly, send full-context screenshots directly to the Project Lead; confirmed abuse of moderator permissions results in immediate removal from moderation duties.',
      ],
    ],

    s6Title: '6. Direct Submission Links',
    s6Lead:
      'Jump straight to the right repository or tracker for what you want to do:',
    routeHeaders: ['What You Want to Do', 'Where to Go', 'Minimum Info Required'],
    routes: [
      [
        'Report a Game Bug / Check Known Issues',
        'Community Bug Sheet',
        'https://docs.qq.com/sheet/DZVJad2t0SkVFcHB0?tab=l5w98p',
        'Build date/version, OS, reproduction steps, screenshot / crash.log / save zip',
      ],
      [
        'File a Reproducible Source Issue',
        'Main Repo Bug Template',
        'https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/issues/new?template=bug_report.yaml',
        'Commit hash, minimal save or replay seed, crash stack or code location',
      ],
      [
        'Propose a Mechanic or Balance Change',
        'Main Repo Feature Template',
        'https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/issues/new?template=feature_request.yaml',
        'Current problem, concrete change, expected impact (backed by code or in-game testing, not AI guesses)',
      ],
      [
        'Claim or Submit Pixel Art Sprites',
        'CCB_UNDEAD_PEOPLE Repo',
        'https://github.com/CrimsonCrossBunker/CCB_UNDEAD_PEOPLE',
        'Target item/vehicle/monster ID, tile size, reference, and in-game check',
      ],
      [
        'Translate Multi-Language Strings',
        'Crowdin Translation Platform',
        'https://zh.crowdin.com/project/cataclysm-cleanwater-bomb',
        'Source string, in-game screenshot if context is ambiguous, and suggested translation',
      ],
      [
        'Register a Community Lua MOD',
        'CCB-MOD Registry Repo',
        'https://github.com/CrimsonCrossBunker/CCB-MOD',
        'Mod repo URL, compatible game version, and local --check-mods output',
      ],
    ],
  },
};

export default function GovernancePage() {
  const {i18n} = useDocusaurusContext();
  const isZh = i18n.currentLocale === 'zh-Hans';
  const copy = COPY[i18n.currentLocale] || COPY.en;

  return (
    <Layout title={copy.title} description={copy.desc}>
      <PageHero eyebrow={copy.eyebrow} title={copy.heroTitle} description={copy.heroDesc}>
        <Link className="button button--primary button--lg" to="/docs/contribute/pull-requests">
          {copy.btnContrib}
        </Link>
        <Link
          className="button button--outline button--lg"
          href="https://docs.qq.com/sheet/DZVJad2t0SkVFcHB0?tab=l5w98p">
          {copy.btnBugSheet}
        </Link>
        <Link className="button button--outline button--lg" to="/community">
          {copy.btnCommunity}
        </Link>
      </PageHero>

      <main className={`container ${styles.main}`}>
        <div className={styles.layout}>
          <div className={styles.prose}>
            {/* Section 1: Official Repositories & Collaboration Architecture */}
            <section className={styles.section}>
              <Heading as="h2" id="arch">{copy.s1Title}</Heading>
              <p className={styles.lead}>{copy.s1Lead}</p>

              <div className={styles.archTree}>
                <div className={styles.leadRoot}>
                  <div className={styles.leadHeader}>
                    <span className={styles.leadBadge}>{copy.leadNode.badge}</span>
                    <Heading as="h3">{copy.leadNode.title}</Heading>
                  </div>
                  <ul className={styles.leadPoints}>
                    {copy.leadNode.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.branchSpine}>
                  {copy.branches.map((branch) => (
                    <div key={branch.tag} className={styles.branchGroup}>
                      <div className={styles.branchHead}>
                        <span className={styles.branchTag}>{branch.tag}</span>
                        <Heading as="h3">{branch.title}</Heading>
                      </div>
                      <p className={styles.branchRule}>{branch.rule}</p>

                      <div className={styles.nodeGrid}>
                        {branch.nodes.map((node) => (
                          <div key={node.name} className={styles.archNode}>
                            <div className={styles.nodeTop}>
                              {node.href ? (
                                <a
                                  href={node.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={styles.nodeLink}>
                                  {node.name} ↗
                                </a>
                              ) : (
                                <Link to={node.to} className={styles.nodeLink}>
                                  {node.name} →
                                </Link>
                              )}
                              <span className={styles.nodeSub}>{node.sub}</span>
                            </div>
                            <p className={styles.nodeLine}>
                              <strong>{isZh ? '作用：' : 'Role: '}</strong>
                              {node.role}
                            </p>
                            <p className={styles.nodeLine}>
                              <strong>{isZh ? '管理：' : 'Management: '}</strong>
                              {node.manage}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 2: Evergreen Permission Model & Role Boundaries */}
            <section className={styles.section}>
              <Heading as="h2" id="roles">{copy.s2Title}</Heading>
              <p className={styles.lead}>{copy.s2Lead}</p>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      {copy.roleHeaders.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {copy.roles.map(([role, permRule, duties]) => (
                      <tr key={role}>
                        <td className={styles.memberCell}>{role}</td>
                        <td className={styles.scopeCell}>{permRule}</td>
                        <td>{duties}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 3: Community Bug Collection & Maintenance Sheet Workflow */}
            <section className={styles.section}>
              <Heading as="h2" id="bug-table">{copy.s3Title}</Heading>
              <p className={styles.lead}>{copy.s3Lead}</p>

              <ol className={styles.bugFlowGrid}>
                {copy.bugSteps.map(([step, desc]) => (
                  <li key={step} className={styles.bugFlowCard}>
                    <strong>{step}</strong>
                    <span>{desc}</span>
                  </li>
                ))}
              </ol>

              <p className={styles.lead}>{copy.bugTableNote}</p>

              <div className={styles.sheetActions}>
                <a
                  className="button button--primary"
                  href="https://docs.qq.com/sheet/DZVJad2t0SkVFcHB0?tab=l5w98p"
                  target="_blank"
                  rel="noopener noreferrer">
                  {copy.btnOpenSheet}
                </a>
                <a
                  className="button button--outline"
                  href="https://github.com/CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb/issues"
                  target="_blank"
                  rel="noopener noreferrer">
                  {copy.btnGithubIssues}
                </a>
              </div>

              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      {copy.bugColsHeaders.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {copy.bugCols.map(([col, who, rule]) => (
                      <tr key={col}>
                        <td className={styles.memberCell}>{col}</td>
                        <td className={styles.scopeCell}>{who}</td>
                        <td>{rule}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 4: Hard PR, AI & Sprite Rules */}
            <section className={styles.section}>
              <Heading as="h2" id="pr-rules">{copy.s4Title}</Heading>
              <p className={styles.lead}>{copy.s4Lead}</p>
              <ol className={styles.ordered}>
                {copy.prRules.map(([title, body]) => (
                  <li key={title}>
                    <strong>{title}{isZh ? '：' : ': '}</strong>
                    {body}
                  </li>
                ))}
              </ol>
            </section>

            {/* Section 5: Long-Term Conduct, Attribution & License Red Lines */}
            <section className={styles.section}>
              <Heading as="h2" id="principles">{copy.s5Title}</Heading>
              <p className={styles.lead}>{copy.s5Lead}</p>
              <ol className={styles.ordered}>
                {copy.principles.map(([title, body]) => (
                  <li key={title}>
                    <strong>{title}{isZh ? '：' : ': '}</strong>
                    {body}
                  </li>
                ))}
              </ol>
            </section>

            {/* Section 6: Direct Issue & Feedback Routing */}
            <section className={styles.section}>
              <Heading as="h2" id="routing">{copy.s6Title}</Heading>
              <p className={styles.lead}>{copy.s6Lead}</p>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      {copy.routeHeaders.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {copy.routes.map(([what, label, href, need]) => (
                      <tr key={what}>
                        <td className={styles.keyCell}>{what}</td>
                        <td className={styles.linkCell}>
                          <a href={href} target="_blank" rel="noopener noreferrer">
                            {label} ↗
                          </a>
                        </td>
                        <td>{need}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <aside className={styles.tocAside} aria-label={copy.tocTitle}>
            <nav className={styles.tocNav}>
              <span className={styles.tocHeading}>{copy.tocTitle}</span>
              <ul>
                {copy.toc.map(([href, label]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </main>
    </Layout>
  );
}
