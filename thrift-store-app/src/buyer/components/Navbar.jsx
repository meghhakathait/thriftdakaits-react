import React, { useState } from "react";
import Container from "./Container";
import CustomNavLink from "./CustomNavLink";
import { Link } from "react-router";
import { DynamicIcon } from "lucide-react/dynamic";
import CustomInput from "./form/CustomInput";

function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false);
  const handleDropdown = () => {
    setShowDropdown((prev) => !prev);
  };

  return (
    <div className="bg-white sticky top-0 z-50 shadow ">
      <div className="flex items-center justify-between  px-5 ">
        <Link to="/" className="pl-6">
          Thrift store
        </Link>
        <div className="flex items-center">
          <CustomNavLink to="/">Home</CustomNavLink>
          <CustomNavLink to="/shop">
            <span>Shop</span>
            <div></div>
          </CustomNavLink>
          <CustomNavLink to="/men">Men</CustomNavLink>
          <CustomNavLink to="/new">New Arrivals</CustomNavLink>
          <CustomNavLink to="/about">About Us</CustomNavLink>
          <CustomNavLink to="/contact">Contact</CustomNavLink>
        </div>
        <div className="flex items-center">
          <CustomNavLink to="/">
            <CustomInput
              name="name"
              icon={<DynamicIcon name="search" className="size-5" />}
              placeholder="Search for products, brands and more"
              className="min-w-80 bg-mauve-100 hover:bg-white border border-mauve-100 hover:border-mauve-300 py-2 px-5 font-light rounded-sm box-border transition duration-300 text-sm text-mauve-700 outline-none pl-12 "
            />
          </CustomNavLink>
          <CustomNavLink to="/login">Login/Register</CustomNavLink>
          <CustomNavLink icon="heart" to="/wishlist"></CustomNavLink>
          <CustomNavLink icon="shopping-bag" to="/cart"></CustomNavLink>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
