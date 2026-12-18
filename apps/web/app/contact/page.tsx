import { ContactForm } from "../components/contact-form";
import { PageIntro } from "../components/shell";
import { areLeadFormsEnabled } from "../../lib/publication";

export const metadata = { title: "Make an enquiry", description: "Contact Undugu Vero about community participation, administration or partnership.", alternates: { canonical: "/contact" } };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ community?: string }> }) {
  const { community } = await searchParams;
  const initialCommunity = ["undugu-kawangware", "undugu-imara"].includes(community ?? "") ? community : "not-sure";
  const enabled = areLeadFormsEnabled();
  return (
    <>
      <PageIntro title="How can we direct your question?" description="Use this route for community participation, existing-member help, CBO administration or a general question." />
      <section className="wrap form-layout">
        <aside className="form-aside">
          <h2>We’ll help you find the right route.</h2>
          <p>This form does not make membership decisions or handle account access, identity documents or financial activity.</p>
          <p>For general service support, email <a href="mailto:unduguvero@gmail.com">unduguvero@gmail.com</a>.</p>
        </aside>
        <ContactForm kind="participation" enabled={enabled} initialCommunity={initialCommunity} />
      </section>
    </>
  );
}
