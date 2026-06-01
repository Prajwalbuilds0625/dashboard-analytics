import { useState } from "react";

function Files() {
  const [message, setMessage] = useState("");

  const showPopup = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 2500);
  };

  return (
    <div>
      <h2 className="mb-4">Files Page</h2>

      {message && <div className="alert alert-success">{message}</div>}

      <div className="card shadow p-4">
        <h5>File Manager</h5>
        <p>Upload and manage project files.</p>

        <button
          className="btn btn-dark"
          onClick={() => showPopup("File uploaded successfully!")}
        >
          Upload File
        </button>
      </div>
    </div>
  );
}

export default Files;