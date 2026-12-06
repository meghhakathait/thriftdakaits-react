import { Outlet } from "react-router";
import Navbar from "../buyer/layout/Navbar";

function BuyerLayout() {
  const buyerRoutes = [
    { url: "/", text: "Home" },
    {
      url: "/shop",
      text: "Shop",
      children: [
        { url: "/shop", text: "All Products" },
        { url: "/men", text: "Men" },
        { url: "/women", text: "Women" },
        { url: "/denim", text: "Denim" },
        { url: "/hoodies", text: "Hoodies" },
        { url: "/caps", text: "Caps" },
        { url: "/t-shirts", text: "T-shirts" },
      ],
    },
    { url: "/new", text: "New Arrivals" },
    { url: "/about", text: "About Us" },
    { url: "/contact", text: "Contact" },
    { url: "/wishlist", icon: "heart", text: "Wishlist" },
    { url: "/cart", icon: "shopping-bag", text: "Bag" },
    {
      url: "/account",
      icon: "user",
      text: "Profile",
      children: [
        { url: "/login", text: "Login" },
        { url: "/register", text: "Register" },
      ],
    },
  ];

  return (
    <>
      <Navbar routes={buyerRoutes} />
      <div className="bg-[#F5F3EA]">
        <Outlet />
      </div>
    </>
  );
}

export default BuyerLayout;
