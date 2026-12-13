import Link from "next/link";

export default function NotFound() {
  return <section className="wrap not-found"><h1>We couldn’t find that page.</h1><p>Try the capability catalogue or return to the homepage.</p><Link className="inline-link" href="/">Go to Undugu Vero home</Link></section>;
}
