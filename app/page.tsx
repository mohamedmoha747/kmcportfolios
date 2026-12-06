import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  {
    number: "01",
    title: "Our Achievements",
    description: "Celebrating the milestones and moments that make us proud.",
    href: "/achievements",
    label: "Explore achievements",
  },
  {
    number: "02",
    title: "Alumni",
    description: "A lifelong connection, shared by generations of KMC alumni.",
    href: "/alumni",
    label: "Discover our alumni",
  },
  {
    number: "03",
    title: "College History",
    description: "Get to know the story and heritage of our college.",
    href: "#history",
    label: "Read our history",
  },
];

function CampusIllustration() {
  return (
    <svg
      className="campus-art"
      viewBox="0 0 760 510"
      role="img"
      aria-label="Illustration of a welcoming college campus"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4e5c7" />
          <stop offset="1" stopColor="#e9c994" />
        </linearGradient>
        <linearGradient id="building" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f9f3e7" />
          <stop offset="1" stopColor="#e9dcc3" />
        </linearGradient>
      </defs>
      <rect width="760" height="510" fill="url(#sky)" />
      <circle cx="615" cy="111" r="52" fill="#d6a957" opacity=".8" />
      <path
        d="M0 338c107-52 184-25 279-45 104-22 187 26 286 3 82-19 139-3 195 19v195H0z"
        fill="#a2a77b"
      />
      <path
        d="M0 385c145-30 255-9 377-22 144-16 258 26 383-3v150H0z"
        fill="#777d59"
      />
      <path d="M135 245h490v166H135z" fill="url(#building)" />
      <path d="M105 245h550l-28-30H133z" fill="#844c37" />
      <path d="M283 188h193v57H283z" fill="#f7eedc" />
      <path d="m260 189 120-72 120 72z" fill="#764532" />
      <path d="M344 137h72v52h-72z" fill="#eadfc9" />
      <path d="M368 153h24v36h-24z" fill="#a5734a" />
      <path d="M156 268h448v8H156z" fill="#d6c6a9" />
      {[170, 228, 286, 344, 402, 460, 518, 576].map((x) => (
        <g key={x}>
          <path d={`M${x} 293h28v48h-28z`} fill="#9d7050" />
          <path d={`M${x + 5} 299h18v34h-18z`} fill="#52645d" />
          <path d={`M${x - 3} 289h34v6h-34z`} fill="#dccbaa" />
          <path d={`M${x} 356h28v48h-28z`} fill="#9d7050" />
          <path d={`M${x + 5} 362h18v34h-18z`} fill="#52645d" />
        </g>
      ))}
      <path d="M352 245h56v166h-56z" fill="#e7dac2" />
      <path d="M370 350h20v61h-20z" fill="#84533b" />
      <path d="M0 411h760v99H0z" fill="#66704e" />
      <path d="M256 510 368 410h24l112 100z" fill="#c6b28d" />
      <path d="M380 510V420" stroke="#eee2c9" strokeWidth="3" strokeDasharray="12 12" />
      <g fill="#566148">
        <path d="M76 382c0-43 20-67 42-67s42 24 42 67z" />
        <path d="M598 384c0-45 21-70 44-70s44 25 44 70z" />
        <path d="M92 382h9v39h-9zm41 0h9v39h-9zm481 2h9v37h-9zm42 0h9v37h-9z" />
      </g>
      <g fill="#f4e5c7">
        <circle cx="95" cy="291" r="3" />
        <circle cx="641" cy="288" r="3" />
        <circle cx="689" cy="305" r="2" />
      </g>
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <div className="topline">
        <div className="shell topline-inner">
          <span>Knowledge · Character · Community</span>
          <span>Adirampattinam, Tamil Nadu</span>
        </div>
      </div>

      <header className="site-header shell">
        <a className="brand" href="#" aria-label="Khadir Mohideen College home">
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
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#welcome">Home</a>
          <Link href="/achievements">Achievements</Link>
          <Link href="/alumni">Alumni</Link>
          <a href="#history">Our History</a>
        </nav>
        <a className="header-link" href="#welcome">
          Adirampattinam <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero shell" id="welcome">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Welcome to our college</p>
          <h1>
            A place to learn.
            <br />
            A future to <em>shape.</em>
          </h1>
          <p className="hero-description">
            Discover the people, stories and spirit of Khadir Mohideen College,
            Adirampattinam.
          </p>
          <a className="primary-link" href="#discover">
            Discover our college <span aria-hidden="true">↓</span>
          </a>
          <div className="hero-address">
            <span className="address-dot" />
            <span>
              <strong>Adirampattinam</strong>
              <small>Tamil Nadu · 614701</small>
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-frame">
            <CampusIllustration />
            <div className="visual-caption">
              <span className="caption-mark">K</span>
              <span>
                <strong>Khadir Mohideen College</strong>
                <small>Adirampattinam · Tamil Nadu</small>
              </span>
            </div>
          </div>
          <div className="visual-note">
            <span className="note-line" />
            <span>Rooted in heritage, looking ahead</span>
          </div>
          <span className="visual-index" aria-hidden="true">01 / 03</span>
        </div>
      </section>

      <section className="discover-section" id="discover">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> Explore KMC</p>
              <h2>Our story, <em>together.</em></h2>
            </div>
            <p className="section-intro">
              From the memories we share to the milestones we celebrate,
              there&apos;s more to discover at Khadir Mohideen College.
            </p>
          </div>
          <div className="link-grid">
            {quickLinks.map((item) => (
              <Link className="link-card" href={item.href} key={item.number} aria-label={item.label}>
                <span className="card-number">{item.number}</span>
                <span className="card-arrow" aria-hidden="true">↗</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="card-cta">Explore <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="story-strip">
        <div className="shell story-inner">
          <span className="story-label">A shared legacy</span>
          <p>Every achievement begins with a community that believes.</p>
          <Link href="/alumni">Meet our community <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="details shell" aria-label="College information">
        <article className="detail-block">
          <span className="detail-index">02 — CONNECTION</span>
          <h2>Once KMC,<br /><em>always KMC.</em></h2>
          <p>
            The college community reaches far beyond campus. This is a place
            for alumni to reconnect, share memories and stay part of the story.
          </p>
          <span className="detail-note">Alumni information can be added here.</span>
        </article>
        <article className="detail-block" id="history">
          <span className="detail-index">03 — OUR ROOTS</span>
          <h2>Built on a<br /><em>lasting vision.</em></h2>
          <p>
            Khadir Mohideen College is part of Adirampattinam&apos;s story.
            We look forward to sharing more of the college&apos;s history here.
          </p>
          <a href="#welcome">Back to the beginning <span aria-hidden="true">↑</span></a>
        </article>
      </section>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="footer-brand" href="#welcome">Khadir Mohideen College</a>
          <span>Adirampattinam — 614701, Tamil Nadu</span>
          <span>Knowledge · Character · Community</span>
        </div>
      </footer>
    </main>
  );
}
