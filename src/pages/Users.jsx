import { useState } from "react";

function Users() {
  const [message, setMessage] = useState("");

  const showPopup = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 2500);
  };

  return (
    <div>
      <h2 className="mb-4">Users Page</h2>

      {message && <div className="alert alert-success">{message}</div>}

      <div className="card shadow p-4">
        <h5>Manage Users</h5>
        <p>Add, view and manage platform users.</p>

        <button
          className="btn btn-primary"
          onClick={() => showPopup("User action completed successfully!")}
        >
          Add User
        </button>
      </div>
    </div>
  );
}

export default Users;