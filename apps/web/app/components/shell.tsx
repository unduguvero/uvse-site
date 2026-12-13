import Image from "next/image";
import Link from "next/link";
import site from "../../content/site.json";
import { ActionLink } from "./action-link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner wrap">
        <Link className="brand-lockup" href="/" aria-label="Undugu Vero home">
          <Image src="/brand/undugu-vero-mark.svg" width={42} height={42} alt="" priority />
          <span>Undugu <strong>Vero</strong></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {site.navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          <Link href="/download">Apps</Link>
        </nav>
        <div className="header-action">
          <ActionLink href="/demo" label="Request a demo" variant="primary" size="md" />
        </div>
        <details className="mobile-nav">
          <summary aria-label="Open site navigation"><span>Menu</span><i aria-hidden="true" /></summary>
          <nav aria-label="Mobile navigation">
            {site.navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            <Link href="/demo">Request a demo</Link>
            <Link href="/download">Member and Admin apps</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__main">
        <div className="footer-brand">
          <Link className="brand-lockup" href="/" aria-label="Undugu Vero home">
            <Image src="/brand/undugu-vero-mark.svg" width={38} height={38} alt="" />
            <span>Undugu <strong>Vero</strong></span>
          </Link>
          <p>Community, capability and shared possibility.</p>
        </div>
        <div className="footer-links">
          <div><span>Explore</span><Link href="/about">Our purpose</Link><Link href="/communities">Communities</Link><Link href="/capabilities">Capabilities</Link></div>
          <div><span>Connect</span><Link href="/demo">Request a demo</Link><Link href="/contact">Make an enquiry</Link><Link href="/partners">Partnerships</Link></div>
          <div><span>Access</span><Link href="/download">Member and Admin apps</Link><Link href="/faq">Frequently asked questions</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
        </div>
      </div>
      <div className="wrap site-footer__bottom">
        <span>© {new Date().getFullYear()} Undugu Vero</span>
        <span>In the community work of Friends of Bierlmeier Family Foundation.</span>
      </div>
    </footer>
  );
}

export function PageIntro({ title, description, dark = false }: { title: string; description: string; dark?: boolean }) {
  return (
    <section className={`page-intro${dark ? " page-intro--dark" : ""}`}>
      <div className="wrap page-intro__inner">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

export function SectionHeading({ title, description, align = "left" }: { title: string; description?: string; align?: "left" | "center" }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
