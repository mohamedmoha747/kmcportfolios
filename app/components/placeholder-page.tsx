import Image from "next/image";
import Link from "next/link";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  message: string;
};

export default function PlaceholderPage({
  eyebrow,
  title,
  message,
}: PlaceholderPageProps) {
  return (
    <main>
      <div className="topline">
        <div className="shell topline-inner">
          <span>Khadir Mohideen College</span>
          <span>Adirampattinam · 614701</span>
        </div>
      </div>

      <header className="site-header shell">
        <Link className="brand" href="/" aria-label="Khadir Mohideen College home">
          <Image
            className="brand-logo"
            src="/college-logo.png"
            alt=""
            width={768}
            height={960}
            priority
          />
          <span className="brand-copy">
            <strong>Khadir Mohideen</strong>
            <span>College</span>
          </span>
        </Link>
        <Link className="header-link" href="/">
          <span aria-hidden="true">←</span> Back to home
        </Link>
      </header>

      <section className="placeholder-page shell">
        <p className="eyebrow"><span /> {eyebrow}</p>
        <h1>{title}</h1>
        <div className="placeholder-card">
          <span className="placeholder-mark" aria-hidden="true">KMC</span>
          <h2>Details coming soon</h2>
          <p>{message}</p>
          <Link className="primary-link" href="/">
            Return to home <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <Link className="footer-brand" href="/">Khadir Mohideen College</Link>
          <span>Adirampattinam — 614701, Tamil Nadu</span>
          <span>Knowledge · Character · Community</span>
        </div>
      </footer>
    </main>
  );
}
