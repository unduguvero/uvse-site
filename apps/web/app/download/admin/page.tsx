import Link from "next/link";
import downloads from "../../../content/downloads.json";
import { PageIntro } from "../../components/shell";

export const metadata = { title: "Undugu Admin app", description: "Check the audience, platform and current access status for Undugu Admin.", alternates: { canonical: "/download/admin" } };

export default function AdminDownloadPage() {
  const adminApp = downloads.find((app) => app.id === "admin-app")!;
  return (
    <>
      <PageIntro title="Undugu Admin" description="A separate app experience for authorized administrators serving the Foundation’s two CBOs." />
      <section className="wrap section-wrap">
        <article className="app-detail app-detail--single">
          <span className="app-card__mark" aria-hidden="true">A</span>
          <h2>{adminApp.name}</h2>
          <p><strong>For:</strong> {adminApp.audience}</p>
          <p><strong>Platform:</strong> {adminApp.platform}</p>
          <p>{adminApp.message}</p>
          <span className="availability-line">Not available to download from this site</span>
          <p>Installing an app does not grant administrator authority. Access and permissions are provided separately by the responsible organization.</p>
          <p><Link className="inline-link" href="/contact?topic=administration">Ask about administrator access <span aria-hidden="true">↗</span></Link></p>
          <p><Link className="inline-link" href="/download">View Undugu app information <span aria-hidden="true">↗</span></Link></p>
        </article>
      </section>
    </>
  );
}
