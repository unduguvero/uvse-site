import faqs from "../../content/faqs.json";
import { PageIntro } from "../components/shell";

export const metadata = { title: "Frequently asked questions", description: "Questions about Undugu Vero, the two initial communities and app access.", alternates: { canonical: "/faq" } };

export default function FaqPage() {
  return (
    <>
      <PageIntro title="Questions, answered plainly." description="Learn about Undugu Vero’s community purpose, initial scope and current access routes." />
      <section className="wrap section-wrap"><div className="faq-list">{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div></section>
    </>
  );
}
