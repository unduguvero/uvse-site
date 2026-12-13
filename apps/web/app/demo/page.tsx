import { ContactForm } from "../components/contact-form";
import { PageIntro } from "../components/shell";
import { areLeadFormsEnabled } from "../../lib/publication";

export const metadata = { title: "Request a demo", description: "Ask for a demonstration of the Undugu Vero community platform.", alternates: { canonical: "/demo" } };

export default function DemoPage() {
  const enabled = areLeadFormsEnabled();
  return (
    <>
      <PageIntro title="See the platform in context." description="Request a conversation about community participation, member tools or authorized administration within the initial two-CBO scope." />
      <section className="wrap form-layout">
        <aside className="form-aside"><h2>A demonstration starts with your question.</h2><p>Tell us what you want to understand. A demonstration does not imply that every capability is available or that a programme is active in a community.</p></aside>
        <ContactForm kind="demo" enabled={enabled} />
      </section>
    </>
  );
}
