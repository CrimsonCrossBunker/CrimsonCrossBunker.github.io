#!/usr/bin/env node
'use strict';

/**
 * 从《大灾变：净化协议》主仓库 Git 历史生成中英双语【每周开发周报】与【每月月度总结】：
 * - 中文站写入 blog/<filename>.md（纯中文自然语言总结：最上面汇总谁做了什么，中间讲清做了什么修了什么，下面折叠 PR 清单）；
 * - 英文站写入 i18n/en/docusaurus-plugin-content-blog/<filename>.md（纯英文自然语言总结，结构与中文版一一对应）；
 * - 优先读取并持久化 scripts/period-ai-summaries.json 缓存，新周期自动调用 AI（Gemini / OpenAI / GitHub Models）生成双语 JSON 并写回缓存。
 */

const {execFileSync} = require('child_process');
const fs = require('fs');
const path = require('path');
const {
  KNOWN_LOGIN_BY_NAME,
  cleanName,
  displayNameForLogin,
  isMergeCommitSubject,
  knownLogin,
} = require('./activity-blog-helpers');

const FORK_BASE_COMMIT = '221c786e7d61b3c9254f7cb1625bc69494b8181c';
const PROJECT_START_YMD = '2026-06-01';

const args = process.argv.slice(2);
const option = (name) => args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const REPO_PATH = args.find((arg) => !arg.startsWith('--')) || '../Cataclysm-Cleanwater-Bomb';
const ROOT_DIR = path.join(__dirname, '..');
const BLOG_ZH_DIR = path.join(ROOT_DIR, 'blog');
const BLOG_EN_DIR = path.join(ROOT_DIR, 'i18n', 'en', 'docusaurus-plugin-content-blog');
const AI_CACHE_PATH = option('ai-cache')
  ? path.resolve(option('ai-cache'))
  : path.join(__dirname, 'period-ai-summaries.json');
const REPO_SLUG = option('repo') || 'CrimsonCrossBunker/Cataclysm-Cleanwater-Bomb';
const REPO_OWNER = REPO_SLUG.split('/')[0].toLowerCase();
const MODE = option('mode') || 'auto';
const FORCE = args.includes('--force');
const DRY_RUN = args.includes('--dry-run');
const NO_AI = args.includes('--no-ai');

function loadAiCache() {
  if (!fs.existsSync(AI_CACHE_PATH)) return {periods: {}, prTitles: {}};
  try {
    const parsed = JSON.parse(fs.readFileSync(AI_CACHE_PATH, 'utf8'));
    return {
      periods: parsed.periods || {},
      prTitles: parsed.prTitles || {},
    };
  } catch (err) {
    console.warn(`[warn] 读取 AI 缓存失败：${err.message}`);
    return {periods: {}, prTitles: {}};
  }
}

function saveAiCache(cache) {
  if (DRY_RUN) return;
  fs.writeFileSync(AI_CACHE_PATH, JSON.stringify(cache, null, 2) + '\n', 'utf8');
}

function git(...gitArgs) {
  return execFileSync('git', ['-C', REPO_PATH, ...gitArgs], {
    encoding: 'utf8',
    maxBuffer: 128 * 1024 * 1024,
  });
}

function refExists(ref) {
  try {
    git('rev-parse', '--verify', '--quiet', ref);
    return true;
  } catch {
    return false;
  }
}

function escapeMDX(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\{/g, '&#123;')
    .replace(/\}/g, '&#125;');
}

