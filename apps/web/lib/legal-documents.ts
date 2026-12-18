import { createHash } from "node:crypto";
import snapshot from "../content/legal/approved-current-v1.0.2.json";

export type LegalDocumentType = "privacy_policy" | "terms_of_service";

export type ApprovedLegalDocument = Readonly<{
  document_type: LegalDocumentType;
  title: string;
  version: string;
  content_hash: string;
  effective_at: string;
  published_at: string;
  content: string;
}>;

export type LegalBlock =
  | Readonly<{ kind: "heading"; level: number; text: string; id: string }>
  | Readonly<{ kind: "paragraph"; lines: readonly string[] }>;

type LegalSnapshot = Readonly<{
  source_url: string;
  retrieved_at: string;
  documents: readonly ApprovedLegalDocument[];
}>;

function isLegalDocumentType(value: string): value is LegalDocumentType {
  return value === "privacy_policy" || value === "terms_of_service";
}

const approvedSnapshot: LegalSnapshot = {
  ...snapshot,
  documents: snapshot.documents.map((document) => {
    if (!isLegalDocumentType(document.document_type)) {
      throw new Error("Unexpected document type in approved legal snapshot");
    }
    return { ...document, document_type: document.document_type };
  }),
};

export function getApprovedLegalDocument(
  documentType: LegalDocumentType,
): ApprovedLegalDocument {
  const document = approvedSnapshot.documents.find(
    (candidate) => candidate.document_type === documentType,
  );

  if (!document || document.version !== "1.0.2") {
    throw new Error(`Approved legal document is unavailable: ${documentType}`);
  }

  const actualHash = createHash("sha256")
    .update(document.content, "utf8")
    .digest("hex");
  if (actualHash !== document.content_hash) {
    throw new Error(`Approved legal document hash mismatch: ${documentType}`);
  }

  return document;
}

function slugifyHeading(text: string): string {
  const plainText = text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*/g, "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return plainText || "section";
}

export function parseLegalDocument(content: string): readonly LegalBlock[] {
  const slugCounts = new Map<string, number>();

  return content
    .trim()
    .split(/\n{2,}/)
    .filter(Boolean)
    .map((block): LegalBlock => {
      const heading = /^(#{1,6})\s+(.+)$/.exec(block);
      if (heading) {
        const baseId = slugifyHeading(heading[2]);
        const count = (slugCounts.get(baseId) ?? 0) + 1;
        slugCounts.set(baseId, count);
        return {
          kind: "heading",
          level: heading[1].length,
          text: heading[2],
          id: count === 1 ? baseId : `${baseId}-${count}`,
        };
      }

      return { kind: "paragraph", lines: block.split("\n") };
    });
}
