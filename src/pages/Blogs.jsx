import { useState } from "react";

function Blogs() {
  const [message, setMessage] = useState("");

  const showPopup = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 2500);
  };

  return (
    <div>
      <h2 className="mb-4">Blogs Page</h2>

      {message && <div className="alert alert-success">{message}</div>}

      <div className="card shadow p-4">
        <h5>Manage Blogs</h5>
        <p>Create and publish latest blog posts.</p>

        <button
          className="btn btn-warning"
          onClick={() => showPopup("Blog published successfully!")}
        >
          Publish Blog
        </button>
      </div>
    </div>
  );
}

export default Blogs;