function escapeTable(value, maxLength = 140) {
  return escapeMDX(String(value).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').slice(0, maxLength));
}

/**
 * 保护 AI 生成的 Markdown 正文免受 MDX `<tag>` / `{expr}` 解析报错（保留代码块与行内反引号不变）
 */
function sanitizeMarkdownForMDX(md) {
  const lines = String(md || '').split('\n');
  let inFence = false;
  return lines.map((line) => {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      return line;
    }
    if (inFence) return line;
    // 按行内反引号切分，只转义反引号外的裸 < > { }
    const parts = line.split(/(`[^`]*`)/g);
    return parts.map((seg, idx) => {
      if (idx % 2 === 1) return seg;
      return seg
        .replace(/\{/g, '&#123;')
        .replace(/\}/g, '&#125;')
        .replace(/<(?!\/?(?:details|summary|div|span|a|img|br|strong|em|code|pre|ul|ol|li|p|blockquote)\b)/gi, '&lt;');
    }).join('');
  }).join('\n');
}

function shanghaiParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type)?.value;
  return {
    year: Number(get('year')),
    month: Number(get('month')),
    day: Number(get('day')),
    ymd: `${get('year')}-${get('month')}-${get('day')}`,
  };
}

function formatYMD(d) {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseYMD(ymd) {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function addDays(ymd, delta) {
  const dt = parseYMD(ymd);
  dt.setUTCDate(dt.getUTCDate() + delta);
  return formatYMD(dt);
}

function isoWeekLabel(ymd) {
  const dt = parseYMD(ymd);
  const dayNum = dt.getUTCDay() || 7;
  dt.setUTCDate(dt.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(dt.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((dt - yearStart) / 86400000) + 1) / 7);
  return {weekYear: dt.getUTCFullYear(), weekNo: String(weekNo).padStart(2, '0')};
}

function enMonthName(y, m) {
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function makeWeeklyPeriod(start, end) {
  const {weekYear, weekNo} = isoWeekLabel(end);
  const periodMonth = end.slice(0, 7);
  return {
    kind: 'weekly',
    start,
    end,
    periodMonth,
    publishDate: `${end}T22:00:00+08:00`,
    slug: `weekly-${weekYear}-w${weekNo}`,
    filename: `${end}-weekly-${weekYear}-w${weekNo}.md`,
    titleZh: `开发周报（${start} ~ ${end}）`,
    titleEn: `Weekly Dev Report (${start} – ${end})`,
    tag: 'weekly',
  };
}

function makeMonthlyPeriod(y, m, nowYmd) {
  const mm = String(m).padStart(2, '0');
  const lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const start = `${y}-${mm}-01`;
  const end = `${y}-${mm}-${String(lastDay).padStart(2, '0')}`;
  const pubDay = `${y}-${mm}` === nowYmd.slice(0, 7) ? nowYmd : end;
  return {
    kind: 'monthly',
    start,
    end: pubDay,
    periodMonth: `${y}-${mm}`,
    publishDate: `${pubDay}T23:00:00+08:00`,
    slug: `monthly-${y}-${mm}`,
    filename: `${pubDay}-monthly-${y}-${mm}.md`,
    titleZh: `${y} 年 ${m} 月开发月度总结`,
    titleEn: `${enMonthName(y, m)} Monthly Dev Summary`,
    tag: 'monthly',
  };
}

function resolvePeriods() {
  const now = shanghaiParts();
  const todayUTC = parseYMD(now.ymd);
  const dow = todayUTC.getUTCDay();
  const periods = [];

  const buildWeekly = () => {
    const startOpt = option('start');
    const endOpt = option('end');
    let start;
    let end;
    if (startOpt && endOpt) {
      start = startOpt;
      end = endOpt;
    } else {
      const endOffset = dow === 1 ? -1 : 0;
      end = addDays(now.ymd, endOffset);
      start = addDays(end, -6);
    }
    return makeWeeklyPeriod(start, end);
  };

  const buildMonthly = () => {
    const monthOpt = option('month');
    let y;
    let m;
    if (monthOpt && /^\d{4}-\d{2}$/.test(monthOpt)) {
      [y, m] = monthOpt.split('-').map(Number);
    } else if (now.day <= 5) {
      y = now.month === 1 ? now.year - 1 : now.year;
      m = now.month === 1 ? 12 : now.month - 1;
    } else {
      y = now.year;
      m = now.month;
    }
    return makeMonthlyPeriod(y, m, now.ymd);
  };

  if (MODE === 'backfill') {
    let curStart = PROJECT_START_YMD;
    while (curStart <= now.ymd) {
      const candidateEnd = addDays(curStart, 6);
      const curEnd = candidateEnd > now.ymd ? now.ymd : candidateEnd;
      periods.push(makeWeeklyPeriod(curStart, curEnd));
      curStart = addDays(curStart, 7);
    }
    let y = 2026;
    let m = 6;
    while (y < now.year || (y === now.year && m < now.month)) {
      periods.push(makeMonthlyPeriod(y, m, now.ymd));
      m += 1;
      if (m > 12) {
        m = 1;
        y += 1;
      }
    }
    return periods;
  }

  if (MODE === 'weekly') periods.push(buildWeekly());
  else if (MODE === 'monthly') periods.push(buildMonthly());
  else if (MODE === 'both') {
    periods.push(buildWeekly(), buildMonthly());
  } else {
    if (dow === 1) periods.push(buildWeekly());
    if (now.day === 1) periods.push(buildMonthly());
  }
  return periods;
}

function collectActivity(targetRef, startYMD, endYMD) {
  const logRange = refExists(FORK_BASE_COMMIT) ? `${FORK_BASE_COMMIT}..${targetRef}` : targetRef;

  const noreplyLogin = (email) =>
    String(email || '').match(/^(?:\d+\+)?([^@]+)@users\.noreply\.github\.com$/i)?.[1] || null;

  const verifiedByName = new Map(KNOWN_LOGIN_BY_NAME);
  const idLines = git(
    'log', logRange, `--since=${startYMD}T00:00:00+08:00`, `--until=${endYMD}T23:59:59+08:00`,
    '--format=%an%x1f%ae',
  ).split('\n').filter(Boolean);

  for (const line of idLines) {
    const [rawName, email = ''] = line.split('\x1f');
    const v = knownLogin(rawName, email) || noreplyLogin(email);
    if (v) verifiedByName.set(cleanName(rawName).toLowerCase(), v);
  }

  const resolveUser = (name, email = '') => {
    const clean = cleanName(name);
    const login = knownLogin(clean, email) || noreplyLogin(email) || verifiedByName.get(clean.toLowerCase());
    if (login) {
      return {
        login,
        name: displayNameForLogin(login, clean),
        verified: true,
      };
    }
    return {name: clean, login: null, verified: false};
  };

  const resolveBranchOwner = (rawOwner) => {
    const clean = cleanName(rawOwner);
    const mapped = knownLogin(clean, '') || verifiedByName.get(clean.toLowerCase()) || clean;
    return {
      login: mapped,
      name: displayNameForLogin(mapped, clean),
      verified: clean.toLowerCase() !== REPO_OWNER,
    };
  };

  const parseRecords = (out) => out.split('\x1e').map((r) => r.trim()).filter(Boolean);

  const raw = git(
    'log', logRange, '--first-parent', '--reverse',
    `--since=${startYMD}T00:00:00+08:00`, `--until=${endYMD}T23:59:59+08:00`,
    '--format=%H%x1f%P%x1f%cI%x1f%an%x1f%ae%x1f%cn%x1f%ce%x1f%s%x1f%b%x1e',
  );

  const prs = [];
  const directCommits = [];
  const statsByKey = new Map();

  const recordStat = (user, kind, item) => {
    if (!user || user.name === '未知贡献者' || /dependabot|github-actions/i.test(user.login || user.name)) {
      return;
    }
    const key = (user.login || user.name).toLowerCase();
    if (!statsByKey.has(key)) {
      statsByKey.set(key, {
        user,
        prs: [],
        commits: [],
      });
    } else if (user.verified && !statsByKey.get(key).user.verified) {
      statsByKey.get(key).user = user;
    }
    const entry = statsByKey.get(key);
    if (kind === 'pr') {
      if (!entry.prs.some((p) => p.number === item.number)) entry.prs.push(item);
    } else {
      entry.commits.push(item);
    }
  };

  for (const rec of parseRecords(raw)) {
    const [
      hash,
      parentsText,
      dateIso,
      authorName,
      authorEmail,
      committerName,
      committerEmail,
      subject = '',
      body = '',
    ] = rec.split('\x1f');
    const dateStr = shanghaiParts(new Date(dateIso)).ymd;
    if (dateStr < startYMD || dateStr > endYMD) continue;

    const mMerge = subject.match(/^Merge pull request #(\d+) from (\S+)/);
    const mSquash = subject.match(/^(.*)\s+\(#(\d+)\)$/);

    if (mMerge && Number(mMerge[1]) < 30000) {
      const number = Number(mMerge[1]);
      const rawOwner = mMerge[2].split('/')[0];
      const parents = parentsText.trim().split(/\s+/);
      let title = body.split('\n').map((l) => l.trim()).find((l) => l && !l.startsWith('Merge ')) || '';

      let primaryAuthor = resolveBranchOwner(rawOwner);
      const branchContributors = [];

      if (parents[0] && parents[1]) {
        const branchLog = git(
          'log', `${parents[0]}..${parents[1]}`, '--reverse', '--format=%an%x1f%ae%x1f%s',
        ).split('\n').filter(Boolean);

        const isUpstreamSyncPr = /^(sync upstream|cherry-pick cdda)/i.test(title);
        const counts = new Map();
        for (const bl of branchLog) {
          const [bName = '', bEmail = '', bSubj = ''] = bl.split('\x1f');
          if (isMergeCommitSubject(bSubj)) continue;
          if (!title) title = bSubj;
          if (/\(#\d{5,}\)\s*$/.test(bSubj.trim()) || isUpstreamSyncPr) continue;
          const u = resolveUser(bName, bEmail);
          if (u.verified) {
            branchContributors.push(u);
            const isStyleFix = /^(style|chore\(msvc\)):/i.test(bSubj.trim());
            const weight = isStyleFix ? 0.15 : 1;
            const k = u.login.toLowerCase();
            counts.set(k, {user: u, score: (counts.get(k)?.score || 0) + weight});
          }
        }

        const isRepoHostBranch = rawOwner.toLowerCase() === REPO_OWNER || rawOwner.toLowerCase() === 'lyhglytx';
        if (isRepoHostBranch && counts.size > 0) {
          primaryAuthor = [...counts.values()].sort((a, b) => b.score - a.score)[0].user;
        } else if (!primaryAuthor.verified && counts.size > 0) {
          primaryAuthor = [...counts.values()].sort((a, b) => b.score - a.score)[0].user;
        }
      }

      if (/dependabot/i.test(primaryAuthor.login || primaryAuthor.name)) continue;

      const prObj = {
        number,
        title: title || subject,
        author: primaryAuthor,
        date: dateStr,
        url: `https://github.com/${REPO_SLUG}/pull/${number}`,
      };
      prs.push(prObj);
      recordStat(primaryAuthor, 'pr', prObj);
      for (const coUser of branchContributors) {
        if ((coUser.login || '').toLowerCase() !== (primaryAuthor.login || '').toLowerCase()) {
          recordStat(coUser, 'commit', {hash: hash.slice(0, 8), subject: prObj.title, date: dateStr});
        }
      }
    } else if (mSquash && Number(mSquash[2]) < 30000) {
      const number = Number(mSquash[2]);
      const author = resolveUser(authorName, authorEmail);
      if (/dependabot/i.test(author.login || author.name)) continue;
      const prObj = {
        number,
        title: mSquash[1].trim(),
        author,
        date: dateStr,
        url: `https://github.com/${REPO_SLUG}/pull/${number}`,
      };
      prs.push(prObj);
      recordStat(author, 'pr', prObj);
    } else if (!isMergeCommitSubject(subject)) {
      let actor = resolveUser(authorName, authorEmail);
      if (mSquash && Number(mSquash[2]) >= 30000) {
        const syncer = resolveUser(committerName, committerEmail);
        actor = (syncer.verified && syncer.login !== 'web-flow')
          ? syncer
          : {login: 'LYHGLYTX', name: displayNameForLogin('LYHGLYTX'), verified: true};
      }
      const commitObj = {
        hash: hash.slice(0, 8),
        fullHash: hash,
        subject,
        author: actor,
        date: dateStr,
      };
      directCommits.push(commitObj);
      recordStat(actor, 'commit', commitObj);
    }
  }

  const contributorStats = [...statsByKey.values()]
    .filter((entry) => entry.user.verified && entry.user.login)
    .sort((a, b) => {
      const scoreA = a.prs.length * 3 + a.commits.length;
      const scoreB = b.prs.length * 3 + b.commits.length;
      return scoreB - scoreA || a.user.name.localeCompare(b.user.name);
    });

  return {
    prs,
    directCommits,
    contributorStats,
  };
}

