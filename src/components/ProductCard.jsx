
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const { id, title, price, image, category, rating } = product;

  return (
    <div className="product-card">
      <Link to={`/products/${id}`} className="product-image-link">
        <div className="product-image">
          <img src={image} alt={title} />
        </div>
      </Link>

      <div className="product-info">
        <p className="product-category">{category}</p>

        <Link to={`/products/${id}`} className="product-title">
          {title}
        </Link>

        <p className="rating">
          ⭐ {rating?.rate ?? "N/A"}
        </p>

        <div className="product-bottom">
          <strong>Rs. {(price * 280).toLocaleString("en-PK")}</strong>

          <button onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
