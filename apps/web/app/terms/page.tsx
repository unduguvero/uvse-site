import type { Metadata } from "next";
import { LegalDocumentPage } from "../components/legal-document";
import { getApprovedLegalDocument } from "../../lib/legal-documents";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read the current Undugu Vero Terms of Service, version 1.0.2.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalDocumentPage document={getApprovedLegalDocument("terms_of_service")} />;
}
