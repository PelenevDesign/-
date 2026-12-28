import { Fragment } from 'react';
import type { RichTextBlock, TextSpan } from '../../types';
import { getSafeExternalHref } from '../../utils';

function renderSpan(span: TextSpan, key: number) {
  let content: React.ReactNode = span.text;

  if (span.code) {
    content = (
      <code className="rounded bg-[var(--code-bg)] px-1.5 py-0.5 font-mono text-[0.875em] text-[var(--code-text)]">
        {content}
      </code>
    );
  }
  if (span.bold) {
    content = <strong className="font-semibold text-[var(--text)]">{content}</strong>;
  }
  if (span.italic) {
    content = <em>{content}</em>;
  }
  if (span.href) {
    const safeHref = getSafeExternalHref(span.href);
    if (safeHref) {
      content = (
        <a
          href={safeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-[var(--border-strong)] underline-offset-2 hover:text-[var(--text)]"
        >
          {content}
        </a>
      );
    }
  }

  return <Fragment key={key}>{content}</Fragment>;
}

/**
 * Безопасный рендер структурированного текста без dangerouslySetInnerHTML.
 */
export function BlockRichText({ block }: { block: RichTextBlock }) {
  return (
    <div className="space-y-4 text-[15px] leading-[1.65] text-[var(--text-secondary)]">
      {block.nodes.map((node, nodeIdx) => {
        if (node.type === 'paragraph') {
          return <p key={nodeIdx}>{node.children.map((span, i) => renderSpan(span, i))}</p>;
        }
        const ListTag = node.ordered ? 'ol' : 'ul';
        return (
          <ListTag
            key={nodeIdx}
            className={
              node.ordered
                ? 'list-decimal space-y-1.5 pl-5'
                : 'list-disc space-y-1.5 pl-5'
            }
          >
            {node.items.map((itemSpans, itemIdx) => (
              <li key={itemIdx}>{itemSpans.map((span, i) => renderSpan(span, i))}</li>
            ))}
          </ListTag>
        );
      })}
    </div>
  );
}
