import Image from "next/image";
import Link from "next/link";
import site from "../content/site.json";
import communities from "../content/communities.json";
import capabilities from "../content/capabilities.json";
import downloads from "../content/downloads.json";
import { SectionHeading } from "./components/shell";
import { ActionLink } from "./components/action-link";

export const metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const featuredCapabilities = capabilities.slice(0, 6);
  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <h1>Growing stronger, <span>together.</span></h1>
            <p>Undugu Vero is a community platform supporting the work of Friends of Bierlmeier Family Foundation and the communities of Undugu Kawangware and Undugu Imara.</p>
            <div className="hero__actions">
              <ActionLink href="/contact?community=not-sure" label="Enquire about joining" variant="primary" size="lg" />
              <Link className="hero__text-link" href="/communities">Meet our communities <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero-photo">
              <Image src="/images/children-1.webp" alt="Children sitting together outdoors." fill priority sizes="(max-width: 800px) 100vw, 54vw" />
            </div>
            <div className="hero-annotation"><strong>Community comes first.</strong><span>People, purpose and possibility—supported with care.</span></div>
            <p className="image-disclaimer">Illustrative community photography. The people shown are not identified as members or participants in a specific programme.</p>
          </div>
        </div>
      </section>

      <section className="intro-band">
        <div className="wrap intro-band__inner">
          <strong>Undugu means brotherhood.</strong>
          <p>Our initial platform scope serves two CBOs in the wider community work of Friends of Bierlmeier Family Foundation.</p>
        </div>
      </section>

      <section className="pillar-section wrap">
        <SectionHeading title="A community grows in many ways." description="Undugu Vero brings a shared digital platform into a broader story of inclusion, agency and learning." />
        <div className="pillar-list">
          {site.mission.map((pillar, index) => (
            <article className="pillar" key={pillar.id}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="community-section">
        <div className="wrap community-layout">
          <div className="community-copy">
            <h2>Rooted in the communities we serve.</h2>
            <p>Undugu Vero initially supports work with Undugu Kawangware and Undugu Imara, within the context of Friends of Bierlmeier Family Foundation.</p>
            <Link className="inline-link" href="/communities">Meet the communities <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="community-rows">
            {communities.map((community) => (
              <Link className="community-row" href={`/communities/${community.slug}`} key={community.slug}>
                <Image src={community.image} alt={community.imageAlt} width={500} height={360} sizes="(max-width: 540px) 86px, 152px" />
                <span><strong>{community.name}</strong><span>{community.relationship}</span></span>
                <span className="community-row__arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
            <p className="image-disclaimer">Images are illustrative and do not identify members, beneficiaries or programme participants.</p>
          </div>
        </div>
      </section>

      <section className="platform-section">
        <div className="wrap platform-layout">
          <div className="platform-photo">
            <Image src="/images/mother+child-2.webp" alt="A woman holding a young child." fill sizes="(max-width: 800px) 100vw, 50vw" />
          </div>
          <div className="platform-copy">
            <h2>Technology in service of community work.</h2>
            <p>The platform brings together member participation and community administration. Its financial tools sit within that wider purpose; they do not replace the policies, programmes or decisions of each community.</p>
            <ul className="plain-list">
              <li>Support clearer participation and shared records.</li>
              <li>Give authorized leaders tools for review and administration.</li>
              <li>Keep the role of each CBO and the Foundation distinct.</li>
            </ul>
            <p><Link className="inline-link" href="/capabilities">Explore platform capabilities <span aria-hidden="true">↗</span></Link></p>
            <p className="image-disclaimer">Illustrative photography; no programme or participant identity is implied.</p>
          </div>
        </div>
      </section>

      <section className="capability-preview">
        <div className="wrap">
          <SectionHeading title="A broad platform, shaped around community." description="Explore the full capability catalogue. Capabilities are not promises that a particular CBO runs a programme or offers a service to every member." />
          <div className="preview-list">
            {featuredCapabilities.map((capability) => <Link key={capability.id} href={`/capabilities/${capability.slug}`}><span>{capability.family}</span><span aria-hidden="true">↗</span></Link>)}
          </div>
          <p className="catalog-more"><Link href="/capabilities">See all capability families <span aria-hidden="true">↗</span></Link></p>
          <p className="image-disclaimer">Availability, role and applicable community policy should be confirmed for each capability. Credit products are planned scope.</p>
        </div>
      </section>

      <section className="apps-section">
        <div className="wrap">
          <SectionHeading title="Two app experiences. Two distinct roles." description="The member and administrator apps serve different audiences. App installation does not create membership or administrator authority." />
          <div className="app-cards">
            {downloads.map((app) => (
              <article className="app-card" key={app.id}>
                <div className="app-card__top"><h3>{app.name}</h3><span className="app-card__mark" aria-hidden="true">{app.id === "member-app" ? "M" : "A"}</span></div>
                <p>{app.audience}. {app.message}</p>
                <span className="availability-line">Unavailable for download · destination pending approval</span>
                <Link className="inline-link" href={app.id === "member-app" ? "/download" : "/download/admin"}>View {app.id === "member-app" ? "Member" : "Admin"} app status <span aria-hidden="true">↗</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="partner-section">
        <div className="wrap partner-layout">
          <div>
            <h2>Interested in working together?</h2>
            <p>Organizations outside the initial two-CBO scope can enquire about partnership. The site does not offer independent registration or promise access to the platform.</p>
          </div>
          <ActionLink href="/partners" label="Discuss a partnership" variant="primary" size="lg" />
        </div>
      </section>

      <section className="wrap closing-wrap">
        <div className="closing-cta">
          <div className="closing-cta__inner">
            <div><h2>Let’s start with a conversation.</h2><p>Ask about community participation, administration or a platform demonstration.</p></div>
            <ActionLink href="/contact?community=not-sure" label="Enquire about joining" variant="primary" size="lg" />
          </div>
        </div>
      </section>
    </>
  );
}
