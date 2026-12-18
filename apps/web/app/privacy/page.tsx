import type { Metadata } from "next";
import { LegalDocumentPage } from "../components/legal-document";
import { getApprovedLegalDocument } from "../../lib/legal-documents";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the current Undugu Vero Privacy Policy, version 1.0.2.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalDocumentPage document={getApprovedLegalDocument("privacy_policy")} />;
}
