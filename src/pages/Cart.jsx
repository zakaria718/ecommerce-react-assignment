
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalPrice
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");

  const handleOrder = (event) => {
    event.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    alert(
      `Thank you ${customerName}! Your demo order has been received. Total: Rs. ${(totalPrice * 280).toLocaleString("en-PK")}`
    );
  };

  return (
    <section className="cart-page">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty 🛒</h2>
          <p>Add some products to start shopping.</p>

          <Link to="/products" className="shop-button">
            Browse Products
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="cart-item-details">
                  <h3>{item.title}</h3>

                  <p>
                    Rs. {(item.price * 280).toLocaleString("en-PK")}
                  </p>

                  <div className="quantity">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="remove-button"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>
              Total: Rs. {(totalPrice * 280).toLocaleString("en-PK")}
            </h2>

            <form onSubmit={handleOrder} className="order-form">
              <h3>Customer Information</h3>

              <input
                type="text"
                placeholder="Enter your name"
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                required
              />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <button type="submit" className="checkout-button">
                Place Demo Order
              </button>
            </form>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
