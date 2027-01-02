import React, {useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  PageMetadata,
  HtmlClassNameProvider,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import BlogLayout from '@theme/BlogLayout';
import BlogListPaginator from '@theme/BlogListPaginator';
import SearchMetadata from '@theme/SearchMetadata';
import BlogPostItems from '@theme/BlogPostItems';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

function shanghaiYearMonth(dateIso) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
  }).formatToParts(new Date(dateIso));
  const y = parts.find((p) => p.type === 'year')?.value || '2026';
  const m = parts.find((p) => p.type === 'month')?.value || '01';
  return `${y}-${m}`;
}

function formatMonthLabel(ym, isZh) {
  const [y, m] = ym.split('-');
  if (isZh) return `${y} 年 ${Number(m)} 月`;
  const dt = new Date(Date.UTC(Number(y), Number(m) - 1, 1));
  return dt.toLocaleDateString('en-US', {month: 'long', year: 'numeric', timeZone: 'UTC'});
}

function formatDay(dateIso) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(dateIso));
}

function isRoadmapOrIndependent(item) {
  const fm = item.content?.metadata?.frontMatter || {};
  const slug = fm.slug || '';
  if (fm.period_kind === 'roadmap' || fm.pinned) return true;
  if (fm.period_kind === 'weekly' || fm.period_kind === 'monthly') return false;
  if (/^(weekly|monthly)-/.test(slug)) return false;
  return true;
}

function ContributorStrip({list = [], max = 14}) {
  if (!Array.isArray(list) || list.length === 0) return null;
  const shown = list.slice(0, max);
  const rest = list.length - shown.length;
  return (
    <div className={styles.contribStrip}>
      {shown.map((c) => (
        <span
          key={c.login}
          className={styles.contribChip}
          title={`@${c.name}${c.prs ? ` (${c.prs} PR)` : ''}`}>
          <img
            src={`https://github.com/${c.login}.png?size=40`}
            width="20"
            height="20"
            loading="lazy"
            alt=""
          />
          <span>{c.name}</span>
        </span>
      ))}
      {rest > 0 && <span className={styles.contribMore}>+{rest}</span>}
    </div>
  );
}

