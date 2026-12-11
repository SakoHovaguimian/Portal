import Image from 'next/image';

import { MarkdownContent } from '@/components/ui/components/MarkdownContent';
import { portalPublishingStrings } from '@/strings';

import styles from '../Blog.module.css';
import { BlogContentReader } from './BlogContentReader';
import { BlogDate } from './BlogDate';
import { blogContentText } from '../content/blogContentText';
import type { BlogArticleReaderProps } from '../models/blogArticleReaderProps';
import { blogCategoryLabel } from '../models/blogCategory';
import { blogCoverSource } from '../models/blogCover';
import { isBlogImageUrl } from '../models/blogImageUrl';

const copy = portalPublishingStrings.article;

export function BlogArticleReader({
  article,
  preview = false,
  accountActions,
}: BlogArticleReaderProps) {

  const date = article.publishedAt || article.updatedAt;
  const Heading = preview ? 'h2' : 'h1';

  function renderArticleHeader() {

    return (
      <header className={styles.readerHeader}>
        <div className={styles.readerIntroduction}>
          <Heading className={styles.readerTitle}>
            {article.title || copy.unsavedPreviewTitle}
          </Heading>
          {article.description && (
            <p className={styles.readerDescription}>{article.description}</p>
          )}
        </div>
        <div className={styles.readerByline}>
          <span className={styles.topic}>
            {preview
              ? copy.draftPreviewLabel
              : blogCategoryLabel(article.category)}
          </span>
          <span>{copy.authorByline(article.author || copy.defaultAuthor)}</span>
          <BlogDate value={date} long />
          <span>
            {copy.readingTime(
              Math.max(
                1,
                Math.ceil(
                  `${blogContentText(article.content)} ${article.body ?? ''}`.split(
                    /\s+/,
                  ).length / 200,
                ),
              ),
            )}
          </span>
        </div>
      </header>
    );

  }

  function renderArticleCover() {

    if (!isBlogImageUrl(article.cover)) { return null; }
    return (
      <div className={styles.readerCover} data-cover={article.cover}>
        <Image
          src={blogCoverSource(article.cover)}
          unoptimized
          width={1000}
          height={600}
          alt={copy.coverAlt(article.title)}
          loading={preview ? 'lazy' : 'eager'}
          sizes="(max-width: 900px) 94vw, 1120px"
        />
      </div>
    );

  }

  function renderArticleBody() {

    return (
      <div className={styles.readerBody}>
        {article.content.length ? (
          <BlogContentReader content={article.content} />
        ) : !article.body?.trim() ? (
          <p>{copy.previewEmptyHint}</p>
        ) : null}
        {article.body?.trim() && (
          <MarkdownContent value={article.body} headingContext="article" />
        )}
      </div>
    );

  }

  return (
    <article className={styles.reader} data-preview={preview || undefined}>
      {renderArticleHeader()}
      {renderArticleCover()}
      <div className={styles.readerContent}>
        {renderArticleBody()}
        {!preview && accountActions && (
          <div className={styles.readerAside}>{accountActions}</div>
        )}
      </div>
    </article>
  );

}
