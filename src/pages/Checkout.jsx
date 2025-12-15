import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useCart } from "../Context/Cartcontext";

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    pincode: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    // 🔒 PINCODE: numbers only, max 6 digits
    if (name === "pincode") {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 6) return;
    }

    setForm({ ...form, [name]: value });
  };

  const handleOrder = (e) => {
    e.preventDefault();

    // Empty check
    if (Object.values(form).some(v => v.trim() === "")) {
      toast.error("Please fill all details");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    // Pincode validation
    if (form.pincode.length !== 6) {
      toast.error("Pincode must be 6 digits");
      return;
    }

    if (cart.length === 0) {
      toast.info("Your cart is empty");
      return;
    }

    // ✅ SUCCESS
    toast.success("Order placed successfully 🎉");

    clearCart();
    setForm({
      name: "",
      email: "",
      address: "",
      city: "",
      pincode: ""
    });

    setTimeout(() => {
      navigate("/success");
    }, 1200);
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="checkout-box mx-auto">
        <h2 className="text-center mb-4">Checkout</h2>

        <form onSubmit={handleOrder}>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="form-control mb-3"
            placeholder="Full Name"
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className="form-control mb-3"
            placeholder="Email Address"
            type="email"
          />

          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            className="form-control mb-3"
            placeholder="Full Address"
            rows="3"
          />

          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            className="form-control mb-3"
            placeholder="City"
          />

          <input
            name="pincode"
            value={form.pincode}
            onChange={handleChange}
            className="form-control mb-4"
            placeholder="Pincode (6 digits)"
            inputMode="numeric"
          />

          <div className="checkout-total mb-4">
            <span>Total Amount</span>
            <strong>₹{total}</strong>
          </div>

          <button type="submit" className="btn btn-success w-100 place-order-btn">
            Place Order
          </button>
        </form>
      </div>
    </div>
  );
}
