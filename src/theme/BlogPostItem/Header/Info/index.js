import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import {useDateTimeFormat} from '@docusaurus/theme-common/internal';
import styles from './styles.module.css';

function Spacer() {
  return <>{' · '}</>;
}

function AuthorChip({author, imgUrl, link, badge}) {
  return (
    <div className={styles.chip}>
      {badge && (
        <span className={clsx(styles.chipBadge, styles[`badge${badge}`])}>
          {badge}
        </span>
      )}
      <Link href={link} className={styles.chipLink}>
        {imgUrl && (
          <img className={styles.chipAvatar} src={imgUrl} alt="" />
        )}
      </Link>
      <Link href={link} className={styles.chipName}>
        {author.name}
      </Link>
    </div>
  );
}

export default function BlogPostItemHeaderInfo({className}) {
  const {i18n} = useDocusaurusContext();
  const isZh = i18n.currentLocale === 'zh-Hans';
  const {metadata, assets, frontMatter} = useBlogPost();
  const {date, readingTime} = metadata;
  const authors = metadata.authors;

  const dateTimeFormat = useDateTimeFormat({
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const formattedDate = dateTimeFormat.format(new Date(date));

  const badges = Array.isArray(frontMatter.author_badges)
    ? frontMatter.author_badges
    : [];
  const awardedAuthors = badges.length > 0 ? authors.slice(0, badges.length) : [];

  return (
    <div className={clsx(styles.container, className)}>
      <div className={styles.metaLine}>
        <time dateTime={date}>{formattedDate}</time>
        {typeof readingTime !== 'undefined' && readingTime > 0 && (
          <>
            <Spacer />
            <span>
              {isZh
                ? `${Math.ceil(readingTime)} 分钟阅读`
                : `${Math.ceil(readingTime)} min read`}
            </span>
          </>
        )}
        {badges.length === 0 && authors.length === 1 && authors[0]?.name && (
          <>
            <Spacer />
            <span>{authors[0].name}</span>
          </>
        )}
      </div>

      {awardedAuthors.length > 0 && (
        <div className={styles.chips}>
          {awardedAuthors.map((author, idx) => {
            const imgUrl = assets.authorsImageUrls?.[idx] ?? author.imageURL;
            const link = author.url || author.page?.permalink || '#';
            return (
              <AuthorChip
                key={idx}
                author={author}
                imgUrl={imgUrl}
                link={link}
                badge={badges[idx]}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
