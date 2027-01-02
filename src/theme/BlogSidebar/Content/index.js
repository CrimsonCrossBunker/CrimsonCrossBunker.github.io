import React, {memo} from 'react';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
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
  return dt.toLocaleDateString('en-US', {month: 'short', year: 'numeric', timeZone: 'UTC'});
}

function isIndependentSidebarItem(item) {
  const p = String(item.permalink || '');
  return !/\/(weekly|monthly)-/.test(p);
}

function BlogSidebarContent({items, ListComponent}) {
  const {pathname} = useLocation();
  const {i18n} = useDocusaurusContext();
  const isZh = i18n.currentLocale === 'zh-Hans';

  if (!items || items.length === 0) return null;

  const isLegacyArchive = items.some((it) => String(it.permalink || '').includes('blog-archive'));
  if (isLegacyArchive) {
    return <ListComponent items={items} />;
  }

  const independentItems = [];
  const monthMap = new Map();

  for (const item of items) {
    if (isIndependentSidebarItem(item)) {
      independentItems.push(item);
      continue;
    }
    // Extract YYYY-MM from /monthly-YYYY-MM if present, else from item.date
    const mMatch = String(item.permalink || '').match(/\/monthly-(\d{4}-\d{2})/);
    const ym = mMatch ? mMatch[1] : shanghaiYearMonth(item.date);
    if (!monthMap.has(ym)) {
      monthMap.set(ym, {ym, monthly: [], weekly: []});
    }
    const g = monthMap.get(ym);
    if (/\/monthly-/.test(item.permalink)) g.monthly.push(item);
    else g.weekly.push(item);
  }

  const monthGroups = [...monthMap.values()].sort((a, b) => b.ym.localeCompare(a.ym));

  return (
    <div className={styles.sidebarWrap}>
      {independentItems.length > 0 && (
        <div className={styles.independentGroup}>
          <div className={styles.groupTitle}>{isZh ? '开发方向（独立）' : 'Roadmap'}</div>
          <ListComponent items={independentItems} />
        </div>
      )}

      <div className={styles.monthGroups}>
        {monthGroups.map((g, idx) => {
          const ordered = [...g.monthly, ...g.weekly];
          const hasActive = ordered.some((it) => pathname === it.permalink || pathname === `${it.permalink}/`);
          return (
            <details
              key={g.ym}
              className={styles.monthDetails}
              open={hasActive || idx < 2}>
              <summary className={styles.monthHeading}>
                <span className={styles.caret} aria-hidden="true">▸</span>
                <span>{formatMonthLabel(g.ym, isZh)}</span>
                <small className={styles.count}>{ordered.length}</small>
              </summary>
              <div className={styles.monthItems}>
                <ListComponent items={ordered} />
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}

export default memo(BlogSidebarContent);
