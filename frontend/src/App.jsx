import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./components/Dashboard.jsx";
import Products from "./components/Products.jsx";
import Categories from "./components/Categories.jsx";
import Orders from "./components/Orders.jsx";
import Contacts from "./components/Contacts.jsx";
import Blogs from "./components/Blogs.jsx";

const App = () => {
  return (
    <Router>
      <div>
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/" style={{ marginRight: "10px" }}>Dashboard</Link>
          <Link to="/products" style={{ marginRight: "10px" }}>Products</Link>
          <Link to="/categories" style={{ marginRight: "10px" }}>Categories</Link>
          <Link to="/orders" style={{ marginRight: "10px" }}>Orders</Link>
          <Link to="/contacts" style={{ marginRight: "10px" }}>Contacts</Link>
          <Link to="/blogs">Blogs</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/blogs" element={<Blogs />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
