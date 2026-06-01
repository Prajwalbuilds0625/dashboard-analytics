function Dashboard() {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">Dashboard Overview</h2>
          <p className="text-muted mb-0">
            Welcome back! Here is your business summary.
          </p>
        </div>

        <button className="btn btn-primary">
          Generate Report
        </button>
      </div>

      <div className="row g-4">

        <div className="col-md-4">
          <div className="card stat-card shadow p-4">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <p className="text-muted mb-1">Weekly Sales</p>
                <h2 className="text-success">₹85,000</h2>
                <small className="text-success">+12% from last week</small>
              </div>
              <div className="stat-icon bg-success-light">📈</div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card stat-card shadow p-4">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <p className="text-muted mb-1">New Users</p>
                <h2 className="text-primary">1,250</h2>
                <small className="text-primary">+8% this week</small>
              </div>
              <div className="stat-icon bg-primary-light">👥</div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card stat-card shadow p-4">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <p className="text-muted mb-1">Purchase Orders</p>
                <h2 className="text-warning">320</h2>
                <small className="text-warning">+5% growth</small>
              </div>
              <div className="stat-icon bg-warning-light">🛒</div>
            </div>
          </div>
        </div>

      </div>

      <div className="row g-4 mt-2">

        <div className="col-md-6">
          <div className="card shadow p-4 h-100">
            <h5 className="mb-4">Sales Analytics</h5>

            <div className="chart-bars">
              <div style={{ height: "65%" }}>
                <span>Mon</span>
              </div>
              <div style={{ height: "80%" }}>
                <span>Tue</span>
              </div>
              <div style={{ height: "45%" }}>
                <span>Wed</span>
              </div>
              <div style={{ height: "90%" }}>
                <span>Thu</span>
              </div>
              <div style={{ height: "70%" }}>
                <span>Fri</span>
              </div>
              <div style={{ height: "55%" }}>
                <span>Sat</span>
              </div>
              <div style={{ height: "75%" }}>
                <span>Sun</span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow p-4 h-100">
            <h5 className="mb-4">Traffic Sources</h5>

            <div className="pie-chart mx-auto"></div>

            <div className="mt-4">
              <p><span className="dot blue"></span> Products - 45%</p>
              <p><span className="dot green"></span> Users - 30%</p>
              <p><span className="dot yellow"></span> Orders - 25%</p>
            </div>
          </div>
        </div>

      </div>

      <div className="row g-4 mt-2">

        <div className="col-md-7">
          <div className="card shadow p-4">
            <h5 className="mb-3">Recent Orders</h5>

            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Status</th>
                  <th>Amount</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>#ORD101</td>
                  <td>Rahul Sharma</td>
                  <td><span className="badge bg-success">Completed</span></td>
                  <td>₹12,000</td>
                </tr>

                <tr>
                  <td>#ORD102</td>
                  <td>Sneha Patil</td>
                  <td><span className="badge bg-warning">Pending</span></td>
                  <td>₹8,500</td>
                </tr>

                <tr>
                  <td>#ORD103</td>
                  <td>Amit Verma</td>
                  <td><span className="badge bg-primary">Processing</span></td>
                  <td>₹15,400</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-md-5">
          <div className="card shadow p-4">
            <h5 className="mb-3">Recent Activity</h5>

            <ul className="list-group">
              <li className="list-group-item">New user registered</li>
              <li className="list-group-item">Product order completed</li>
              <li className="list-group-item">New blog published</li>
              <li className="list-group-item">File uploaded successfully</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;