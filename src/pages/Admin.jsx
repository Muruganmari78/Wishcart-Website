export default function Admin() {
  return (
    <div className="container mt-5">
      <h2>Admin Dashboard</h2>

      <div className="row mt-4">
        <div className="col-md-4">
          <div className="admin-card">
            <h5>Total Orders</h5>
            <p>120</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="admin-card">
            <h5>Revenue</h5>
            <p>₹2,45,000</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="admin-card">
            <h5>Pending Orders</h5>
            <p>18</p>
          </div>
        </div>
      </div>
    </div>
  );
}