function extractJsonObject(rawText) {
  const cleaned = String(rawText || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  const first = cleaned.indexOf('{');
  const last = cleaned.lastIndexOf('}');
  if (first < 0 || last <= first) return null;
  return JSON.parse(cleaned.slice(first, last + 1));
}

async function requestBilingualAI(period, prs, directCommits, contributorStats) {
  if (NO_AI || (prs.length === 0 && directCommits.length === 0)) return null;

  const contribDigest = contributorStats.map((entry) => {
    const samplePrs = entry.prs.slice(0, 25).map((p) => `#${p.number}: ${p.title}`).join(' | ');
    const sampleCommits = entry.commits.slice(0, 10).map((c) => c.subject).join(' | ');
    return `- login=${entry.user.login} (display=@${entry.user.name}, PRs=${entry.prs.length}, commits=${entry.commits.length}): ${samplePrs || sampleCommits}`;
  }).join('\n');

  const prDigest = prs.slice(0, 180).map((p) => `- #${p.number} (${p.date}, @${p.author.name}): ${p.title}`).join('\n');
  const commitDigest = prs.length === 0
    ? directCommits.slice(0, 40).map((c) => `- ${c.hash} (${c.date}, @${c.author.name}): ${c.subject}`).join('\n')
    : '';

  const systemPrompt = [
    '你是开源末日生存游戏《大灾变：净化协议》（Cataclysm: Cleanwater Bomb）的双语开发日志作者。',
    '请将本期 Git 合并记录总结为严格合法的 JSON 对象（不要输出任何 JSON 之外的解释），同时提供纯中文（zh）与纯英文（en）两套自然语言总结：',
    '{',
    '  "zh_contributors": [{"login": "<GitHub login>", "summary": "<纯中文 1~2 句话概括该开发者本期具体做了什么功能、修了什么问题，关键处带 [#编号](https://github.com/' + REPO_SLUG + '/pull/编号)>"}],',
    '  "zh_narrative": "<纯中文 Markdown 正文，分 2~4 个 ### 中文小标题，用通顺平实的人话把本期做了什么、修了什么讲清楚，附上 [#编号](https://github.com/' + REPO_SLUG + '/pull/编号)，严禁直接粘贴英文标题，严禁写奠定坚实基础/赋能/史诗级等套话>",',
    '  "en_contributors": [{"login": "<GitHub login>", "summary": "<1-2 fluent English sentences summarizing what this developer built or fixed, with [#number](https://github.com/' + REPO_SLUG + '/pull/number)>"}],',
    '  "en_narrative": "<100% pure English Markdown narrative under 2-4 ### English subheadings summarizing what was built and fixed, with [#number](https://github.com/' + REPO_SLUG + '/pull/number) citations and zero Chinese characters>",',
    '  "pr_titles": [{"number": 123, "zh": "<简明准确的纯中文 PR 改动说明>", "en": "<concise accurate pure English PR description>"}]',
    '}',
    '注意：代码标识符、尖括号或花括号一律放进反引号 `...` 内，保证 MDX 安全。',
  ].join('\n');

  const userPrompt = [
    `周期：${period.titleZh} / ${period.titleEn}（${period.start} ~ ${period.end}）`,
    `合并 PR 数：${prs.length}，直接提交数：${directCommits.length}`,
    '本期参与开发者及各自记录：',
    contribDigest,
    prs.length ? `本期 PR 列表：\n${prDigest}` : `本期主线直接提交样本：\n${commitDigest}`,
  ].join('\n\n');

  if (process.env.GEMINI_API_KEY) {
    try {
      const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          systemInstruction: {parts: [{text: systemPrompt}]},
          contents: [{role: 'user', parts: [{text: userPrompt}]}],
          generationConfig: {temperature: 0.2, responseMimeType: 'application/json'},
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('')?.trim();
        const parsed = extractJsonObject(text);
        if (parsed?.zh_narrative && parsed?.en_narrative) return parsed;
      }
    } catch (err) {
      console.warn(`[warn] Gemini 双语总结失败：${err.message}`);
    }
  }

  const apiKey = process.env.OPENAI_API_KEY || process.env.AI_API_KEY || process.env.GITHUB_MODELS_TOKEN || process.env.GITHUB_TOKEN;
  const baseUrl = (process.env.OPENAI_BASE_URL || (
    (process.env.OPENAI_API_KEY || process.env.AI_API_KEY)
      ? 'https://api.openai.com/v1'
      : 'https://models.inference.ai.azure.com'
  )).replace(/\/+$/, '');
  const model = process.env.OPENAI_MODEL || process.env.AI_MODEL || 'gpt-4o-mini';

  if (apiKey) {
    try {
      const res = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.2,
          response_format: {type: 'json_object'},
          messages: [
            {role: 'system', content: systemPrompt},
            {role: 'user', content: userPrompt},
          ],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.choices?.[0]?.message?.content?.trim();
        const parsed = extractJsonObject(text);
        if (parsed?.zh_narrative && parsed?.en_narrative) return parsed;
      }
    } catch (err) {
      console.warn(`[warn] OpenAI/GitHub Models 双语总结失败：${err.message}`);
    }
  }

  return null;
}

