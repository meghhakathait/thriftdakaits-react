import { useContext } from "react";
import { Link } from "react-router";
import { DynamicIcon } from "lucide-react/dynamic";
import logo from "../assets/img/logo.png";
import CustomNavLink from "./CustomNavLink";
import AuthContext from "../../context/AuthContext";
import CustomInput from "../components/form/CustomInput";

function Navbar({ routes = [] }) {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="bg-[#DCE3D5] sticky top-0 z-50 shadow">
      <div className="flex items-center justify-between px-20">
        <Link to="/" className="pl-6">
          <img src={logo} alt="logo" className="w-30" />
        </Link>

        {/* Left Navigation */}
        <div className="flex items-start text-xl">
          {routes
            .filter(
              (route) => !["Wishlist", "Bag", "Profile"].includes(route.text),
            )
            .map((route) => (
              <div key={route.text} className="relative group ">
                <CustomNavLink to={route.url}>{route.text}</CustomNavLink>

                {/* Dropdown */}
                {route.children && (
                  <div className="absolute hidden group-hover:flex flex-col bg-white p-2 shadow-lg rounded-md min-w-32 items-start justify-start ">
                    {route.children.map((child) => (
                      <CustomNavLink
                        key={child.text}
                        to={child.url}
                        className="px-3 py-2 hover:bg-gray-100 w-full"
                      >
                        {child.text}
                      </CustomNavLink>
                    ))}
                  </div>
                )}
              </div>
            ))}
        </div>

        {/* Right Navigation */}
        <div className="flex items-center ">
          <CustomNavLink to="/">
            <CustomInput
              name="search"
              icon={<DynamicIcon name="search" className="size-8 pt-2" />}
              placeholder="Search for products, brands and more"
              className="min-w-100 bg-white border border-mauve-300 py-4 px-5 rounded-xl outline-none pl-14"
            />
          </CustomNavLink>

          {routes
            .filter((route) =>
              ["Wishlist", "Bag", "Profile"].includes(route.text),
            )
            .map((route) => (
              <div key={route.text} className="relative group">
                <CustomNavLink to={route.url} icon={route.icon}>
                  {route.text}
                </CustomNavLink>

                {route.children && (
                  <div className="absolute hidden group-hover:flex flex-col bg-white shadow-lg rounded-md min-w-32 items-start text-[16px]">
                    {user ? (
                      <>
                        <p className="px-3 py-2 text-gray-600">
                          Hello, {user.name}
                        </p>

                        <CustomNavLink
                          to="/account"
                          className="px-3 py-2 hover:bg-gray-100 w-full"
                        >
                          My Account
                        </CustomNavLink>

                        <button
                          onClick={logout}
                          className="px-3 py-2 hover:bg-gray-100 w-full text-left"
                        >
                          Logout
                        </button>
                      </>
                    ) : (
                      route.children.map((child) => (
                        <CustomNavLink
                          key={child.text}
                          to={child.url}
                          className="px-3 py-2 hover:bg-gray-100 w-full"
                        >
                          {child.text}
                        </CustomNavLink>
                      ))
                    )}
                  </div>
                )}
              </div>
            ))}
        </div>

        {user ? user.name : "Guest"}
      </div>

      {/* <hr className="border-0 border-t-4 border-dotted border-gray-400" /> */}
    </div>
  );
}

export default Navbar;
