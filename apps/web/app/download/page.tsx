import Link from "next/link";
import downloads from "../../content/downloads.json";
import { PageIntro, SectionHeading } from "../components/shell";

export const metadata = { title: "Undugu app access", description: "Check the Undugu app audience, platform and current download status.", alternates: { canonical: "/download" } };

export default function MemberDownloadPage() {
  const memberApp = downloads.find((app) => app.id === "member-app")!;
  return (
    <>
      <PageIntro title="Undugu app" description="The member app is intended for members and invited participants after the relevant community has confirmed access." />
      <section className="wrap section-wrap">
        <SectionHeading title="The download is not available yet." description="The approved release, platform destination and access instructions are still pending." />
        <article className="app-detail app-detail--single">
          <span className="app-card__mark" aria-hidden="true">M</span>
          <h2>{memberApp.name}</h2>
          <p><strong>For:</strong> {memberApp.audience}</p>
          <p><strong>Platform:</strong> {memberApp.platform}</p>
          <p>{memberApp.message}</p>
          <span className="availability-line">Not available to download from this site</span>
          <p><Link className="inline-link" href="/contact?community=not-sure">Ask about participation or existing-member help <span aria-hidden="true">↗</span></Link></p>
          <p><Link className="inline-link" href="/download/admin">Looking for Undugu Admin? <span aria-hidden="true">↗</span></Link></p>
        </article>
      </section>
    </>
  );
}
