import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import styles from './styles.module.css';

export default function BlogPostItemHeaderTitle({className}) {
  const {i18n} = useDocusaurusContext();
  const isZh = i18n.currentLocale === 'zh-Hans';
  const {metadata, frontMatter, isBlogPostPage} = useBlogPost();
  const {permalink, title} = metadata;
  const isPinned = Boolean(frontMatter?.pinned);
  const TitleHeading = isBlogPostPage ? 'h1' : 'h2';

  return (
    <TitleHeading className={clsx(styles.title, className)}>
      {isPinned && <span className={styles.pinBadge}>{isZh ? '置顶' : 'PINNED'}</span>}
      {isBlogPostPage ? title : <Link to={permalink}>{title}</Link>}
    </TitleHeading>
  );
}
