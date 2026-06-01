import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Products from "./pages/Products";
import Blogs from "./pages/Blogs";
import Files from "./pages/Files";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <div className="app-layout">

        <Sidebar />

        <div className="main-content">

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/users" element={<Users />} />
            <Route path="/products" element={<Products />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/files" element={<Files />} />
          </Routes>

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;