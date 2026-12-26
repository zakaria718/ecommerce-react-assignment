
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
    const getProduct = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getProduct();
  }, [id]);

  if (loading) {
    return <p className="message">Loading product details...</p>;
  }

  if (error || !product) {
    return <p className="message">{error || "Product not found"}</p>;
  }

  const { title, image, price, description, category, rating } = product;

  return (
    <section className="details-container">
      <div className="details-image">
        <img src={image} alt={title} />
      </div>

      <div className="details-info">
        <p className="eyebrow">{category}</p>
        <h1>{title}</h1>

        <p className="rating">
          ⭐ {rating?.rate} ({rating?.count} reviews)
        </p>

        <h2>Rs. {(price * 280).toLocaleString("en-PK")}</h2>

        <p className="description">{description}</p>

        <button
          className="checkout-button"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>

        <Link to="/products" className="back-link">
          ← Back to Products
        </Link>
      </div>
    </section>
  );
}

export default ProductDetails;
