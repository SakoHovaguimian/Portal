'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';

import {
  Accordion,
  Button,
  IconButton,
  ReorderableList,
  UiIcon,
} from '@/components/ui';
import { usePresentationService } from '@/presentation/PresentationProvider';
import { portalPublishingStrings } from '@/strings';

import styles from './BlogBuilder.module.css';
import { BlogBlockFields } from './BlogBlockFields';
import { BlogBlockPreview } from './BlogBlockPreview';
import { createBlogContent } from '../../content/createBlogContent';
import { BlogContentSchema } from '../../models/blogContent';
import type { BlogContentBuilderProps } from '../../models/blogContentBuilderProps';
import {
  BlogContentTypeSchema,
  type BlogContentType,
} from '../../models/blogContentType';
import { BlogReadableContentSchema } from '../../models/blogReadableContent';
import type { StoredBlogContent } from '../../models/storedBlogContent';

const copy = portalPublishingStrings.builder;

const blockTypeLabel = (type: string) =>
  Object.hasOwn(copy.types, type) ? copy.types[type as BlogContentType] : type;

export function BlogContentBuilder({
  content,
  disabled,
  showErrors,
  onChangeAction,
  onUploadStateChangeAction,
}: BlogContentBuilderProps) {

  const [paletteOpen, setPaletteOpen] = useState(false);
  const presentation = usePresentationService();
  const add = (contentType: BlogContentType) => {

    const block = createBlogContent(contentType);
    onChangeAction([...content, block]);
    setPaletteOpen(false);
    requestAnimationFrame(() => {

      const target = document.getElementById(`blog-block-${block.id}`);
      target?.scrollIntoView({ block: 'nearest' });
      (
        (target?.querySelector('input, textarea') ||
          target?.querySelector('button')) as HTMLElement | null
      )?.focus();

    });

  };
  const remove = async (block: StoredBlogContent) => {

    const confirmed = await presentation.showAlert({
      title: copy.removeTitle,
      description: copy.removeDescription,
      confirmLabel: copy.remove,
      cancelLabel: copy.keep,
      tone: 'danger',
    });
    if (confirmed) {

      const remainingContent = content.filter((item) => {

        const isDifferentBlock = item !== block;
        return isDifferentBlock;

      });
      onChangeAction(remainingContent);

    }

  };

  function renderBlockRow(
    block: StoredBlogContent,
    index: number,
    controls: ReactNode,
    handle: ReactNode,
  ) {

    const result = showErrors ? BlogContentSchema.safeParse(block) : null;
    const invalid = result && !result.success;
    const readable = BlogReadableContentSchema.safeParse(block);
    const unsupported =
      invalid &&
      result.error.issues.some(
        (issue) => issue.code === 'unrecognized_keys',
      );
    const errorPaths = invalid
      ? result.error.issues.map((issue) => {

        const errorPath = issue.path.slice(1).join('.');
        return errorPath;

      })
      : [];
    return (
      <div id={`blog-block-${block.id}`} className={styles.builderBlock}>
        <div className={styles.builderBlockHeader}>
          <div className="flex min-w-0 items-center gap-2">
            {handle}
            <h3>
              {copy.blockLabel(
                index + 1,
                blockTypeLabel(block.contentType),
              )}
            </h3>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {controls}
            <IconButton
              label={copy.removeLabel(blockTypeLabel(block.contentType))}
              variant="destructive"
              disabled={disabled}
              onClick={() => void remove(block)}
            >
              <UiIcon name="trash" />
            </IconButton>
          </div>
        </div>
        <div
          className="grid min-w-0 gap-4"
          aria-describedby={
            invalid ? `blog-block-${block.id}-error` : undefined
          }
        >
          {readable.success ? (
            <BlogBlockFields
              block={readable.data}
              disabled={disabled}
              errorPaths={errorPaths}
              onUploadStateChangeAction={onUploadStateChangeAction}
              onChangeAction={(next) => {

                const nextContent = content.map((item, itemIndex) => {

                  const nextItem = itemIndex === index ? next : item;
                  return nextItem;

                });
                onChangeAction(nextContent);

              }}
            />
          ) : (
            <p className="m-0 text-sm text-tertiary">
              {copy.savedBlockUnavailableDescription}
            </p>
          )}
          {(!readable.success || unsupported) && (
            <Accordion
              items={[
                {
                  id: `saved-${block.id}`,
                  title: copy.savedBlockDataLabel,
                  content: (
                    <>
                      <pre className="whitespace-pre-wrap wrap-anywhere text-sm">
                        {JSON.stringify(block, null, 2)}
                      </pre>
                      <p className="m-0 text-sm text-tertiary">
                        {copy.replaceSavedBlockDescription}
                      </p>
                    </>
                  ),
                },
              ]}
            />
          )}
          {invalid && (
            <p
              id={`blog-block-${block.id}-error`}
              role="alert"
              className="m-0 text-sm text-error-primary"
            >
              {unsupported
                ? copy.unsupportedStoredFieldsHint
                : result.error.issues[0]?.message || copy.invalidBlockHint}
            </p>
          )}
        </div>
      </div>
    );

  }

  function renderBlockList() {

    if (content.length === 0) {

      return (
        <div className={styles.builderEmpty}>
          <h3>{copy.emptyTitle}</h3>
          <p>{copy.emptyDescription}</p>
        </div>
      );

    }
    return (
      <ReorderableList
        variant="cards"
        undo
        items={content}
        disabled={disabled}
        label={copy.contentLabel}
        handleLabel={(block) =>
          copy.moveLabel(blockTypeLabel(block.contentType))
        }
        upLabel={(block) =>
          copy.moveUpLabel(blockTypeLabel(block.contentType))
        }
        downLabel={(block) =>
          copy.moveDownLabel(blockTypeLabel(block.contentType))
        }
        onMove={(id, targetId) => {

          const reorderedContent = [...content];
          const from = reorderedContent.findIndex((item) => item.id === id);
          const to = reorderedContent.findIndex((item) => item.id === targetId);
          if (from < 0 || to < 0) { return; }
          reorderedContent.splice(to, 0, reorderedContent.splice(from, 1)[0]);
          onChangeAction(reorderedContent);

        }}
        renderItem={renderBlockRow}
      />
    );

  }

  function renderPaletteButton(type: BlogContentType) {

    return (
      <Button
        key={type}
        variant="secondary"
        className={styles.builderPaletteButton}
        disabled={disabled}
        onClick={() => add(type)}
      >
        <BlogBlockPreview type={type} />
        <span className={styles.builderPaletteCopy}>
          <span>{copy.types[type]}</span>
          <span className={styles.builderPaletteDescription}>
            {copy.typeDescriptions[type]}
          </span>
        </span>
      </Button>
    );

  }

  function renderBlockPalette() {

    if (!paletteOpen) { return null; }
    const paletteButtons = BlogContentTypeSchema.options.map(renderPaletteButton);
    return (
      <div
        id="blog-block-palette"
        className={styles.builderPalette}
        role="group"
        aria-label={copy.paletteTitle}
      >
        <p className="col-span-full m-0 text-sm text-tertiary">
          {copy.paletteDescription}
        </p>
        {paletteButtons}
      </div>
    );

  }

  return (
    <div id="blog-content" tabIndex={-1} className={styles.builder}>
      {renderBlockList()}
      <Button
        variant="secondary"
        className="justify-self-start"
        disabled={disabled || content.length >= 100}
        aria-expanded={paletteOpen}
        aria-controls="blog-block-palette"
        onClick={() => setPaletteOpen(!paletteOpen)}
      >
        <UiIcon name="plus" />
        {paletteOpen ? copy.closePalette : copy.addBlock}
      </Button>
      {content.length >= 100 && (
        <p className="m-0 text-sm text-tertiary">{copy.tooManyBlocksHint}</p>
      )}
      {renderBlockPalette()}
    </div>
  );

}
