// src/App.jsx
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CustomerLayout from './components/Layout/CustomerLayout';
import MerchantLayout from './components/Layout/MerchantLayout';
import ProtectedRoute from './components/Route/ProtectedRoute';
import Home from './pages/Home';
import Products from './pages/Products';
import Categories from './pages/Categories';
import Details from './pages/Details';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';
import Login from './pages/Login';
import Register from './pages/Register';
import MerchantLogin from './pages/MerchantLogin';
import MerchantDashboard from './pages/MerchantDashboard';
import MerchantProfile from './pages/MerchantProfile';
import MerchantCategories from './pages/MerchantCategories';
import MerchantProducts from './pages/MerchantProducts';
import MerchantInventory from './pages/MerchantInventory';
import MerchantOrders from './pages/MerchantOrders';
import MerchantReviews from './pages/MerchantReviews';
import MerchantInquiries from './pages/MerchantInquiries';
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
          <Route path="/product/:productId" element={<Details />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/login" element={<Login />} />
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
