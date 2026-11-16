import { useState } from "react";
import Link from "next/link";
import { formatStock, type Product } from "@/lib/products";
import Rating from "@/components/Rating";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const formattedQuantity = String(quantity).padStart(2, "0");
  const available = product.stock > 0;

  return (
    <article className="card h-100 border-0 shadow-sm product-card">
      <Link href={`/products/${product.id}`}>
        <img
          className="card-img-top product-card__image"
          src={product.imageUrl}
          alt={product.name}
        />
      </Link>

      <div className="card-body d-flex flex-column align-items-center text-center gap-2">
        <h2 className="card-title h5 fw-bold mb-0">
          <Link href={`/products/${product.id}`} className="product-card__title">
            {product.name}
          </Link>
        </h2>
        <p className="card-text text-body-secondary small mb-0">{product.description}</p>
        <Rating value={product.rating} />
        <p className={`small mb-0 ${available ? "text-success" : "text-danger"}`}>
          {formatStock(product.stock)}
        </p>

        <div className="d-flex flex-wrap align-items-center justify-content-center gap-3 mt-2 w-100">
          <span className="fs-5 fw-bold">{product.price}$</span>

          <div className="input-group input-group-sm product-card__qty" style={{ maxWidth: 140 }}>
            <button
              className="btn btn-outline-secondary"
              type="button"
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              disabled={quantity <= 1}
              aria-label="Уменьшить количество"
            >
              −
            </button>
            <span className="form-control text-center fw-semibold" aria-live="polite">
              {formattedQuantity}
            </span>
            <button
              className="btn btn-outline-secondary"
              type="button"
              onClick={() => setQuantity((current) => current + 1)}
              aria-label="Увеличить количество"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div className="card-footer border-0 bg-transparent pt-0 pb-3 px-3">
        <div className="d-grid gap-2">
          <Link href={`/products/${product.id}`} className="btn btn-primary">
            Подробнее
          </Link>
        </div>
      </div>
    </article>
  );
}
