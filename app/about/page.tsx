import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/lib/seo";

const pageUrl = absoluteUrl("/about");
const siteUrl = "https://www.trendzmaster.online";

export const metadata: Metadata = {
  title: "About Trendzmaster Online | News & Entertainment",
  description: "Learn about Trendzmaster Online, a digital publication covering current news, trending stories, movies, Pakistani and Indian dramas, and web series.",
  alternates: { canonical: pageUrl },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    title: "About Trendzmaster Online",
    description: "Get to know Trendzmaster, its news coverage and entertainment catalogue.",
    url: pageUrl,
    siteName: "Trendzmaster",
    type: "website",
  },
};

export default function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Trendzmaster Online",
    url: pageUrl,
    isPartOf: { "@id": siteUrl + "/#website" },
    mainEntity: { "@id": siteUrl + "/#organization" },
    description: "Information about Trendzmaster Online, a digital news and entertainment publication.",
  };

  return (
    <main className="tm-about-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <header className="tm-about-header">
        <Link href="/" className="tm-about-brand"><span>t</span> trendzmaster</Link>
        <nav aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/news">News</Link>
        </nav>
      </header>

      <article className="tm-about-content">
        <div className="tm-about-kicker">ABOUT THE PUBLICATION</div>
        <h1>About Trendzmaster Online</h1>
        <p className="tm-about-lead">Trendzmaster is an online news and entertainment publication bringing together current stories, movie information and television discovery in one place.</p>

        <h2>What you can find on Trendzmaster</h2>
        <p><strong>News and trending stories:</strong> The News section covers current affairs, technology, business, entertainment and other developing topics. Articles include publication details and source links so readers can explore the reporting behind important claims.</p>
        <p><strong>Movies and entertainment:</strong> The catalogue helps visitors discover films, Pakistani and Indian dramas, and web series. Individual title pages can include a synopsis, release information, cast and crew details, official trailers, related titles and links to streaming services where available.</p>

        <h2>How our title pages work</h2>
        <p>Trendzmaster brings title information and viewing resources together. A trailer or preview may be embedded when an official source is available. Where a streaming provider is identified, the title page can link readers to that provider. Platform catalogues, languages, subscriptions and playback rights vary by country and can change over time, so visitors should confirm current availability with the service itself.</p>

        <h2>Our approach to information</h2>
        <p>News and entertainment information can change after publication. We aim to make the subject and date of each update clear, distinguish reported facts from background explanation, and link to original announcements or reputable reporting where possible. Readers should use the linked source for the latest official details on fast-changing topics.</p>

        <p>Trendzmaster is a discovery and publishing website. A page about a movie or series should not be interpreted as a claim that Trendzmaster owns or distributes that title. Full-length viewing is available only where a permitted video source or an official streaming provider is offered.</p>

        <h2>Explore Trendzmaster</h2>
        <p>Start with the <Link href="/">Trendzmaster home page</Link> to browse movies and shows, or visit <Link href="/news">News & Stories</Link> for the latest coverage.</p>
        <div className="tm-about-links">
          <Link href="/" className="tm-about-button">Explore Trendzmaster</Link>
          <Link href="/news" className="tm-about-secondary">Read the latest news</Link>
        </div>
      </article>

      <footer className="tm-about-footer">© {new Date().getFullYear()} Trendzmaster Online · www.trendzmaster.online</footer>

      <style>{`
        .tm-about-page{min-height:100vh;background:#fbfaff;color:#241c30;font-family:Arial,sans-serif}
        .tm-about-header{height:68px;padding:0 max(22px,calc((100% - 1120px)/2));display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ebe5f1;background:#fff}
        .tm-about-brand{display:flex;align-items:center;gap:10px;color:#241c30;text-decoration:none;font-size:19px;font-weight:900;letter-spacing:-.5px}
        .tm-about-brand span{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;background:#7449bb;color:#fff}
        .tm-about-header nav{display:flex;gap:24px}.tm-about-header nav a{color:#62566f;text-decoration:none;font-size:12px;font-weight:700}
        .tm-about-content{max-width:820px;margin:0 auto;padding:70px 24px 90px}
        .tm-about-kicker{color:#7c53bd;font-size:11px;font-weight:900;letter-spacing:2px}
        .tm-about-content h1{margin:14px 0 18px;color:#21172c;font-size:clamp(34px,6vw,54px);line-height:1.08;letter-spacing:-2px}
        .tm-about-lead{margin:0 0 35px;color:#655a71;font-size:19px;line-height:1.65}
        .tm-about-content h2{margin:32px 0 10px;color:#2d2139;font-size:22px;letter-spacing:-.5px}
        .tm-about-content p{color:#62596d;font-size:15px;line-height:1.85;margin:0 0 14px}
        .tm-about-content strong{color:#2e223a}
        .tm-about-content a:not(.tm-about-button):not(.tm-about-secondary){color:#7047ad;text-decoration:underline;text-underline-offset:3px}
        .tm-about-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-top:27px}
        .tm-about-button{display:inline-flex;padding:13px 19px;border-radius:9px;background:#7449bb;color:#fff;text-decoration:none;font-size:12px;font-weight:800}
        .tm-about-secondary{color:#7047ad;text-decoration:none;font-size:12px;font-weight:800}
        .tm-about-footer{border-top:1px solid #ebe5f1;background:#fff;padding:24px;text-align:center;color:#958a9f;font-size:10px}
        @media(max-width:620px){.tm-about-header{height:60px;padding:0 16px}.tm-about-brand{font-size:17px}.tm-about-content{padding:48px 19px 65px}.tm-about-lead{font-size:17px}.tm-about-content h2{font-size:20px}.tm-about-content p{font-size:14px}}
      `}</style>
    </main>
  );
}
