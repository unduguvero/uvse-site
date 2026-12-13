import Image from "next/image";
import Link from "next/link";
import communities from "../../content/communities.json";
import { PageIntro } from "../components/shell";

export const metadata = { title: "Communities", description: "The two communities in the initial Undugu Vero platform scope.", alternates: { canonical: "/communities" } };

export default function CommunitiesPage() {
  return (
    <>
      <PageIntro title="Two communities. One shared purpose." description="Undugu Vero initially supports work with Undugu Kawangware and Undugu Imara in the context of Friends of Bierlmeier Family Foundation." />
      <section className="wrap section-wrap">
        <div className="app-grid">
          {communities.map((community) => (
            <article className="app-detail" key={community.slug}>
              <Image src={community.image} alt={community.imageAlt} width={760} height={520} sizes="(max-width: 540px) 100vw, 48vw" />
              <h2>{community.name}</h2>
              <p>{community.relationship}</p>
              <Link className="inline-link" href={`/communities/${community.slug}`}>Learn about this community <span aria-hidden="true">↗</span></Link>
              <p className="image-disclaimer">Illustrative photography. This image does not identify community members or programme participants.</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
