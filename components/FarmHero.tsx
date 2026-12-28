type Props = {
  whatsappHref?: string;
  productsHref?: string;
  productImageSrc?: string;
  productImageAlt?: string;
  sceneImageSrc?: string;
  sceneImageAlt?: string;
  featuredImageSrc?: string;
  featuredImageAlt?: string;
  featuredTitle?: string;
  featuredHref?: string;
};

export default function FarmHero({
  whatsappHref = "https://wa.me/254729946999",
  productsHref = "#products",
  productImageSrc,
  productImageAlt = "AfyaGold Mara Nyama cattle feed fattener",
  sceneImageSrc = "/assets/stocklick-cow.jpg",
  sceneImageAlt = "",
  featuredImageSrc = "/assets/maziwa-mix-20kg-buckets.jpeg",
  featuredImageAlt = "",
  featuredTitle = "High Phosphorus",
  featuredHref = "/products/high-phosphorus",
}: Props) {
  return (
    <section className="fh" id="home" aria-label="Introduction">
      <style>{css}</style>
      <div className="fh-stage">
        <div className="fh-grid">
          <div className="fh-copy">
            <p className="fh-kicker">
              <span className="fh-kicker__mark" aria-hidden="true" />
              AfyaGold · Kenya
            </p>
            <h1>
              Herd nutrition
              <br />
              for everyday farm work.
            </h1>
            <p className="fh-lead">
              Dairy minerals and livestock supplements for farmers, families and
              stockists — packs from 1 kg to 50 kg, with a direct line on WhatsApp.
            </p>
            <div className="fh-actions">
              <a className="fh-primary" href={whatsappHref} target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
              <a className="fh-ghost" href={productsHref}>
                Explore products
              </a>
            </div>
            <a className="fh-scroll" href="#how-it-works">
              See how it works
            </a>
          </div>

          <div className="fh-visual">
            <div className="fh-photo">
              <img
                src={sceneImageSrc}
                alt={sceneImageAlt}
                width={900}
                height={1200}
                decoding="async"
              />
            </div>

            {productImageSrc ? (
              <img
                className="fh-pack"
                src={productImageSrc}
                alt={productImageAlt}
                width={640}
                height={640}
                fetchPriority="high"
                decoding="async"
              />
            ) : null}

            <p className="fh-badge">For high-yielding dairy</p>

            <a className="fh-pick" href={featuredHref}>
              <img src={featuredImageSrc} alt={featuredImageAlt} width={48} height={48} />
              <span>
                <small>Featured</small>
                {featuredTitle}
              </span>
              <b aria-hidden="true">+</b>
            </a>
          </div>
        </div>

        <div className="fh-bar">
          <p className="fh-bar__item">
            <strong>1 kg – 50 kg</strong>
            Pack sizes
          </p>
          <p className="fh-bar__item">
            <strong>Dairy & livestock</strong>
            One range
          </p>
          <p className="fh-bar__item">
            <strong>Max Yield Gold</strong>
            Distributed in Kenya
          </p>
          <p className="fh-bar__item">
            <strong>WhatsApp</strong>
            Direct line to the team
          </p>
          <a href={whatsappHref} target="_blank" rel="noreferrer">
            Talk to the team
          </a>
        </div>
      </div>
    </section>
  );
}

