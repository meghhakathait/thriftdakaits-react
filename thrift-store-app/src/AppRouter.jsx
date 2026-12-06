import React from "react";
import { Route, Routes } from "react-router";
import Home from "./buyer/pages/Home";
import AdminLayout from "./layouts/AdminLayout";
import BuyerLayout from "./layouts/BuyerLayout";
import PageNotFound from "./PageNotFound";

import Shop from "./buyer/pages/Shop";
import Men from "./buyer/pages/men";
import NewArrivals from "./buyer/pages/NewArrivals";
import AboutUs from "./buyer/pages/AboutUs";
import Contact from "./buyer/pages/Contact";
import Wishlist from "./buyer/pages/Wishlist";
import Cart from "./buyer/pages/Cart";
import MyAccount from "./buyer/pages/MyAccount";
import Login from "./buyer/auth/Login";

import ProtectedRoute from "./buyer/auth/ProtectedRoute";
import AdminDashboard from "./admin/pages/AdminDashboard";
import AdminLogin from "./admin/auth/AdminLogin";
import Orders from "./admin/pages/Orders";
import Products from "./admin/pages/Products";
import AddProduct from "./admin/pages/AddProduct";
import Customers from "./admin/pages/Customers";
import Categories from "./admin/pages/Categories";
import Reviews from "./admin/pages/Reviews";
import Settings from "./admin/pages/Settings";
import AdminProfile from "./admin/pages/AdminProfile";
import Notifications from "./admin/pages/Notifications";

function AppRouter() {
  return (
    <Routes>
      {/* <Route path="/" element={<Home />}></Route> */}

      {/* Public Admin Login */}
      <Route path="/admin/login" element={<AdminLogin />}></Route>

      {/* Protected Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/admin" element={<AdminDashboard />}></Route>
        <Route path="/admin/products" element={<Products />}></Route>
        <Route path="/admin/add-product" element={<AddProduct />}></Route>
        <Route path="/admin/orders" element={<Orders />}></Route>
        <Route path="/admin/customers" element={<Customers />}></Route>
        <Route path="/admin/categories" element={<Categories />}></Route>
        <Route path="/admin/reviews" element={<Reviews />}></Route>
        <Route path="/admin/settings" element={<Settings />}></Route>
        <Route path="/admin/notifications" element={<Notifications />}></Route>
        <Route path="/admin/account" element={<AdminProfile />}></Route>
      </Route>

      {/* Public Buyer Storefront (Navbar visible everywhere) */}
      <Route path="/" element={<BuyerLayout />}>
        <Route index element={<Home />}></Route>
        <Route path="/shop" element={<Shop />}></Route>
        <Route path="/men" element={<Men />}></Route>
        <Route path="/new" element={<NewArrivals />}></Route>
        <Route path="/about" element={<AboutUs />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/register" element={<Login />}></Route>

        {/* Protected Buyer Routes (Login required) */}
        <Route
          path="/wishlist"
          element={
            <ProtectedRoute role="user">
              <Wishlist />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/cart"
          element={
            <ProtectedRoute role="user">
              <Cart />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/account"
          element={
            <ProtectedRoute role="user">
              <MyAccount />
            </ProtectedRoute>
          }
        ></Route>
      </Route>
      <Route path="*" element={<PageNotFound />}></Route>
    </Routes>
  );
}

export default AppRouter;
