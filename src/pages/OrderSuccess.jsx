import { Link } from "react-router-dom";

export default function OrderSuccess() {
  return (
    <div className="container text-center mt-5">
      <div className="success-card p-5">
        <h2 className="text-success">🎉 Order Placed Successfully</h2>
        <p className="mt-3">
          Thank you for shopping with Wishcart.
        </p>

        <Link to="/" className="btn btn-dark mt-4">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