function buildFallbackLocalized(period, prs, directCommits, contributorStats, prTitlesCache, lang) {
  const isZh = lang === 'zh';
  const getPrTitle = (p) => {
    const cached = prTitlesCache[String(p.number)];
    if (isZh && cached?.zh) return cached.zh;
    if (!isZh && cached?.en) return cached.en;
    return p.title;
  };

  const contribList = contributorStats.map((entry) => {
    if (entry.prs.length > 0) {
      const sample = entry.prs.slice(-3).reverse().map((p) => `${escapeMDX(getPrTitle(p))}（[#${p.number}](${p.url})）`);
      const suffix = entry.prs.length > sample.length
        ? (isZh ? ` 等共 ${entry.prs.length} 项改动。` : ` and ${entry.prs.length - sample.length} more PRs.`)
        : (isZh ? '。' : '.');
      return {
        login: entry.user.login,
        summary: isZh ? `完成了 ${sample.join('、')}${suffix}` : `Completed ${sample.join('; ')}${suffix}`,
      };
    }
    return {
      login: entry.user.login,
      summary: isZh
        ? `在主分支推进了 ${entry.commits.length} 次底层重构与同步提交。`
        : `Landed ${entry.commits.length} direct mainline refactoring and sync commits.`,
    };
  });

  const narrative = prs.length > 0
    ? prs.slice(0, 20).map((p) => `- ${escapeMDX(getPrTitle(p))}（[#${p.number}](${p.url})，@${escapeMDX(p.author.name)}）`).join('\n')
    : (isZh
        ? `本期以主分支连续架构重构提交为主，共推进 ${directCommits.length} 次提交。`
        : `Focused on continuous mainline architecture refactoring across ${directCommits.length} direct commits.`);

  return {contributors: contribList, narrative};
}

