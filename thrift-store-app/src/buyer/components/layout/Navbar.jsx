import { useState } from "react";
import { Link } from "react-router";
import { DynamicIcon } from "lucide-react/dynamic";
import CustomInput from "../form/CustomInput";
import logo from "../../assets/img/logo.png";
import CustomNavLink from "./CustomNavLink";

function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false);
  const handleDropdown = () => {
    setShowDropdown((prev) => !prev);
  };

  return (
    <div className="bg-yellow-100/90 left-0  sticky top-0 z-50 shadow ">
      <div className="flex items-center justify-between px-20 ">
        <Link to="/" className="pl-6">
          <img src={logo} alt="logo" className="w-30" />
        </Link>
        <div className="flex items-center text-xl">
          <CustomNavLink to="/">Home</CustomNavLink>
          <div className="relative group">
            <CustomNavLink to="/shop">Shop</CustomNavLink>
            <div className="absolute hidden group-hover:flex flex-col bg-white p-2 shadow-lg rounded-md min-w-32">
              <CustomNavLink
                to="/Products"
                className="px-3 py-2 hover:bg-gray-500"
              >
                All Products
              </CustomNavLink>
              <CustomNavLink
                to="/men"
                className="
                  px-3 py-2 hover:bg-gray-100"
              >
                Men
              </CustomNavLink>
              <CustomNavLink
                to="/women"
                className="
                  px-3 py-2 hover:bg-gray-100"
              >
                Women
              </CustomNavLink>
              <CustomNavLink
                to="/denim"
                className="
                  px-3 py-2 hover:bg-gray-100"
              >
                Denim
              </CustomNavLink>
              <CustomNavLink
                to="/hoodies"
                className="
                  px-3 py-2 hover:bg-gray-100"
              >
                Hoodies
              </CustomNavLink>
              <CustomNavLink
                to="/caps"
                className="
                  px-3 py-2 hover:bg-gray-100"
              >
                Caps
              </CustomNavLink>
              <CustomNavLink
                to="/t-shirts"
                className="
                  px-3 py-2 hover:bg-gray-100"
              >
                T-shirts
              </CustomNavLink>
            </div>
          </div>

          <CustomNavLink to="/men">Men</CustomNavLink>
          <CustomNavLink to="/new">New Arrivals</CustomNavLink>
          <CustomNavLink to="/about">About Us</CustomNavLink>
          <CustomNavLink to="/contact">Contact</CustomNavLink>
        </div>
        <div className="flex items-center text-xl">
          <CustomNavLink to="/">
            <CustomInput
              name="name"
              icon={<DynamicIcon name="search" className="size-5" />}
              placeholder="Search for products, brands and more"
              className="min-w-80 bg-mauve-100 hover:bg-white border border-mauve-100 hover:border-mauve-300 py-2 px-5 font-light rounded-sm box-border transition duration-300 text-sm text-mauve-700 outline-none pl-12 "
            />
          </CustomNavLink>

          <CustomNavLink icon="heart" to="/wishlist"></CustomNavLink>
          <CustomNavLink icon="shopping-bag" to="/cart"></CustomNavLink>
          <div className="relative group">
            <CustomNavLink icon="user" />
            <div className="absolute hidden group-hover:flex flex-col bg-white p-2 shadow-lg rounded-md min-w-32">
              <CustomNavLink
                to="/login"
                className="px-3 py-2 hover:bg-gray-500"
              >
                Login
              </CustomNavLink>
              <CustomNavLink
                to="/register"
                className="
                  px-3 py-2 hover:bg-gray-100"
              >
                Register
              </CustomNavLink>
            </div>
            {/* </CustomNavLink> */}
          </div>
        </div>
      </div>
      <hr className=" border-0 border-t-4 border-dotted border-gray-200" />
    </div>
  );
}

export default Navbar;
