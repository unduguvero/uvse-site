import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import communities from "../../../content/communities.json";
import { PageIntro } from "../../components/shell";
import { ActionLink } from "../../components/action-link";

export function generateStaticParams() { return communities.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const community = communities.find((entry) => entry.slug === slug);
  return community ? { title: community.name, description: community.relationship, alternates: { canonical: `/communities/${slug}` } } : {};
}

export default async function CommunityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const community = communities.find((entry) => entry.slug === slug);
  if (!community) notFound();
  return (
    <>
      <PageIntro title={community.name} description={community.relationship} />
      <section className="wrap section-wrap">
        <div className="image-story">
          <Image src={community.image} alt={community.imageAlt} width={900} height={720} sizes="(max-width: 800px) 100vw, 50vw" />
          <div><h2>Ask about participation.</h2><p>{community.participation}</p><p className="image-disclaimer">Illustrative photography; this image does not identify members, beneficiaries or programme participants.</p><ActionLink href={`/contact?community=${community.slug}`} label={`Enquire about ${community.name}`} variant="primary" size="lg" /></div>
        </div>
      </section>
      <section className="wrap section-wrap"><p className="availability-notice">Specific community activities, eligibility, operating details and public contact routes have not been approved for this page yet. The site does not make membership decisions.</p><Link className="inline-link" href="/communities">Back to both communities</Link></section>
    </>
  );
}
