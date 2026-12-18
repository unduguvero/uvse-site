import type { ReactNode } from "react";
import {
  parseLegalDocument,
  type ApprovedLegalDocument,
  type LegalBlock,
} from "../../lib/legal-documents";

const inlinePattern = /\[([^\]]+)\]\((https:\/\/[^)]+|mailto:[^)]+)\)|\*\*([^*]+)\*\*/g;

function isSafeHref(value: string): boolean {
  try {
    const protocol = new URL(value).protocol;
    return protocol === "https:" || protocol === "mailto:";
  } catch {
    return false;
  }
}

function renderInline(value: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let sequence = 0;

  for (const match of value.matchAll(inlinePattern)) {
    const index = match.index ?? 0;
    if (index > cursor) {
      nodes.push(value.slice(cursor, index));
    }

    const [source, linkLabel, linkHref, strongText] = match;
    if (linkLabel && linkHref) {
      nodes.push(
        isSafeHref(linkHref) ? (
          <a href={linkHref} key={`${keyPrefix}-${sequence}`}>
            {renderInline(linkLabel, `${keyPrefix}-${sequence}`)}
          </a>
        ) : (
          linkLabel
        ),
      );
    } else if (strongText) {
      nodes.push(
        <strong key={`${keyPrefix}-${sequence}`}>
          {renderInline(strongText, `${keyPrefix}-${sequence}`)}
        </strong>,
      );
    }

    cursor = index + source.length;
    sequence += 1;
  }

  if (cursor < value.length) nodes.push(value.slice(cursor));
  return nodes;
}

function renderBlock(block: LegalBlock, index: number): ReactNode {
  if (block.kind === "paragraph") {
    return (
      <p key={`paragraph-${index}`}>
        {block.lines.map((line, lineIndex) => (
          <span key={`line-${lineIndex}`}>
            {lineIndex > 0 ? <br /> : null}
            {renderInline(line, `paragraph-${index}-${lineIndex}`)}
          </span>
        ))}
      </p>
    );
  }

  const content = renderInline(block.text, `heading-${index}`);
  switch (block.level) {
    case 1:
      return (
        <h1 id={block.id} key={`heading-${index}`}>
          {content}
        </h1>
      );
    case 2:
      return (
        <h2 id={block.id} key={`heading-${index}`}>
          {content}
        </h2>
      );
    case 3:
      return (
        <h3 id={block.id} key={`heading-${index}`}>
          {content}
        </h3>
      );
    default:
      return (
        <h4 id={block.id} key={`heading-${index}`}>
          {content}
        </h4>
      );
  }
}

export function LegalDocumentPage({
  document,
}: {
  document: ApprovedLegalDocument;
}) {
  const blocks = parseLegalDocument(document.content);
  const sections = blocks.filter(
    (block): block is Extract<LegalBlock, { kind: "heading" }> =>
      block.kind === "heading" && block.level === 2,
  );

  return (
    <section className="legal-page wrap">
      <p className="legal-page__eyebrow">
        Undugu Vero <span aria-hidden="true">/</span> Legal document · Version{" "}
        {document.version}
      </p>
      <div className="legal-page__layout">
        <nav className="legal-toc" aria-label="Contents">
          <h2>On this page</h2>
          <ol>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{renderInline(section.text, section.id)}</a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="legal-document" aria-label={document.title}>
          {blocks.map(renderBlock)}
        </article>
      </div>
    </section>
  );
}