function GroupedMainBlogList({items, isZh}) {
  const [expandAll, setExpandAll] = useState(false);

  const roadmapItems = [];
  const monthMap = new Map();

  for (const item of items) {
    if (isRoadmapOrIndependent(item)) {
      roadmapItems.push(item);
      continue;
    }
    const meta = item.content.metadata;
    const fm = meta.frontMatter || {};
    const ym = fm.period_month || shanghaiYearMonth(meta.date);
    if (!monthMap.has(ym)) {
      monthMap.set(ym, {ym, monthly: [], weekly: []});
    }
    const group = monthMap.get(ym);
    if (fm.period_kind === 'monthly' || /monthly-/.test(meta.permalink)) {
      group.monthly.push(item);
    } else {
      group.weekly.push(item);
    }
  }

  const monthGroups = [...monthMap.values()].sort((a, b) => b.ym.localeCompare(a.ym));
  for (const g of monthGroups) {
    g.monthly.sort((a, b) => new Date(b.content.metadata.date) - new Date(a.content.metadata.date));
    g.weekly.sort((a, b) => new Date(b.content.metadata.date) - new Date(a.content.metadata.date));
  }

  return (
    <div className={styles.feedWrap}>
      <header className={styles.pageHead}>
        <div>
          <Heading as="h1" className={styles.pageTitle}>
            {isZh ? '项目动态' : 'Project Updates'}
          </Heading>
          <p className={styles.pageDesc}>
            {isZh ? (
              <>
                《开发方向》独立置顶维护（含本阶段全体贡献者与实际贡献记录）；日常进展按<strong>月份</strong>包裹归档，每月内含<strong>月度总结</strong>与<strong>每周开发周报</strong>。早期 167 篇每日自动记录存放在{' '}
                <Link to="/blog-archive">历史每日归档</Link>。
              </>
            ) : (
              <>
                Development Direction is maintained as an independent pinned post (including stage contributors and their concrete work). Ongoing progress is wrapped by month, containing both monthly summaries and weekly dev reports.
              </>
            )}
          </p>
        </div>
      </header>

      {roadmapItems.length > 0 && (
        <section className={styles.roadmapBlock} aria-label={isZh ? '独立开发方向' : 'Development Direction'}>
          <div className={styles.blockHeader}>
            <span className={styles.roadmapTag}>{isZh ? '独立置顶 · 开发方向' : 'PINNED · ROADMAP'}</span>
            <span className={styles.blockHint}>
              {isZh ? '每次发布新开发方向时，同步汇总自上次开发方向以来的贡献者与贡献内容' : 'Includes stage contributors & full development chronicle'}
            </span>
          </div>

          {roadmapItems.map(({content: PostContent}) => {
            const meta = PostContent.metadata;
            return (
              <article key={meta.permalink} className={styles.roadmapCard}>
                <div className={styles.roadmapCardTop}>
                  <Heading as="h2" className={styles.roadmapTitle}>
                    <Link to={meta.permalink}>{meta.title}</Link>
                  </Heading>
                  <time className={styles.dateMeta} dateTime={meta.date}>
                    {isZh ? `更新于 ${formatDay(meta.date)}` : formatDay(meta.date)}
                  </time>
                </div>
                <p className={styles.roadmapSummary}>
                  {isZh
                    ? '内含：一、自项目启动至今本阶段贡献者与每人实际落地的具体内容；二、当前正在攻坚的性能优化与后续演进方向；三、分叉创立以来八个阶段的完整 PR 开发纪实。'
                    : meta.description}
                </p>
                <div className={styles.roadmapActions}>
                  <Link className="button button--primary button--sm" to={meta.permalink}>
                    {isZh ? '查看开发方向与阶段贡献者全文 →' : 'Read full roadmap & contributors →'}
                  </Link>
                </div>
              </article>
            );
          })}
        </section>
      )}

      <section className={styles.monthsSection} aria-label={isZh ? '按月归档的周报与月报' : 'Monthly & Weekly Summaries'}>
        <div className={styles.monthsToolbar}>
          <Heading as="h2" className={styles.monthsHeading}>
            {isZh ? '按月归档（月度总结 + 每周周报）' : 'Archive by Month (Monthly & Weekly Reports)'}
          </Heading>
          <button
            type="button"
            className={styles.toggleBtn}
            onClick={() => setExpandAll((prev) => !prev)}>
            {expandAll
              ? isZh ? '只展开近期月份' : 'Collapse older months'
              : isZh ? '展开全部月份' : 'Expand all months'}
          </button>
        </div>

        <div className={styles.monthList}>
          {monthGroups.map((group, idx) => {
            // Compute month stats from monthly post if available, otherwise sum weekly posts
            const monthSource = group.monthly[0]?.content?.metadata?.frontMatter;
            let totalPrs = monthSource?.pr_count ?? 0;
            let totalCommits = monthSource?.commit_count ?? 0;
            const contribByLogin = new Map();

            if (monthSource && Array.isArray(monthSource.contributors_meta)) {
              for (const c of monthSource.contributors_meta) {
                contribByLogin.set(c.login, c);
              }
            } else {
              totalPrs = 0;
              totalCommits = 0;
              for (const w of group.weekly) {
                const wfm = w.content.metadata.frontMatter || {};
                totalPrs += Number(wfm.pr_count || 0);
                totalCommits += Number(wfm.commit_count || 0);
                for (const c of wfm.contributors_meta || []) {
                  if (!contribByLogin.has(c.login)) contribByLogin.set(c.login, c);
                }
              }
            }

            const isOpen = expandAll || idx < 2;

            return (
              <details
                key={`${group.ym}-${expandAll ? 'all' : 'default'}`}
                className={styles.monthBox}
                open={isOpen}>
                <summary className={styles.monthSummary}>
                  <div className={styles.monthTitleRow}>
                    <span className={styles.monthCaret} aria-hidden="true">▸</span>
                    <span className={styles.monthName}>{formatMonthLabel(group.ym, isZh)}</span>
                    <span className={styles.monthCountBadge}>
                      {isZh
                        ? `${group.monthly.length ? `${group.monthly.length} 篇月总结 · ` : ''}${group.weekly.length} 篇周总结`
                        : `${group.monthly.length} monthly · ${group.weekly.length} weekly`}
                    </span>
                  </div>
                  <div className={styles.monthStats}>
                    {totalPrs > 0 && (
                      <span>{isZh ? `合并 ${totalPrs} 个 PR` : `${totalPrs} PRs`}</span>
                    )}
                    {totalCommits > 0 && totalPrs === 0 && (
                      <span>{isZh ? `${totalCommits} 次主线提交` : `${totalCommits} commits`}</span>
                    )}
                    {contribByLogin.size > 0 && (
                      <span>{isZh ? `${contribByLogin.size} 位贡献者` : `${contribByLogin.size} contributors`}</span>
                    )}
                  </div>
                </summary>

                <div className={styles.monthBody}>
                  {group.monthly.map(({content: PostContent}) => {
                    const meta = PostContent.metadata;
                    const fm = meta.frontMatter || {};
                    const contribs = fm.contributors_meta || [];
                    return (
                      <article key={meta.permalink} className={clsx(styles.postCard, styles.monthlyCard)}>
                        <div className={styles.postHeader}>
                          <div className={styles.postTitleGroup}>
                            <span className={styles.badgeMonthly}>{isZh ? '月度总结' : 'MONTHLY'}</span>
                            <Heading as="h3" className={styles.postTitle}>
                              <Link to={meta.permalink}>{meta.title}</Link>
                            </Heading>
                          </div>
                          <div className={styles.postMetrics}>
                            {fm.pr_count > 0 && <span>{fm.pr_count} PR</span>}
                            {fm.commit_count > 0 && <span>{isZh ? `${fm.commit_count} 直接提交` : `${fm.commit_count} commits`}</span>}
                            <span>{isZh ? `${contribs.length} 位贡献者` : `${contribs.length} contributors`}</span>
                          </div>
                        </div>
                        <ContributorStrip list={contribs} max={18} />
                      </article>
                    );
                  })}

                  {group.weekly.length > 0 && (
                    <div className={styles.weeklyList}>
                      {group.weekly.map(({content: PostContent}) => {
                        const meta = PostContent.metadata;
                        const fm = meta.frontMatter || {};
                        const contribs = fm.contributors_meta || [];
                        return (
                          <article key={meta.permalink} className={styles.postCard}>
                            <div className={styles.postHeader}>
                              <div className={styles.postTitleGroup}>
                                <span className={styles.badgeWeekly}>{isZh ? '周总结' : 'WEEKLY'}</span>
                                <Heading as="h3" className={styles.postTitle}>
                                  <Link to={meta.permalink}>{meta.title}</Link>
                                </Heading>
                              </div>
                              <div className={styles.postMetrics}>
                                {fm.pr_count > 0 && <span>{fm.pr_count} PR</span>}
                                {fm.commit_count > 0 && fm.pr_count === 0 && (
                                  <span>{isZh ? `${fm.commit_count} 直接提交` : `${fm.commit_count} commits`}</span>
                                )}
                                <span>{isZh ? `${contribs.length} 位贡献者` : `${contribs.length} contributors`}</span>
                              </div>
                            </div>
                            <ContributorStrip list={contribs} max={14} />
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              </details>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function BlogListPageMetadata(props) {
  const {metadata} = props;
  const {
    siteConfig: {title: siteTitle},
  } = useDocusaurusContext();
  const {blogDescription, blogTitle, permalink} = metadata;
  const isBlogOnlyMode = permalink === '/';
  const title = isBlogOnlyMode ? siteTitle : blogTitle;
  return (
    <>
      <PageMetadata title={title} description={blogDescription} />
      <SearchMetadata tag="blog_posts_list" />
    </>
  );
}

function BlogListPageContent(props) {
  const {metadata, items, sidebar} = props;
  const {i18n} = useDocusaurusContext();
  const isZh = i18n.currentLocale === 'zh-Hans';
  const isLegacyArchive = String(metadata?.permalink || '').includes('blog-archive');

  if (isLegacyArchive) {
    return (
      <BlogLayout sidebar={sidebar}>
        <BlogPostItems items={items} />
        <BlogListPaginator metadata={metadata} />
      </BlogLayout>
    );
  }

  return (
    <BlogLayout sidebar={sidebar}>
      <GroupedMainBlogList items={items} isZh={isZh} />
    </BlogLayout>
  );
}

export default function BlogListPage(props) {
  return (
    <HtmlClassNameProvider
      className={clsx(
        ThemeClassNames.wrapper.blogPages,
        ThemeClassNames.page.blogListPage,
      )}>
      <BlogListPageMetadata {...props} />
      <BlogListPageStructuredData {...props} />
      <BlogListPageContent {...props} />
    </HtmlClassNameProvider>
  );
}
