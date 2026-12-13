import Link from "next/link";
import { PageIntro } from "../components/shell";

export const metadata = { title: "Terms", robots: { index: false, follow: false }, alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return <><PageIntro title="Terms are awaiting approval." description="The website terms need approved operator identity and publication wording." /><section className="wrap pending-page"><p>This page is not a substitute for member terms, product terms or the Foundation’s policies. Approved website terms must be supplied before publication.</p><Link className="inline-link" href="/">Return to Undugu Vero</Link></section></>;
}
