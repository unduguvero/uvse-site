import Link from "next/link";
import { notFound } from "next/navigation";
import capabilities from "../../../content/capabilities.json";
import { PageIntro } from "../../components/shell";
import { ActionLink } from "../../components/action-link";

export function generateStaticParams() { return capabilities.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const capability = capabilities.find((entry) => entry.slug === slug);
  return capability ? { title: capability.family, description: capability.summary, alternates: { canonical: `/capabilities/${slug}` } } : {};
}

export default async function CapabilityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const capability = capabilities.find((entry) => entry.slug === slug);
  if (!capability) notFound();
  const isPlanned = capability.availability === "planned";
  return (
    <>
      <PageIntro title={capability.family} description={capability.summary} />
      <section className="wrap capability-detail">
        <p className="breadcrumbs"><Link href="/capabilities">All capability families</Link> <span aria-hidden="true">/</span> {capability.family}</p>
        <p className="availability-notice"><strong>Release availability:</strong> {isPlanned ? capability.availabilityNote : "Confirm the current release, applicable role and community policy with the team."}</p>
        <div className="detail-layout">
          <div className="detail-main">
            <h2>What this family covers</h2>
            <p>{capability.summary} The detail below describes platform scope; it is not a statement that a specific community programme is operating.</p>
            <p>{capability.benefit}</p>
            <ul>{capability.scope.map((item) => <li id={item.id} key={item.id}>{item.label}</li>)}</ul>
          </div>
          <aside className="detail-aside">
            <h2>Who and where</h2>
            <p><strong>Audience</strong><br />{capability.audience}</p>
            <p><strong>Roles</strong><br />{capability.roles.join(", ")}</p>
            <p><strong>App or platform</strong><br />{capability.platform}</p>
            <ActionLink href={capability.cta} label={isPlanned ? "Ask about the roadmap" : capability.cta === "/demo" ? "Request a demo" : "Make an enquiry"} variant="primary" size="lg" />
          </aside>
        </div>
      </section>
      <section className="wrap section-wrap"><h2>Related capability families</h2><div className="capability-related">{capability.related.map((relatedId) => capabilities.find((entry) => entry.id === relatedId)).filter((entry) => entry !== undefined).map((entry) => <Link href={entry.detailPage} key={entry.id}><span>{entry.family}</span><span aria-hidden="true">↗</span></Link>)}</div></section>
    </>
  );
}
