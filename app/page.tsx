import { ArrowRight, MessageCircle, PackageCheck, Sprout } from "lucide-react";
import FarmHero from "@/components/FarmHero";
import { ProductCard } from "@/components/product-card";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { contactWhatsappHref } from "@/lib/products";
import { getHeroMedia, getProducts, getSiteContacts, primaryWhatsappHref } from "@/lib/catalog";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { organizationJsonLd, websiteJsonLd } from "@/lib/structured-data";

export const instant = false;

export const metadata: Metadata = {
  title: {
    absolute: "AfyaGold Distributors Kenya | Livestock Nutrition",
  },
  description:
    "AfyaGold dairy mineral and livestock growth supplements for Kenyan farmers, retailers and stockists. Browse products and enquire on WhatsApp.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "AfyaGold Distributors Kenya | Livestock Nutrition",
    description:
      "Dairy minerals and livestock supplements for Kenyan farms, families and wholesale partners.",
    url: "/",
    type: "website",
  },
};

export default async function Home() {
  const [products, siteContacts, hero] = await Promise.all([
    getProducts(),
    getSiteContacts(),
    getHeroMedia(),
  ]);
  const whatsappHref = primaryWhatsappHref(siteContacts);
  const whatsappDigits = siteContacts[0]?.whatsappDigits;

  return (
    <>
      <JsonLd data={[organizationJsonLd(siteContacts), websiteJsonLd()]} />
      <SiteHeader />
      <main>
        <FarmHero
          productImageSrc={hero.packSrc}
          productImageAlt={hero.packAlt}
          sceneImageSrc={hero.sceneSrc}
          sceneImageAlt={hero.sceneAlt}
          featuredImageSrc={hero.featuredSrc}
          featuredImageAlt={hero.featuredAlt}
          featuredTitle={hero.featuredTitle}
          featuredHref={hero.featuredHref}
          whatsappHref={whatsappHref}
          productsHref="#products"
        />

        <div className="site-shell">
          <section className="how-section section-pad" id="how-it-works" aria-label="How it works">
            <div className="section-heading">
              <div className="eyebrow">
                <span className="eyebrow__rule" aria-hidden="true" />
                How it works
              </div>
              <h2>From pack to pasture, without the runaround.</h2>
            </div>
            <ol className="how-steps">
              <li>
                <span>01</span>
                <h3>Choose the pack</h3>
                <p>Dairy minerals, licks, feed and farm-care products in sizes from 1 kg to 50 kg.</p>
              </li>
              <li>
                <span>02</span>
                <h3>Ask on WhatsApp</h3>
                <p>Send the herd, pack size or shop you run. We reply with availability and pricing.</p>
              </li>
              <li>
                <span>03</span>
                <h3>Stock and feed</h3>
                <p>Follow the label on farm. Retailers can ask about wholesale restocking the same way.</p>
              </li>
            </ol>
          </section>

          <section className="products-section section-pad" id="products">
            <div className="section-heading">
              <div className="eyebrow">
                <span className="eyebrow__rule" aria-hidden="true" />
                The AfyaGold range
              </div>
              <h2>Nutrition for the work you do.</h2>
              <p>
                Dairy minerals, growth licks, cattle feed and farm-care products for Kenyan livestock.
                Ask us about sizing, pricing or how to stock the range.
              </p>
            </div>

            {products[0] ? (
              <ProductCard
                product={products[0]}
                featured
                whatsappDigits={whatsappDigits}
              />
            ) : null}

            <div className="product-grid">
              {products.slice(1).map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  whatsappDigits={whatsappDigits}
                />
              ))}
            </div>

            <p className="products-footnote">
              For product directions, follow the label or ask AfyaGold for guidance.
            </p>
          </section>
        </div>

        <section className="audience-section" id="wholesale" aria-label="Who we serve">
          <div className="audience-section__inner">
            <div className="audience-intro">
              <div className="eyebrow eyebrow--light">
                <span className="eyebrow__rule" aria-hidden="true" />
                Here to help
              </div>
              <h2>For the hands that feed Kenya.</h2>
              <p>
                Whether you care for animals or serve the people who do, we are
                here to answer questions and help you find the right product.
              </p>
              <a
                className="button button--light"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Start a conversation
              </a>
            </div>

            <div className="audience-cards">
              <article className="audience-card">
                <div className="audience-card__icon">
                  <Sprout size={22} strokeWidth={1.6} aria-hidden="true" />
                </div>
                <h3>For livestock keepers</h3>
                <p>
                  Explore the product range and ask the team about nutrition options
                  listed on the label.
                </p>
                <a
                  href={`${whatsappHref}&text=Hello%20AfyaGold%2C%20I%20keep%20livestock%20and%20would%20like%20to%20learn%20about%20your%20products.`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Ask a question about livestock nutrition on WhatsApp"
                >
                  Ask a question <ArrowRight size={15} aria-hidden="true" />
                </a>
              </article>

              <article className="audience-card">
                <div className="audience-card__icon">
                  <PackageCheck size={22} strokeWidth={1.6} aria-hidden="true" />
                </div>
                <h3>For retailers and stockists</h3>
                <p>
                  Interested in stocking AfyaGold? Start a conversation about
                  wholesale pricing and availability.
                </p>
                <a
                  href={`${whatsappHref}&text=Hello%20AfyaGold%2C%20I%27m%20interested%20in%20wholesale%20or%20retail%20partnership%20information.`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Enquire about wholesale pricing on WhatsApp"
                >
                  Explore wholesale <ArrowRight size={15} aria-hidden="true" />
                </a>
              </article>
            </div>
          </div>
        </section>

        <div className="site-shell">
          <section className="about-section section-pad" id="about" aria-label="About AfyaGold">
            <div className="about-copy">
              <div className="eyebrow">
                <span className="eyebrow__rule" aria-hidden="true" />
                About us
              </div>
              <h2>Rooted in everyday farm life.</h2>
              <p>
                AfyaGold is distributed by Max Yield Gold, bringing dairy and
                livestock mineral supplements to farmers, families and businesses
                across Kenya.
              </p>
              <p>
                From small-scale dairy keepers to wholesale retailers, our products
                are made for the people who show up every day for their animals.
                We are easy to reach — a WhatsApp message is all it takes.
              </p>
              <a className="text-link" href={whatsappHref} target="_blank" rel="noreferrer">
                Ask us anything <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <figure className="about-photo">
              <img
                src="/assets/maziwa-mix-field.jpg"
                alt="AfyaGold High Phosphorus dairy mineral bucket on a farm crate"
                width={900}
                height={700}
              />
            </figure>
          </section>

          <section className="voices-section" aria-label="Who we hear from">
            <div className="section-heading">
              <div className="eyebrow">
                <span className="eyebrow__rule" aria-hidden="true" />
                Conversations we have
              </div>
              <h2>What farmers and shops come to us for.</h2>
              <p>
                These are the questions we answer most often — not paid reviews, just the work.
              </p>
            </div>
            <div className="voices-grid">
              <blockquote>
                <p>“Which pack for a small dairy herd, and what does the 5 kg cost this week?”</p>
                <footer>Dairy keepers</footer>
              </blockquote>
              <blockquote>
                <p>“Can we stock High Phosphorus and Stocklick together, and how do the sizes land for the shop?”</p>
                <footer>Retailers and agrovets</footer>
              </blockquote>
              <blockquote>
                <p>“We finish cattle as well as milk — what sits with Nyama and the mineral range?”</p>
                <footer>Mixed livestock keepers</footer>
              </blockquote>
            </div>
          </section>
        </div>

        <section className="contact-section" id="contact" aria-label="Contact AfyaGold">
          <div className="contact-section__inner">
            <div className="contact-copy">
              <div className="contact-copy__photo" aria-hidden="true">
                <img src="/assets/healthy-herd-nutrition.jpg" alt="" width={720} height={480} />
              </div>
              <div className="eyebrow eyebrow--light">
                <span className="eyebrow__rule" aria-hidden="true" />
                Let&apos;s talk
              </div>
              <h2>Ask about stocking AfyaGold.</h2>
              <p>
                For shoppers, farm enquiries or wholesale pricing, message us on WhatsApp.
              </p>
              <div className="contact-copy__note">
                <span className="status-dot" aria-hidden="true" />
                Direct line to AfyaGold
              </div>
            </div>

            <div className="contact-panel">
              <h3>Chat on WhatsApp</h3>
              <p>Tell us what you keep, the pack size you need, or if you want to stock the range.</p>
              <div className="contact-whatsapp-list" style={{ marginTop: 0 }}>
                {siteContacts.map(contact => (
                  <a
                    key={contact.tel}
                    className="contact-whatsapp"
                    href={contactWhatsappHref(contact)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open WhatsApp to message AfyaGold at ${contact.display}`}
                  >
                    <span className="contact-whatsapp__icon">
                      <MessageCircle size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <small>WhatsApp us</small>
                      <strong>{contact.display}</strong>
                    </span>
                    <ArrowRight className="contact-whatsapp__arrow" size={17} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <SiteFooter products={products} contacts={siteContacts} />
      </main>
    </>
  );
}
