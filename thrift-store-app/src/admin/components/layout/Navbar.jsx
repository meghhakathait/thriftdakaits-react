import { DynamicIcon } from "lucide-react/dynamic";
import CustomInput from "../../../buyer/components/form/CustomInput";
import CustomNavLink from "./CustomNavLink";
import { useContext } from "react";
import AuthContext from "../../../context/AuthContext";

const Navbar = ({ navRoutes }) => {
  const { user } = useContext(AuthContext);
  return (
    <div className="bg-white sticky w-full  top-0 z-50 shadow">
      <div className="flex  justify-self-end-safe p-5">
        {/* Left Navigation */}
        <div className="flex items-start text-xl">
          <CustomNavLink to="/">
            <CustomInput
              name="search"
              icon={<DynamicIcon name="search" className="size-6 " />}
              placeholder="Search"
              className="min-w-100 bg-white border border-mauve-300 py-1 px-5 rounded-4xl outline-none pl-14"
            />
          </CustomNavLink>
        </div>

        {/* Right Navigation */}
        <div className="flex items-center ">
          {navRoutes.map((navRoute) => (
            <div key={navRoute.icon} className="relative group">
              <CustomNavLink
                to={navRoute.url}
                icon={navRoute.icon}
              ></CustomNavLink>
            </div>
          ))}
          {user ? user.name : "Guest"}
        </div>
      </div>

      <hr className="border-0 border-t-4 border-dotted border-gray-200" />
    </div>
  );
};

export default Navbar;