function renderMarkdownPost({
  period,
  lang,
  prs,
  directCommits,
  contributorStats,
  contribSummariesMap,
  narrativeMd,
  prTitlesCache,
}) {
  const isZh = lang === 'zh';
  const title = isZh ? period.titleZh : period.titleEn;

  const frontmatterContributors = contributorStats.map(({user, prs: uPrs, commits: uCommits}) => ({
    login: user.login,
    name: user.name,
    prs: uPrs.length,
    commits: uCommits.length,
  }));

  const countParts = [];
  if (isZh) {
    if (prs.length > 0) countParts.push(`**${prs.length} 个 PR**`);
    if (directCommits.length > 0) countParts.push(`**${directCommits.length} 次主线直接提交**`);
  } else {
    if (prs.length > 0) countParts.push(`**${prs.length} Pull Requests**`);
    if (directCommits.length > 0) countParts.push(`**${directCommits.length} direct mainline commits**`);
  }

  const leadLine = isZh
    ? `${period.start} 至 ${period.end} 期间，《大灾变：净化协议》主分支共合入 ${countParts.join(' 与 ')}，共有 **${contributorStats.length} 位开发者与贡献者**参与。`
    : `From ${period.start} to ${period.end}, Cataclysm: Cleanwater Bomb merged ${countParts.join(' and ')} across **${contributorStats.length} contributors**.`;

  const contributorChips = contributorStats.map(({user, prs: uPrs, commits: uCommits}) => {
    const safeName = escapeMDX(user.name);
    const statHint = isZh
      ? (uPrs.length > 0 ? `${uPrs.length} 个 PR` : `${uCommits.length} 次提交`)
      : (uPrs.length > 0 ? `${uPrs.length} PR${uPrs.length > 1 ? 's' : ''}` : `${uCommits.length} commit${uCommits.length > 1 ? 's' : ''}`);
    return `  <a href="https://github.com/${user.login}" title="@${safeName} (${statHint})" class="contributor-badge"><img src="https://github.com/${user.login}.png?size=40" width="28" height="28" loading="lazy" alt="" /><span>${safeName}</span></a>`;
  });

  const contributorBullets = contributorStats.map((entry) => {
    const {user, prs: uPrs, commits: uCommits} = entry;
    const counts = [];
    if (isZh) {
      if (uPrs.length > 0) counts.push(`合并 ${uPrs.length} 个 PR`);
      if (uCommits.length > 0) counts.push(`${uCommits.length} 次直接提交`);
    } else {
      if (uPrs.length > 0) counts.push(`${uPrs.length} PR${uPrs.length > 1 ? 's' : ''}`);
      if (uCommits.length > 0) counts.push(`${uCommits.length} commit${uCommits.length > 1 ? 's' : ''}`);
    }
    const rawSummary = contribSummariesMap.get(user.login.toLowerCase()) || '';
    const cleanSummary = sanitizeMarkdownForMDX(rawSummary.trim());
    return isZh
      ? `- **[@${escapeMDX(user.name)}](https://github.com/${user.login})**（${counts.join(' · ')}）：${cleanSummary}`
      : `- **[@${escapeMDX(user.name)}](https://github.com/${user.login})** (${counts.join(' · ')}): ${cleanSummary}`;
  });

  const lines = [
    '---',
    `slug: ${period.slug}`,
    `title: ${JSON.stringify(title)}`,
    `date: ${period.publishDate}`,
    'authors: [lyh]',
    `tags: [${period.tag}, activity, auto]`,
    `period_kind: ${period.kind}`,
    `period_month: ${JSON.stringify(period.periodMonth)}`,
    `period_range: ${JSON.stringify(`${period.start} ~ ${period.end}`)}`,
    `pr_count: ${prs.length}`,
    `commit_count: ${directCommits.length}`,
    `contributors_meta: ${JSON.stringify(frontmatterContributors)}`,
    '---',
    '',
    leadLine,
    '',
    isZh ? '## 本期谁做了什么' : '## Who Built & Fixed What',
    '',
    '<div class="contributors-row">',
    ...contributorChips,
    '</div>',
    '',
    ...contributorBullets,
    '',
    '{/* truncate */}',
    '',
    isZh ? '## 本期做了什么、修了什么' : '## What Was Built & Fixed',
    '',
    sanitizeMarkdownForMDX(narrativeMd.trim()),
    '',
  ];

  if (prs.length > 0) {
    lines.push(
      isZh ? '## 合并 PR 明细' : '## Merged Pull Requests',
      '',
      '<details>',
      isZh
        ? `<summary>展开查看本期全部 ${prs.length} 个已合并 PR</summary>`
        : `<summary>Expand all ${prs.length} merged Pull Requests in this period</summary>`,
      '',
      isZh ? '| PR | 日期 | 改动说明 | 开发者 |' : '| PR | Date | Summary | Author |',
      '|---|---|---|---|',
      ...prs.map((p) => {
        const cached = prTitlesCache[String(p.number)];
        const displayTitle = isZh ? (cached?.zh || p.title) : (cached?.en || p.title);
        const authorCell = p.author.verified && p.author.login
          ? `[@${escapeMDX(p.author.name)}](https://github.com/${p.author.login})`
          : escapeMDX(p.author.name);
        return `| [#${p.number}](${p.url}) | ${p.date} | ${escapeTable(displayTitle)} | ${authorCell} |`;
      }),
      '',
      '</details>',
      '',
    );
  }

  return lines.join('\n');
}

