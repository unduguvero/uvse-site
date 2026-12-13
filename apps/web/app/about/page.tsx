import Image from "next/image";
import Link from "next/link";
import { PageIntro, SectionHeading } from "../components/shell";
import { ActionLink } from "../components/action-link";
import site from "../../content/site.json";

export const metadata = { title: "Our purpose", description: "The community purpose and organizational context of Undugu Vero.", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return (
    <>
      <PageIntro title="Brotherhood, with room to grow." description="Undugu means brotherhood in Swahili. Undugu Vero supports community growth, financial inclusion, empowerment, self-reliance and education." />
      <section className="wrap section-wrap">
        <div className="narrative-grid">
          <h2>Community purpose comes before platform features.</h2>
          <p>Undugu Vero is a digital platform in the community work of {site.parentOrganization}. Its initial community scope is Undugu Kawangware and Undugu Imara. The platform supports that work; it is not the Foundation, a CBO, or a programme in its own right.</p>
        </div>
      </section>
      <section className="wrap section-wrap">
        <div className="image-story">
          <Image src="/images/people-working3.webp" alt="People gathered outdoors at a community market." width={900} height={1000} sizes="(max-width: 800px) 100vw, 50vw" />
          <div><h2>Growing together takes many forms.</h2><p>Our mission has five connected aims: community growth, financial inclusion, empowerment, self-reliance and education. Specific programmes and participation details belong to the communities and should be confirmed with them.</p><p className="image-disclaimer">Illustrative photography; the people shown are not identified as Foundation or CBO participants.</p></div>
        </div>
      </section>
      <section className="wrap section-wrap">
        <SectionHeading title="The communities at the heart of the initial scope." description="Undugu Kawangware and Undugu Imara are the two CBOs initially served in the Foundation context." />
        <div className="link-list"><Link href="/communities/undugu-kawangware"><span>Undugu Kawangware</span><span aria-hidden="true">↗</span></Link><Link href="/communities/undugu-imara"><span>Undugu Imara</span><span aria-hidden="true">↗</span></Link></div>
      </section>
      <section className="wrap closing-wrap"><div className="closing-cta"><div className="closing-cta__inner"><div><h2>Want to understand the platform?</h2><p>Request a conversation about the initial two-CBO context.</p></div><ActionLink href="/demo" label="Request a demo" variant="primary" size="lg" /></div></div></section>
    </>
  );
}
