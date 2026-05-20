import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import AdminLayout from './components/layout/AdminLayout';
import LoadingPage from './components/common/LoadingPage';
import ProtectedRoute from './components/common/ProtectedRoute';
import AdminRoute from './components/common/AdminRoute';

// Lazy load pages
const Home = lazy(() => import('./pages/Home/Home'));
const Cars = lazy(() => import('./pages/Cars/Cars'));
const CarDetail = lazy(() => import('./pages/Cars/CarDetail'));
const Drivers = lazy(() => import('./pages/Drivers/Drivers'));
const DriverDetail = lazy(() => import('./pages/Drivers/DriverDetail'));
const History = lazy(() => import('./pages/History/History'));
const Store = lazy(() => import('./pages/Store/Store'));
const ProductDetail = lazy(() => import('./pages/Store/ProductDetail'));
const Cart = lazy(() => import('./pages/Store/Cart'));
const Checkout = lazy(() => import('./pages/Store/Checkout'));
const Login = lazy(() => import('./pages/Auth/Login'));
const Register = lazy(() => import('./pages/Auth/Register'));
const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard'));
const OrderHistory = lazy(() => import('./pages/Dashboard/OrderHistory'));
const Scoreboard = lazy(() => import('./pages/Scoreboard/Scoreboard'));
const Calendar = lazy(() => import('./pages/Calendar/Calendar'));
const News = lazy(() => import('./pages/News/News'));
const NewsDetail = lazy(() => import('./pages/News/NewsDetail'));

// Admin pages
const AdminDashboard = lazy(() => import('./pages/Admin/AdminDashboard'));
const AdminUsers = lazy(() => import('./pages/Admin/AdminUsers'));
const AdminProducts = lazy(() => import('./pages/Admin/AdminProducts'));
const AdminDrivers = lazy(() => import('./pages/Admin/AdminDrivers'));
const AdminCars = lazy(() => import('./pages/Admin/AdminCars'));
const AdminOrders = lazy(() => import('./pages/Admin/AdminOrders'));
const AdminNews = lazy(() => import('./pages/Admin/AdminNews'));
const AdminCalendar = lazy(() => import('./pages/Admin/AdminCalendar'));

export default function App() {
  return (
    <Suspense fallback={<LoadingPage />}>
      <Routes>
        {/* Public routes with main layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="cars" element={<Cars />} />
          <Route path="cars/:id" element={<CarDetail />} />
          <Route path="drivers" element={<Drivers />} />
          <Route path="drivers/:id" element={<DriverDetail />} />
          <Route path="history" element={<History />} />
          <Route path="store" element={<Store />} />
          <Route path="store/:id" element={<ProductDetail />} />
          <Route path="scoreboard" element={<Scoreboard />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="news" element={<News />} />
          <Route path="news/:id" element={<NewsDetail />} />

          {/* Auth */}
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />

          {/* Protected user routes */}
          <Route path="cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path="checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
          <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="orders" element={<ProtectedRoute><OrderHistory /></ProtectedRoute>} />
        </Route>

        {/* Admin routes */}
        <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="drivers" element={<AdminDrivers />} />
          <Route path="cars" element={<AdminCars />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="news" element={<AdminNews />} />
          <Route path="calendar" element={<AdminCalendar />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
