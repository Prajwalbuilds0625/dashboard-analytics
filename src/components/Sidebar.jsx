import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      <h4 className="text-white mb-4">
        Menu
      </h4>

      <Link to="/">Dashboard</Link>

      <Link to="/users">Users</Link>

      <Link to="/products">Products</Link>

      <Link to="/blogs">Blogs</Link>

      <Link to="/files">Files</Link>

    </div>
  );
}

export default Sidebar;