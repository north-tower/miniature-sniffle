import type { Metadata } from "next";
import { ArrowRight, MessageCircle, PackageCheck, Sprout } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { ProductCard } from "@/components/product-card";
import { getProducts, getSiteContacts, primaryWhatsappHref } from "@/lib/catalog";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/structured-data";

export const instant = false;

export const metadata: Metadata = {
  title: "Livestock Nutrition Products",
  description:
    "Browse the AfyaGold range: dairy minerals, growth licks, cattle feed and farm-care products. Ask about sizing, pricing and availability on WhatsApp.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "AfyaGold Livestock Nutrition Products",
    description:
      "Dairy minerals, growth licks, cattle feed and farm-care products for Kenyan farms and stockists.",
    url: "/products",
  },
};

export default async function ProductsPage() {
  const products = await getProducts();
  const siteContacts = await getSiteContacts();
  const whatsappHref = primaryWhatsappHref(siteContacts);
  const whatsappDigits = siteContacts[0]?.whatsappDigits;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ]),
          itemListJsonLd(products),
        ]}
      />
      <SiteHeader />
      <main>
        <div className="site-shell site-shell--below-header">
          <section className="products-section section-pad" id="products" aria-label="AfyaGold product range">
            <div className="section-heading">
              <div className="eyebrow">
                <span className="eyebrow__rule" aria-hidden="true" />
                The AfyaGold range
              </div>
              <h1>Nutrition for the work you do.</h1>
              <p>
                Take a closer look at AfyaGold products, then ask the team anything
                — sizing, pricing or the guidance on the label.
              </p>
            </div>

            <div className="product-grid">
              {products.map(product => (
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

          <section className="audience-section" id="product-help" aria-label="Product support">
            <div className="audience-section__inner">
              <div className="audience-intro">
                <div className="eyebrow eyebrow--light">
                  <span className="eyebrow__rule" aria-hidden="true" />
                  Still deciding?
                </div>
                <h2>Questions are part of service.</h2>
                <p>
                  Not sure which product fits your animals? Tell us what you keep
                  and what you are aiming for — we will point you to the right option.
                </p>
                <a
                  className="button button--light"
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={18} aria-hidden="true" /> Ask on WhatsApp
                </a>
              </div>

              <div className="audience-cards">
                <article className="audience-card">
                  <div className="audience-card__icon">
                    <Sprout size={22} strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3>For livestock keepers</h3>
                  <p>Learn what each product offers and how the label says to use it.</p>
                  <a
                    href={`${whatsappHref}&text=Hello%20AfyaGold%2C%20I%20keep%20livestock%20and%20have%20a%20question%20about%20your%20products.`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Ask a question about livestock products on WhatsApp"
                  >
                    Ask a question <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </article>

                <article className="audience-card">
                  <div className="audience-card__icon">
                    <PackageCheck size={22} strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3>For retailers and stockists</h3>
                  <p>Buying in bulk? Start a conversation about wholesale pricing and stock.</p>
                  <a href="/#contact" aria-label="Ask about pricing on WhatsApp">
                    Ask about pricing <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </article>
              </div>
            </div>
          </section>
        </div>

        <SiteFooter products={products} contacts={siteContacts} />
      </main>
    </>
  );
}