const css = `
.fh{
  margin-top:var(--header-h,74px);
  padding:0;
  width:100%;
  background:#f4efe4;
  color:#0f2d1f;
}
.fh-stage{width:100%;overflow:hidden}
.fh-grid{
  display:grid;
  grid-template-columns:minmax(0,0.92fr) minmax(0,1.18fr);
  width:min(100%,72rem);
  margin-inline:auto;
  padding-inline:1.5rem;
  min-height:min(40rem,calc(100svh - var(--header-h,74px) - 4.4rem));
  box-sizing:border-box;
}
.fh-copy{
  display:flex;flex-direction:column;justify-content:center;
  padding:clamp(1.6rem,4vw,3.2rem) 1.4rem clamp(1.6rem,4vw,3.2rem) 0;
}
.fh-kicker{
  display:inline-flex;align-items:center;gap:.55rem;
  margin:0 0 .85rem;
  font-size:.75rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;
  color:#2b5b40;
}
.fh-kicker__mark{
  width:1.55rem;height:1.55rem;border-radius:50%;
  background:#1f5c32;
  box-shadow:inset 0 0 0 4px #d7ebc4;
  position:relative;
}
.fh-kicker__mark::after{
  content:"";position:absolute;inset:5px 7px 4px;border-radius:80% 80% 40% 40%;
  background:#8fce63;
}
.fh-copy h1{
  font-family:var(--font-serif),"Fraunces",Georgia,serif;
  font-weight:400;font-size:clamp(2.15rem,4.6vw,3.85rem);line-height:1.04;
  letter-spacing:-.03em;margin:0 0 .9rem;color:#0f2d1f;text-wrap:balance;
}
.fh-lead{margin:0 0 1.4rem;max-width:34rem;line-height:1.55;color:#3d4f44;font-size:1.05rem}
.fh-actions{display:flex;flex-wrap:wrap;gap:.7rem;align-items:center}
.fh-primary,.fh-ghost{
  display:inline-flex;align-items:center;justify-content:center;
  padding:.85rem 1.4rem;border-radius:999px;font-weight:700;text-decoration:none;
  transition:transform .25s ease,box-shadow .25s ease,background .2s ease;
}
.fh-primary{background:#c99a3b;color:#0f2d1f}
.fh-ghost{background:#fff;color:#0f2d1f;border:1.5px solid #0f2d1f22}
.fh-primary:hover{transform:translateY(-2px);box-shadow:0 10px 22px #0f2d1f2e}
.fh-ghost:hover{background:#0f2d1f0d}
.fh-scroll{
  margin-top:1.35rem;width:fit-content;
  font-size:.82rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
  color:#2b5b40;text-decoration:none;
}
.fh-scroll:hover{color:#0f2d1f}
.fh-actions a:focus-visible,.fh-scroll:focus-visible,.fh-pick:focus-visible,.fh-bar a:focus-visible{
  outline:3px solid #c99a3b;outline-offset:3px;
}
.fh-visual{position:relative;isolation:isolate;min-height:22rem}
.fh-photo{
  position:absolute;inset:1.1rem 0 1.4rem 10%;
  overflow:hidden;border-radius:1.35rem;
  box-shadow:0 24px 48px #12391e28;
}
.fh-photo img{
  display:block;width:100%;height:155%;
  object-fit:cover;object-position:68% 58%;
  transform:scale(1.4);
}
.fh-photo::after{
  content:"";position:absolute;inset:0;
  background:linear-gradient(180deg,#0f2d1f14 0%,transparent 24%);
  pointer-events:none;
}
.fh-pack{
  position:absolute;z-index:2;
  width:min(42%,15.5rem);height:auto;
  left:0;bottom:8%;
  filter:drop-shadow(0 22px 28px #12391e40);
  animation:fh-float 5.6s ease-in-out infinite;
}
.fh-badge{
  position:absolute;z-index:3;top:1.9rem;right:4%;
  margin:0;padding:.45rem .8rem;border-radius:999px;
  background:#fbfaf4ee;font-size:.78rem;font-weight:700;color:#0f2d1f;
  box-shadow:0 8px 22px #0f2d1f1f;
}
.fh-pick{
  position:absolute;z-index:3;left:auto;right:5%;bottom:8%;
  display:flex;align-items:center;gap:.65rem;
  min-width:12.5rem;padding:.45rem .5rem .45rem .45rem;
  background:#fbfaf4f2;border-radius:1rem;text-decoration:none;color:#0f2d1f;
  box-shadow:0 12px 28px #0f2d1f24;
}
.fh-pick img{width:2.7rem;height:2.7rem;object-fit:cover;border-radius:.7rem}
.fh-pick span{display:flex;flex-direction:column;font-weight:700;font-size:.88rem;line-height:1.15}
.fh-pick small{font-weight:600;font-size:.68rem;color:#5c6e64;letter-spacing:.04em;text-transform:uppercase}
.fh-pick b{
  margin-left:auto;width:1.7rem;height:1.7rem;border-radius:50%;
  background:#1f5c32;color:#fff;display:grid;place-items:center;font-size:1.05rem;font-weight:500;
}
.fh-pick:hover{transform:translateY(-2px)}
.fh-bar{
  display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) auto;
  align-items:center;gap:.85rem 1.35rem;
  box-sizing:border-box;
  background:#0f2d1f;color:#f4f0e6;
  padding:.95rem max(1.5rem,calc((100% - 72rem) / 2 + 1.5rem));
}
.fh-bar__item{margin:0;font-size:.75rem;color:#d7ddd6;line-height:1.35}
.fh-bar__item strong{
  display:block;font-size:.95rem;color:#f4f0e6;font-weight:700;margin-bottom:.1rem;
}
.fh-bar a{color:#e8c36a;font-weight:700;text-decoration:none;white-space:nowrap}
.fh-bar a:hover{text-decoration:underline}
@keyframes fh-float{50%{transform:translateY(-8px)}}
@media(max-width:900px){
  .fh-bar{grid-template-columns:1fr 1fr}
  .fh-bar a{grid-column:1 / -1}
}
@media(max-width:860px){
  .fh-grid{grid-template-columns:1fr;min-height:0;padding-inline:1.25rem}
  .fh-copy{padding:1.35rem 0 1.2rem;order:1}
  .fh-copy h1{font-size:clamp(1.85rem,8vw,2.45rem)}
  .fh-visual{order:0;min-height:min(22rem,50svh)}
  .fh-photo{inset:0;border-radius:0 0 1.1rem 1.1rem}
  .fh-pack{display:none}
  .fh-badge{top:1rem;left:1rem;right:auto}
  .fh-pick{left:1rem;bottom:1rem}
  .fh-bar{grid-template-columns:1fr 1fr;padding:1rem 1.25rem}
}
@media(prefers-reduced-motion:reduce){
  .fh *,.fh *::after{animation:none!important;transition:none!important}
}
`;
