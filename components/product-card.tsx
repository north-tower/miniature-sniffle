import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ProductGallery } from "@/components/product-gallery";
import { formatPackSizes, whatsappLink, type Product } from "@/lib/products";

export function ProductCard({
  product,
  featured = false,
  whatsappDigits,
}: {
  product: Product;
  featured?: boolean;
  whatsappDigits?: string;
}) {
  return (
    <article className={`product-card product-card--${product.variant}${featured ? " product-card--featured" : ""}`}>
      <ProductGallery
        images={product.images}
        productName={product.name}
        detailSlug={product.id}
      />
      <div className="product-card__body">
        <div className="product-card__eyebrow">{product.eyebrow}</div>
        <div className="product-card__title-row">
          <h3>
            <Link
              className="product-card__title-link"
              href={`/products/${product.id}`}
            >
              {product.name}
            </Link>
          </h3>
        </div>
        <p className="product-card__sizes">{formatPackSizes(product.sizes)}</p>
        <p>{product.blurb}</p>
        <div className="product-card__actions">
          <Link
            className="product-card__link"
            href={`/products/${product.id}`}
            tabIndex={-1}
            aria-hidden="true"
          >
            View details <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <a
            className="product-card__link product-card__link--whatsapp"
            href={whatsappLink(product.askText, whatsappDigits)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ask about ${product.name} on WhatsApp`}
          >
            <MessageCircle size={14} aria-hidden="true" /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
