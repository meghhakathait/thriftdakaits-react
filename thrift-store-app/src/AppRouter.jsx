import React from "react";
import { Route, Routes } from "react-router";
import Home from "./buyer/pages/Home";
import AdminLayout from "./layouts/AdminLayout";
import BuyerLayout from "./layouts/BuyerLayout";
import PageNotFound from "./PageNotFound";

import Shop from "./buyer/pages/Shop";
import NewArrivals from "./buyer/pages/NewArrivals";
import AboutUs from "./buyer/pages/AboutUs";
import Contact from "./buyer/pages/Contact";
import Wishlist from "./buyer/pages/Wishlist";
import Cart from "./buyer/pages/Cart";
import MyAccount from "./buyer/pages/MyAccount";
import Login from "./buyer/auth/Login";
import Register from "./buyer/auth/Register";
import Men from "./buyer/pages/men";

import AdminDashboard from "./admin/pages/AdminDashboard";
import AddProducts from "./admin/pages/AddProducts";
import ManageProducts from "./admin/pages/ManageProducts";
import AdminLogin from "./admin/auth/AdminLogin";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />}></Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminLogin />}></Route>
        <Route path="/admin/dashboard" element={<AdminDashboard />}></Route>
        <Route path="/admin/add" element={<AddProducts />}></Route>
        <Route path="/admin/manage" element={<ManageProducts />}></Route>
      </Route>

      <Route path="/" element={<BuyerLayout />}>
        <Route index element={<Home />}></Route>
        <Route path="/shop" element={<Shop />}></Route>
        <Route path="/men" element={<Men />}></Route>
        <Route path="/new" element={<NewArrivals />}></Route>
        <Route path="/about" element={<AboutUs />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/wishlist" element={<Wishlist />}></Route>
        <Route path="/cart" element={<Cart />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/account" element={<MyAccount />}></Route>
      </Route>
      <Route path="*" element={<PageNotFound />}></Route>
    </Routes>
  );
}

export default AppRouter;
