// src/App.jsx
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CustomerLayout from './components/layout/CustomerLayout';
import MerchantLayout from './components/layout/MerchantLayout';
import ProtectedRoute from './components/routes/ProtectedRoute';
import Home from './pages/customer/Home';
import Products from './pages/customer/Products';
import Categories from './pages/customer/Categories';
import ProductDetails from './pages/customer/ProductDetails';
import Cart from './pages/customer/Cart';
import Checkout from './pages/customer/Checkout';
import CustomerOrders from './pages/customer/Orders';
import CustomerLogin from './pages/customer/Login';
import Register from './pages/customer/Register';
import MerchantLogin from './pages/merchant/Login';
import MerchantDashboard from './pages/merchant/Dashboard';
import MerchantProfile from './pages/merchant/Profile';
import MerchantCategories from './pages/merchant/Categories';
import MerchantProducts from './pages/merchant/Products';
import MerchantInventory from './pages/merchant/Inventory';
import MerchantOrders from './pages/merchant/Orders';
import MerchantReviews from './pages/merchant/Reviews';
import MerchantInquiries from './pages/merchant/Inquiries';
import { Link } from 'react-router-dom';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<CustomerLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/category/:categoryId" element={<Categories />} />
          <Route path="/product/:productId" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/my-orders" element={<CustomerOrders />} />
          <Route path="/login" element={<CustomerLogin />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route path="/merchant/login" element={<MerchantLogin />} />
        <Route element={<ProtectedRoute requiredRole="merchant" />}>
          <Route path="/merchant" element={<MerchantLayout />}>
            <Route index element={<MerchantDashboard />} />
            <Route path="dashboard" element={<MerchantDashboard />} />
            <Route path="profile" element={<MerchantProfile />} />
            <Route path="categories" element={<MerchantCategories />} />
            <Route path="products" element={<MerchantProducts />} />
            <Route path="inventory" element={<MerchantInventory />} />
            <Route path="orders" element={<MerchantOrders />} />
            <Route path="reviews" element={<MerchantReviews />} />
            <Route path="inquiries" element={<MerchantInquiries />} />
          </Route>
        </Route>
        <Route path="*" element={<div className="not-found"><p className="eyebrow">404 · Page not found</p><h1>This page wandered off.</h1><Link className="button button-dark" to="/">Back to the collection</Link></div>} />
      </Routes>
    </BrowserRouter>
  );
}
