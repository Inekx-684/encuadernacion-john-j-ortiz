
import type { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const formattedPrice = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <article className="product-card">
      <div className="product-image" aria-hidden="true">
        {product.image}
      </div>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <div className="product-bottom">
          <strong>
            {product.price > 0
              ? formattedPrice
              : "Consultar precio"}
          </strong>

          <button
            type="button"
            className="product-button"
            onClick={() =>
              alert(`Producto seleccionado: ${product.name}`)
            }
          >
            Ver producto
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
