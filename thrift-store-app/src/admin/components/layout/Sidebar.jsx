import { useContext } from "react";
import { Link } from "react-router";
import logo from "../../../buyer/assets/img/logo.png";
import CustomNavLink from "./CustomNavLink";
import AuthContext from "../../../context/AuthContext";

function Sidebar({ routes = [] }) {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="bg-[#45513D] shadow w-80 min-h-screen shrink-0">
      <div className="flex flex-col items-start p-7 gap-8">
        <Link to="/" className="">
          <img src={logo} alt="logo" className="w-40 h-auto" />
        </Link>

        {/* Left Navigation */}
        <div className="flex flex-col items-start text-xl gap-8">
          {routes
            .filter((route) => !["Login"].includes(route.text))
            .map((route) => (
              <div key={route.text} className="relative group flex ">
                <CustomNavLink to={route.url} icon={route.icon}>
                  {route.text}
                </CustomNavLink>

                {/* Dropdown */}
                {/* {route.children && (
                  <div className="absolute hidden group-hover:flex flex-col bg-white p-2 shadow-lg rounded-md min-w-32 items-start">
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
                )} */}
              </div>
            ))}
        </div>

        {/* Right Navigation */}
        <div className="flex flex-col items-start text-xl">
          {routes
            .filter((route) => ["Login"].includes(route.text))
            .map((route) =>
              user ? (
                <button
                  key={route.text}
                  icon="log-out"
                  onClick={logout}
                  className="px-3 py-2 hover:bg-gray-100 w-full text-left"
                >
                  Logout
                </button>
              ) : (
                <div key={route.text} className="relative group">
                  <CustomNavLink to={route.url} icon={route.icon}>
                    {route.text}
                  </CustomNavLink>
                </div>
              ),
            )}
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
