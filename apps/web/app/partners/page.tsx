import { ContactForm } from "../components/contact-form";
import { PageIntro } from "../components/shell";
import { areLeadFormsEnabled } from "../../lib/publication";

export const metadata = { title: "Partnerships", description: "Enquire about partnership with Undugu Vero and Friends of Bierlmeier Family Foundation.", alternates: { canonical: "/partners" } };

export default function PartnershipsPage() {
  const enabled = areLeadFormsEnabled();
  return (
    <>
      <PageIntro title="Start a partnership conversation." description="Independent organizations can enquire about collaboration. The initial platform scope remains Undugu Kawangware and Undugu Imara." />
      <section className="wrap form-layout">
        <aside className="form-aside"><h2>Partnership enquiry</h2><p>Share your organization and the kind of collaboration you would like to discuss. An enquiry does not create an account or promise independent access to the platform.</p></aside>
        <ContactForm kind="partnership" enabled={enabled} />
      </section>
    </>
  );
}
