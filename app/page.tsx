const featured = [
  { title: "The Last Horizon", type: "FEATURED MOVIE", year: "2026", image: "https://images.unsplash.com/photo-1489599849927-2ee91a8a8c9d?auto=format&fit=crop&w=1600&q=85", description: "A cinematic journey into the stories everyone will be talking about." },
];
const picks = [
  ["Midnight Signal", "Movie", "2026", "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=80"],
  ["The Hidden Chapter", "Drama", "2026", "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80"],
  ["Beyond The City", "Web Series", "2025", "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=80"],
  ["Echoes Of Tomorrow", "Movie", "2025", "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=700&q=80"],
  ["The Blue Room", "Drama", "2025", "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=700&q=80"],
];
const news = [
  ["What's trending this week", "Entertainment", "The latest stories, announcements and moments making headlines."],
  ["New releases to keep on your watchlist", "Movies & Series", "A quick look at upcoming entertainment worth following."],
  ["Behind the scenes", "Spotlight", "People and creative stories shaping the entertainment world."],
];
function Header() { return <header className="header"><a className="brand" href="#"><span className="brand-mark">T</span>TRENDZ<span>MASTER</span></a><nav><a href="#movies">Movies</a><a href="#dramas">Dramas</a><a href="#series">Web Series</a><a href="#news">News</a></nav><a className="admin-link" href="/admin">Admin <span>↗</span></a></header>; }
export default function Home() {
  return <main><Header />
    <section className="hero" style={{ backgroundImage: `linear-gradient(90deg,#090910 4%,rgba(9,9,16,.88) 38%,rgba(9,9,16,.2) 100%),url(${featured[0].image})` }}>
      <div className="hero-copy"><div className="eyebrow"><i /> {featured[0].type} <b>•</b> {featured[0].year}</div><h1>Stories worth<br/><em>staying up for.</em></h1><p>{featured[0].description}</p><a className="primary-btn" href="#movies">Explore collection <span>→</span></a></div>
      <div className="hero-bottom"><span>01 / 01</span><span className="hero-line" /><span>THE ENTERTAINMENT DESTINATION</span></div>
    </section>
    <section className="section" id="movies"><div className="section-head"><div><div className="eyebrow">CURATED FOR YOU</div><h2>Popular right now</h2></div><a href="#series" className="view-all">Explore all <span>↗</span></a></div>
      <div className="poster-grid">{picks.map((p,i)=><article className="poster" key={p[0]}><div className="poster-image"><img src={p[3]} alt="" /><span className="poster-number">0{i+1}</span><span className="poster-play">↗</span></div><div className="poster-meta"><span>{p[1]}</span><span>{p[2]}</span></div><h3>{p[0]}</h3></article>)}</div>
    </section>
    <section className="category-strip" id="dramas"><div><span className="eyebrow">YOUR NEXT OBSESSION</span><h2>One place. Every kind<br/>of <em>story.</em></h2></div><div className="category-links"><a href="#movies"><span>01</span> Movies <b>↗</b></a><a href="#dramas"><span>02</span> Dramas <b>↗</b></a><a href="#series"><span>03</span> Web Series <b>↗</b></a></div></section>
    <section className="section news-section" id="news"><div className="section-head"><div><div className="eyebrow">THE LATEST</div><h2>From the world of entertainment</h2></div><span className="news-note">FRESH PERSPECTIVES, DAILY</span></div><div className="news-grid">{news.map((n,i)=><article className="news-card" key={n[0]}><span className="news-index">0{i+1} / {n[1]}</span><h3>{n[0]}</h3><p>{n[2]}</p><a href="#news">Read story ↗</a></article>)}</div></section>
    <footer><a className="brand" href="#"><span className="brand-mark">T</span>TRENDZ<span>MASTER</span></a><span>© 2026 TrendzMaster. All rights reserved.</span><a href="/admin">Owner dashboard ↗</a></footer>
  </main>;
}
