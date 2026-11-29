// src/router/AppRouter.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../components/Layout/MainLayout";
import Home from "../pages/Home";
import Listings from "../pages/Listings"; // placeholder for future pages
import Dashboard from "../pages/Dashboard";
import Categories from "../pages/Categories";
import Products from "../pages/Products";
import Inventory from "../pages/Inventory";
import Orders from "../pages/Orders";
import Reviews from "../pages/Reviews";
import Details from "../pages/Details";   // placeholder
import Cart from "../pages/Cart";         // placeholder
import Auth from "../pages/Auth";         // placeholder

export default function AppRouter() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          {/* Future routes */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/products" element={<Products />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/reviews" element={<Reviews />} />
          <Route path="/shop" element={<Listings />} />
          <Route path="/product/:id" element={<Details />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/auth/*" element={<Auth />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
