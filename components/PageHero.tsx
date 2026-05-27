interface PageHeroProps {
  label: string;
  title: string;
  sub?: string;
  bgImage: string;
}

export default function PageHero({ label, title, sub, bgImage }: PageHeroProps) {
  return (
    <section className="page-hero" id="hero">
      <div className="page-hero-bg" style={{ backgroundImage: `url('${bgImage}')` }} />
      <div className="page-hero-content">
        <div className="page-hero-label">{label}</div>
        <h1
          className="page-hero-title"
          dangerouslySetInnerHTML={{ __html: title }}
        />
        {sub && <p className="page-hero-sub">{sub}</p>}
      </div>
    </section>
  );
}
