import Link from "next/link";
import { PageIntro } from "../components/shell";

export const metadata = { title: "Privacy", robots: { index: false, follow: false }, alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return <><PageIntro title="Privacy information is being prepared." description="The public privacy notice needs approved operator details, data handling practices and contact information." /><section className="wrap pending-page"><p>This page is a publication placeholder. Do not use this marketing site to submit personal, identity, account or financial information. The enquiry form remains inactive until the privacy notice and delivery configuration are approved.</p><Link className="inline-link" href="/contact">Return to enquiries</Link></section></>;
}
