import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../Context/Cartcontext";

export default function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    total
  } = useCart();

  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h3>Your cart is empty 🛒</h3>
        <Link to="/" className="btn btn-dark mt-3">
          Go Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-4 mb-5">
      <h2 className="mb-4">Your Cart</h2>

      <div className="row">
        {/* CART ITEMS */}
        <div className="col-md-8">
          {cart.map(item => (
            <div key={item.id} className="cart-item mb-3">
              <div className="d-flex align-items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-img"
                />

                <div className="flex-grow-1">
                  <h6>{item.name}</h6>
                  <p className="mb-1">₹{item.price}</p>

                  {/* QTY CONTROLS */}
                  <div className="qty-controls">
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => decreaseQty(item.id)}
                    >
                      −
                    </button>

                    <span>{item.qty}</span>

                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => increaseQty(item.id)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* SUMMARY */}
        <div className="col-md-4">
          <div className="cart-summary">
            <h5>Order Summary</h5>
            <hr />

            <div className="d-flex justify-content-between">
              <span>Total</span>
              <strong>₹{total}</strong>
            </div>

            <button
              className="btn btn-success w-100 mt-3"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