async function generateForPeriod(targetRef, period, aiCache) {
  fs.mkdirSync(BLOG_ZH_DIR, {recursive: true});
  fs.mkdirSync(BLOG_EN_DIR, {recursive: true});

  const existingZh = fs.readdirSync(BLOG_ZH_DIR).filter((f) => f.endsWith(`-${period.slug}.md`));
  const existingEn = fs.readdirSync(BLOG_EN_DIR).filter((f) => f.endsWith(`-${period.slug}.md`));

  if (existingZh.includes(period.filename) && existingEn.includes(period.filename) && !FORCE) {
    console.log(`[skip] 已存在中英双语 ${period.filename}（加 --force 可重新生成）`);
    return false;
  }

  const {prs, directCommits, contributorStats} = collectActivity(targetRef, period.start, period.end);
  if (prs.length === 0 && directCommits.length === 0) {
    console.log(`[skip] ${period.start} ~ ${period.end} 无主线更新`);
    return false;
  }

  let periodAi = aiCache.periods[period.slug];
  // 若缓存未命中或新合入了更多 PR，尝试在线请求 AI 双语总结并更新缓存
  if (!periodAi || (typeof periodAi.prCount === 'number' && periodAi.prCount !== prs.length && !NO_AI)) {
    const freshAi = await requestBilingualAI(period, prs, directCommits, contributorStats);
    if (freshAi) {
      periodAi = {
        prCount: prs.length,
        zh_contributors: freshAi.zh_contributors || [],
        zh_narrative: freshAi.zh_narrative || '',
        en_contributors: freshAi.en_contributors || [],
        en_narrative: freshAi.en_narrative || '',
      };
      aiCache.periods[period.slug] = periodAi;
      for (const item of freshAi.pr_titles || []) {
        if (item?.number) {
          aiCache.prTitles[String(item.number)] = {
            zh: item.zh || '',
            en: item.en || '',
          };
        }
      }
      saveAiCache(aiCache);
    }
  }

  const fallbackZh = buildFallbackLocalized(period, prs, directCommits, contributorStats, aiCache.prTitles, 'zh');
  const fallbackEn = buildFallbackLocalized(period, prs, directCommits, contributorStats, aiCache.prTitles, 'en');

  const zhContribMap = new Map(fallbackZh.contributors.map((c) => [c.login.toLowerCase(), c.summary]));
  for (const c of periodAi?.zh_contributors || []) {
    if (c?.login && c?.summary) zhContribMap.set(c.login.toLowerCase(), c.summary);
  }

  const enContribMap = new Map(fallbackEn.contributors.map((c) => [c.login.toLowerCase(), c.summary]));
  for (const c of periodAi?.en_contributors || []) {
    if (c?.login && c?.summary) enContribMap.set(c.login.toLowerCase(), c.summary);
  }

  const zhOutput = renderMarkdownPost({
    period,
    lang: 'zh',
    prs,
    directCommits,
    contributorStats,
    contribSummariesMap: zhContribMap,
    narrativeMd: periodAi?.zh_narrative || fallbackZh.narrative,
    prTitlesCache: aiCache.prTitles,
  });

  const enOutput = renderMarkdownPost({
    period,
    lang: 'en',
    prs,
    directCommits,
    contributorStats,
    contribSummariesMap: enContribMap,
    narrativeMd: periodAi?.en_narrative || fallbackEn.narrative,
    prTitlesCache: aiCache.prTitles,
  });

  if (DRY_RUN) {
    console.log(`[dry-run] 将写入中英双语 ${period.filename} (${prs.length} PRs)`);
    return true;
  }

  for (const oldFile of existingZh) {
    if (oldFile !== period.filename) fs.unlinkSync(path.join(BLOG_ZH_DIR, oldFile));
  }
  for (const oldFile of existingEn) {
    if (oldFile !== period.filename) fs.unlinkSync(path.join(BLOG_EN_DIR, oldFile));
  }

  fs.writeFileSync(path.join(BLOG_ZH_DIR, period.filename), zhOutput, 'utf8');
  fs.writeFileSync(path.join(BLOG_EN_DIR, period.filename), enOutput, 'utf8');
  console.log(`[done] 已写入中英双语 ${period.filename}（${prs.length} PRs，${contributorStats.length} 位贡献者，AI总结：${periodAi ? '已应用' : '回退'}）`);
  return true;
}

async function main() {
  if (!fs.existsSync(path.join(REPO_PATH, '.git'))) {
    console.error(`[error] 找不到 git 仓库：${REPO_PATH}`);
    process.exit(1);
  }
  const targetRef = option('ref')
    || (refExists('refs/remotes/origin/master') ? 'refs/remotes/origin/master' : null)
    || (refExists('refs/heads/master') ? 'refs/heads/master' : 'HEAD');

  const periods = resolvePeriods();
  if (periods.length === 0) {
    console.log('[skip] 今日既非周一也非月初（auto 模式无需生成；手动生成请传 --mode=weekly / monthly / backfill）');
    return;
  }

  const aiCache = loadAiCache();
  for (const period of periods) {
    await generateForPeriod(targetRef, period, aiCache);
  }
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

module.exports = {
  isoWeekLabel,
  sanitizeMarkdownForMDX,
};
