import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from './ProtectedRoute';

import Landing from '../pages/Landing';
import About from '../pages/About';
import Login from '../pages/Login';
import Register from '../pages/Register';
import NotFound from '../pages/NotFound';

import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminUsers from '../pages/admin/AdminUsers';
import AdminProducts from '../pages/admin/AdminProducts';
import AdminOrders from '../pages/admin/AdminOrders';

import FarmerDashboard from '../pages/farmer/FarmerDashboard';
import FarmerProducts from '../pages/farmer/FarmerProducts';
import FarmerOrders from '../pages/farmer/FarmerOrders';
import FarmerBuyers from '../pages/farmer/FarmerBuyers';
import FarmerProfile from '../pages/farmer/FarmerProfile';

import BuyerDashboard from '../pages/buyer/BuyerDashboard';
import ProductDetail from '../pages/buyer/ProductDetail';
import BuyerCart from '../pages/buyer/BuyerCart';
import BuyerOrders from '../pages/buyer/BuyerOrders';
import BuyerFeedback from '../pages/buyer/BuyerFeedback';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Landing />} />
              <Route path="about" element={<About />} />
              <Route path="login" element={<Login />} />
              <Route path="login/:role" element={<Login />} />
              <Route path="register" element={<Register />} />

              <Route
                path="admin/dashboard"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="admin/users"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminUsers />
                  </ProtectedRoute>
                }
              />
              <Route
                path="admin/products"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminProducts />
                  </ProtectedRoute>
                }
              />
              <Route
                path="admin/orders"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminOrders />
                  </ProtectedRoute>
                }
              />

              <Route
                path="farmer/dashboard"
                element={
                  <ProtectedRoute requiredRole="farmer">
                    <FarmerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="farmer/products"
                element={
                  <ProtectedRoute requiredRole="farmer">
                    <FarmerProducts />
                  </ProtectedRoute>
                }
              />
              <Route
                path="farmer/orders"
                element={
                  <ProtectedRoute requiredRole="farmer">
                    <FarmerOrders />
                  </ProtectedRoute>
                }
              />
              <Route
                path="farmer/buyers"
                element={
                  <ProtectedRoute requiredRole="farmer">
                    <FarmerBuyers />
                  </ProtectedRoute>
                }
              />
              <Route
                path="farmer/profile"
                element={
                  <ProtectedRoute requiredRole="farmer">
                    <FarmerProfile />
                  </ProtectedRoute>
                }
              />

              <Route
                path="buyer/dashboard"
                element={
                  <ProtectedRoute requiredRole="buyer">
                    <BuyerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="buyer/product/:id"
                element={
                  <ProtectedRoute requiredRole="buyer">
                    <ProductDetail />
                  </ProtectedRoute>
                }
              />
              <Route
                path="buyer/cart"
                element={
                  <ProtectedRoute requiredRole="buyer">
                    <BuyerCart />
                  </ProtectedRoute>
                }
              />
              <Route
                path="buyer/orders"
                element={
                  <ProtectedRoute requiredRole="buyer">
                    <BuyerOrders />
                  </ProtectedRoute>
                }
              />
              <Route
                path="buyer/feedback"
                element={
                  <ProtectedRoute requiredRole="buyer">
                    <BuyerFeedback />
                  </ProtectedRoute>
                }
              />

              <Route path="404" element={<NotFound />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
