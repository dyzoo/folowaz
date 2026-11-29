import Link from "next/link";
import { ArrowRight, Check, Clock3, Mail, ShieldCheck } from "lucide-react";
import {
  FacebookIcon, InstagramIcon, TikTokIcon, YouTubeIcon,
} from "@/components/BrandIcons";
import "./ads.css";

export const metadata = {
  title: "Folowaz | Social media growth packages",
  description:
    "Build your online presence with Folowaz. Growth packages for Facebook, Instagram, TikTok and YouTube. 5K from Tzs 5,000.",
  alternates: { canonical: "/ads" },
  openGraph: {
    type: "website",
    url: "/ads",
    siteName: "Folowaz",
    title: "Build your online presence with Folowaz!",
    description:
      "Social media growth packages for Facebook, Instagram, TikTok and YouTube. See the exact prices before you order.",
  },
  twitter: {
    card: "summary",
    title: "Build your online presence with Folowaz!",
    description:
      "Growth packages for Facebook, Instagram, TikTok and YouTube. 5K for Tzs 5,000, 10K for Tzs 15,000, 20K for Tzs 25,000.",
  },
};

const platforms = [
  { name: "Facebook", icon: FacebookIcon },
  { name: "Instagram", icon: InstagramIcon },
  { name: "TikTok", icon: TikTokIcon },
  { name: "YouTube", icon: YouTubeIcon },
];

const packages = [
  { label: "5K Followers", price: "Tzs 5,000", detail: "A starter package for a first order." },
  { label: "10K Followers", price: "Tzs 15,000", detail: "A mid-size package for growing profiles.", featured: true },
  { label: "20K Followers", price: "Tzs 25,000", detail: "A larger package for active accounts." },
];

const steps = [
  { title: "Choose a platform", text: "Pick Facebook, Instagram, TikTok or YouTube." },
  { title: "Enter your username", text: "Share the public profile you want us to work on. No password needed." },
  { title: "Select a package", text: "See the exact price before you pay. YouTube views and subscribers are available too." },
  { title: "Pay with mobile money", text: "Confirm the prompt on your phone and keep your payment reference." },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Folowaz social media growth packages",
  url: "https://folowaz.live/ads",
  description:
    "Paid social media growth packages for Facebook, Instagram, TikTok and YouTube, with YouTube views and subscriber options.",
  provider: {
    "@type": "Organization",
    name: "Folowaz",
    url: "https://folowaz.live",
    email: "info@folowaz.live",
  },
  offers: packages.map((item) => ({
    "@type": "Offer",
    name: item.label,
    price: item.price.replace(/[^0-9]/g, ""),
    priceCurrency: "TZS",
    availability: "https://schema.org/InStock",
    url: "https://folowaz.live/",
  })),
};

