import Link from "next/link";
import { PageIntro, SectionHeading } from "../components/shell";

export const metadata = { title: "How participation works", description: "A clear starting point for asking about participation with Undugu Kawangware or Undugu Imara.", alternates: { canonical: "/how-it-works" } };

const steps = [
  { id: "01", title: "Choose a community, or ask for help", copy: "The initial platform scope concerns Undugu Kawangware and Undugu Imara. If you are unsure which community to contact, choose “I’m not sure” on the enquiry form." },
  { id: "02", title: "Ask the community about its process", copy: "Each community explains its own participation and membership process. This website does not decide eligibility, register members or promise a programme." },
  { id: "03", title: "Follow confirmed next steps", copy: "If the community confirms an appropriate next step, follow its guidance. Access to a digital account or app is separate from making an enquiry." },
  { id: "04", title: "Use the correct app when access is approved", copy: "Member and Admin are separate app experiences. Both download destinations are unavailable from this site until release details and access instructions are approved." },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageIntro title="Start with the community." description="A simple guide to asking about participation and understanding how Undugu Vero fits into community work." />
      <section className="wrap section-wrap">
        <SectionHeading title="A conversation comes before access." description="The website can direct a question. Community membership, programmes and administrator authority remain with the responsible people and organizations." />
        <div className="pillar-list">
          {steps.map((step) => <article className="pillar" key={step.id}><span>{step.id}</span><h3>{step.title}</h3><p>{step.copy}</p></article>)}
        </div>
      </section>
      <section className="wrap closing-wrap"><div className="closing-cta"><div><span className="eyebrow eyebrow--light">Ask a question</span><h2>We’ll help direct you to the right community.</h2><p>Do not include identity documents, account credentials or financial details.</p></div><Link className="text-link" href="/contact">Make an enquiry <span aria-hidden="true">↗</span></Link></div></section>
    </>
  );
}
