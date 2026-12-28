import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BadgeCheck, MessageCircle } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { ProductGallery } from "@/components/product-gallery";
import { formatPackSizes, whatsappLink } from "@/lib/products";
import { getProduct, getProducts, getSiteContacts } from "@/lib/catalog";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/structured-data";

export const instant = false;

export async function generateStaticParams() {
  const products = await getProducts({ stega: false });
  return products.map(product => ({ slug: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug, { stega: false });
  if (!product) {
    return { title: "Product", robots: { index: false, follow: true } };
  }

  const image = product.images[0];
  const canonical = `/products/${product.id}`;

  return {
    title: `${product.name} livestock supplement`,
    description: product.blurb,
    alternates: { canonical },
    openGraph: {
      title: `${product.name} — AfyaGold`,
      description: product.blurb,
      url: canonical,
      type: "website",
      images: image
        ? [{ url: image.src, alt: image.alt }]
        : undefined,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, products, siteContacts] = await Promise.all([
    getProduct(slug),
    getProducts(),
    getSiteContacts(),
  ]);
  if (!product) notFound();

  const others = products.filter(other => other.id !== product.id);
  const whatsappDigits = siteContacts[0]?.whatsappDigits;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: product.name, path: `/products/${product.id}` },
          ]),
          productJsonLd(product),
        ]}
      />
      <SiteHeader />
      <main>
        <div className="site-shell site-shell--below-header">
          <section className="product-detail section-pad" aria-label={`${product.name} details`}>
            <Link className="product-detail__back" href="/products">
              <ArrowLeft size={15} aria-hidden="true" /> All products
            </Link>

            <div className="product-detail__grid">
              <div className="product-detail__gallery">
                <ProductGallery images={product.images} productName={product.name} />
              </div>

              <div className="product-detail__copy">
                <div className="eyebrow">
                  <span className="eyebrow__rule" aria-hidden="true" />
                  {product.eyebrow}
                </div>
                <h1>{product.name}</h1>
                <p className="product-detail__blurb">{product.blurb}</p>
                <p className="product-detail__best-for">
                  <strong>Pack sizes:</strong> {formatPackSizes(product.sizes)}
                </p>
                <p className="product-detail__best-for">
                  <strong>Best for:</strong> {product.detail.bestFor}
                </p>

                <div className="product-detail__actions">
                  <a
                    className="button button--primary"
                    href={whatsappLink(product.askText, whatsappDigits)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={18} aria-hidden="true" /> Ask about {product.name}
                  </a>
                  <a className="text-link" href="/#contact">
                    Message on WhatsApp <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="product-detail__body">
              <div className="product-detail__intro">
                <h2>About {product.name}</h2>
                {product.detail.intro.map(paragraph => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>

              <div className="product-detail__benefits">
                <h3>What it offers</h3>
                <ul className="detail-list">
                  {product.detail.benefits.map(benefit => (
                    <li key={benefit}>
                      <BadgeCheck size={16} aria-hidden="true" /> {benefit}
                    </li>
                  ))}
                </ul>
                <p className="detail-note">
                  For feeding directions, follow the label or ask AfyaGold for guidance.
                </p>
              </div>
            </div>

            {others.length > 0 && (
              <aside className="related-products" aria-label="Also in the AfyaGold range">
                <div className="eyebrow">
                  <span className="eyebrow__rule" aria-hidden="true" />
                  Also in the range
                </div>
                <div className="related-products__grid">
                  {others.map(other => (
                    <article key={other.id} className={`related-product related-product--${other.variant}`}>
                      <h3>{other.name}</h3>
                      <p>{other.blurb}</p>
                      <Link className="text-link" href={`/products/${other.id}`}>
                        View {other.name} <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </article>
                  ))}
                </div>
              </aside>
            )}
          </section>
        </div>

        <SiteFooter products={products} contacts={siteContacts} />
      </main>
    </>
  );
}
