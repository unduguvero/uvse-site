import capabilities from "../../content/capabilities.json";
import { PageIntro, SectionHeading } from "../components/shell";
import { CapabilityBrowser } from "../components/capability-browser";

export const metadata = { title: "Platform capabilities", description: "Explore the full capability families in the Undugu Vero platform scope.", alternates: { canonical: "/capabilities" } };

export default function CapabilitiesPage() {
  const publicItems = capabilities.map(({ id, slug, family, summary, scope }) => ({ id, slug, family, summary, scope: scope.map(({ id: itemId, label }) => ({ id: itemId, label })) }));
  return (
    <>
      <PageIntro title="A platform for community participation." description="Explore the full platform capability catalogue, from membership and shared goals to administration, savings and financial records." />
      <section className="wrap section-wrap">
        <SectionHeading title="Platform capabilities and community programmes are different." description="A capability describes software scope. It does not confirm that a CBO runs a related programme or offers a service to every member." />
        <p className="availability-notice"><strong>Availability guide:</strong> Available means included in the current release; Limited/pilot means access is restricted to a defined group or trial; Planned means not currently available. Product-owner approval of current release statuses remains pending. Loans, guarantees and related credit products are planned scope; this site does not offer credit.</p>
      </section>
      <section className="wrap catalog-section"><CapabilityBrowser items={publicItems} /></section>
    </>
  );
}
