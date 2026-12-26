
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getFeaturedProducts = async () => {
      try {
        const response = await fetch(
          "https://fakestoreapi.com/products?limit=4"
        );

        if (!response.ok) {
          throw new Error("Unable to load featured products");
        }

        const data = await response.json();
        setFeaturedProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getFeaturedProducts();
  }, []);

  return (
    <>
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO SHOPEASE</p>

          <h1>
            Find Your Style.
            <br />
            Shop Your Way.
          </h1>

          <p>
            Discover quality products and enjoy
            a simple online shopping experience.
          </p>

          <Link to="/products" className="shop-button">
            Explore Products →
          </Link>
        </div>

        <div className="hero-emoji">🛍️</div>
      </section>

      <section className="products-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">HANDPICKED FOR YOU</p>
            <h2>Featured Products</h2>
          </div>

          <Link to="/products" className="view-all">
            View All Products →
          </Link>
        </div>

        {loading ? (
          <p className="message">Loading featured products...</p>
        ) : (
          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>

      <section className="about-section" id="about">
        <h2>Shopping Made Simple</h2>
        <p>
          ShopEase brings products, convenience and
          a smooth shopping experience together.
        </p>
      </section>
    </>
  );
}

export default Home;
