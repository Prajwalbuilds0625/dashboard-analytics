import { useState } from "react";

function Products() {
  const [message, setMessage] = useState("");

  const showPopup = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 2500);
  };

  return (
    <div>
      <h2 className="mb-4">Products Page</h2>

      {message && <div className="alert alert-success">{message}</div>}

      <div className="card shadow p-4">
        <h5>Manage Products</h5>
        <p>Add, edit and view product details.</p>

        <button
          className="btn btn-success"
          onClick={() => showPopup("Product added successfully!")}
        >
          Add Product
        </button>
      </div>
    </div>
  );
}

export default Products;