export default function AdsLandingPage() {
  return (
    <main className="ads-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <header className="ads-header">
        <div className="container ads-header-inner">
          <Link href="/" className="ads-brand" aria-label="Folowaz home">
            <span className="ads-brand-mark">f</span>
            <span>Folowaz</span>
          </Link>
          <nav className="ads-nav" aria-label="Page sections">
            <a href="#packages">Packages</a>
            <a href="#how-it-works">How it works</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>
          <Link href="/" className="ads-header-cta">
            Start an order <ArrowRight size={15} />
          </Link>
        </div>
      </header>

      <section className="ads-hero">
        <div className="container ads-hero-grid">
          <div>
            <span className="ads-badge">Official Folowaz page · folowaz.live/ads</span>
            <h1>Build your online presence with <span className="gradient-text">Folowaz!</span></h1>
            <p className="ads-lead">
              We offer social media growth packages for Facebook, Instagram, TikTok and YouTube.
              Choose a package, pay with mobile money, and share the public username you want us to work on.
            </p>
            <div className="ads-hero-actions">
              <a href="#packages" className="btn btn-primary btn-lg">
                See packages <ArrowRight size={17} />
              </a>
              <Link href="/" className="btn btn-outline btn-lg">Start an order</Link>
            </div>
            <div className="ads-trust">
              <span><ShieldCheck size={16} /> No password required</span>
              <span><Clock3 size={16} /> Results usually within 24 hrs</span>
            </div>
          </div>

          <aside className="ads-summary" aria-label="Prices from the ad">
            <h2>Packages in this ad</h2>
            <ul>
              {packages.map((item) => (
                <li key={item.label}><span>{item.label}</span><strong>{item.price}</strong></li>
              ))}
            </ul>
            <p>YouTube views and subscriber options are also available in the order form.</p>
          </aside>
        </div>
      </section>

      <section className="ads-section">
        <div className="container">
          <div className="ads-section-head">
            <span className="ads-kicker">Supported networks</span>
            <h2>One page for the platforms in the ad</h2>
            <p>These are the networks currently available in the Folowaz order flow.</p>
          </div>
          <div className="ads-platform-grid">
            {platforms.map(({ name, icon: Icon }) => (
              <div className="ads-platform" key={name}>
                <Icon size={28} />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ads-section ads-section-tint" id="packages">
        <div className="container">
          <div className="ads-section-head">
            <span className="ads-kicker">Packages</span>
            <h2>Exact prices, shown before you pay</h2>
            <p>The same packages and prices featured in the ad. Payment is by mobile money only.</p>
          </div>
          <div className="ads-package-grid">
            {packages.map((item) => (
              <article className={`ads-package ${item.featured ? "featured" : ""}`} key={item.label}>
                <span className="ads-package-label">{item.label}</span>
                <strong className="ads-price">{item.price}</strong>
                <p>{item.detail}</p>
                <ul>
                  <li><Check size={15} /> Public username required</li>
                  <li><Check size={15} /> Mobile money checkout</li>
                  <li><Check size={15} /> Payment reference provided</li>
                </ul>
                <Link href="/" className="btn btn-primary">Choose this package <ArrowRight size={16} /></Link>
              </article>
            ))}
          </div>
          <p className="ads-fineprint">For YouTube, choose views or subscribers in the order form. Prices above apply to follower packages.</p>
        </div>
      </section>

      <section className="ads-section" id="how-it-works">
        <div className="container">
          <div className="ads-section-head">
            <span className="ads-kicker">How it works</span>
            <h2>What happens after you click start</h2>
            <p>This page shows the full offer before you enter the order form.</p>
          </div>
          <div className="ads-steps">
            {steps.map((step, index) => (
              <article className="ads-step" key={step.title}>
                <span className="ads-step-num">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <div className="ads-timeline">
            <Clock3 size={22} />
            <div>
              <strong>Set your expectations</strong>
              <p>Results are not instant. You will start seeing the results within 24 hrs. Refresh your requested account at least after 10 hrs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ads-section ads-section-tint">
        <div className="container ads-expectations">
          <article className="ads-note-card">
            <span className="ads-kicker">Good to know</span>
            <h2>What we need from you</h2>
            <ul>
              <li><Check size={16} /> The public username of the account</li>
              <li><Check size={16} /> The network and delivery type</li>
              <li><Check size={16} /> A phone number for mobile money payment</li>
            </ul>
          </article>
          <article className="ads-note-card muted">
            <span className="ads-kicker">Please note</span>
            <h2>What this is not</h2>
            <ul>
              <li><Check size={16} /> We do not ask for your password</li>
              <li><Check size={16} /> Delivery times are estimates, not guarantees</li>
              <li><Check size={16} /> Private accounts cannot be used</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="ads-section" id="faq">
        <div className="container">
          <div className="ads-section-head">
            <span className="ads-kicker">FAQ</span>
            <h2>Questions before you order</h2>
          </div>
          <div className="ads-faq">
            <details>
              <summary>Do I need an account to order?</summary>
              <p>No. You can choose a network, enter your username, select a package and pay without signing in.</p>
            </details>
            <details>
              <summary>Do you need my password?</summary>
              <p>No. We only need the public username for the account you want us to work on, plus a phone number for the mobile money prompt.</p>
            </details>
            <details>
              <summary>When will results appear?</summary>
              <p>Results are not instant. You will start seeing the results within 24 hrs, and you should refresh your requested account at least after 10 hrs.</p>
            </details>
            <details>
              <summary>Which payment methods are supported?</summary>
              <p>Mobile money only: M-Pesa, Mixx by Yas, Airtel Money and Halopesa.</p>
            </details>
            <details>
              <summary>What if I need help with an order?</summary>
              <p>Email <a href="mailto:info@folowaz.live">info@folowaz.live</a> with your payment reference and your order details.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="ads-section" id="contact">
        <div className="container">
          <div className="ads-contact">
            <div>
              <span className="ads-kicker light">Contact</span>
              <h2>Questions? Ask before you pay.</h2>
              <p>We would rather answer your question first than have you guess what this service does.</p>
            </div>
            <a href="mailto:info@folowaz.live" className="btn btn-primary btn-lg">
              <Mail size={17} /> info@folowaz.live
            </a>
          </div>
        </div>
      </section>

      <footer className="ads-footer">
        <div className="container">
          <p>© 2026 Folowaz. All rights reserved.</p>
          <p>Pricing and delivery expectations are shown on this page before the order form.</p>
          <Link href="/">Back to the order form</Link>
        </div>
      </footer>
    </main>
  );
}
