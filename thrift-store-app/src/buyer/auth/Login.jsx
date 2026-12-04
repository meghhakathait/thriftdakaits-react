import React, { useContext, useState } from "react";
import Button from "../components/form/Button";
import { CircleUser, Eye, EyeOff } from "lucide-react";
import { DynamicIcon } from "lucide-react/dynamic";
import { Link, useLocation, useNavigate } from "react-router";
import CustomInput from "../components/form/CustomInput";
import AuthContext from "../../context/AuthContext";
import { showToast } from "../helper/toast-utility";

const Login = () => {
   const navigate = useNavigate();
  const { login, register } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const location = useLocation();
  const isLogin = location.pathname === "/login";

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  
  const handleLogin = async   (e) => {
    e.preventDefault();
    try {
      let userData = await login(formData);
      showToast("success", "Login successful");
       if (userData.role === "admin") {
        navigate("/admin");
      } else if (userData.role === "user") {
        navigate("/");
      }
    } catch (error) {
       showToast("error", "Login failed");
      console.log(error);
    }
  };
  const handleRegister = async   (e) => {
    e.preventDefault();
    try {
      let userData = await register(formData);
      showToast("success", "Register successful");
       if (userData.role === "admin") {
        navigate("/admin");
      } else if  (userData.role === "user") {
        navigate("/");
      }
    } catch (error) {
       showToast("error", "Register failed");
      console.log(error);
    }
  };
  return (
    <>
      <div className="w-full min-h-screen flex items-center justify-center bg-pink-200/50 ">
        <form>
          <div className="w-100 bg-white flex flex-col gap-5 p-10">
            <h4 className="text-xl">
              <span className="font-bold">
                {isLogin ? "Login" : "Register"}
              </span>
            </h4>
            <div className="flex flex-col gap-2">
              {!isLogin && (
                <CustomInput
                  icon={<CircleUser className="flex " />}
                  name="name"
                  type="text"
                  placeholder="Enter your username"
                  value={formData.name}
                  onChange={handleInput}
                />
              )}
              {!isLogin && (
                <CustomInput
                  icon={<DynamicIcon name="phone" />}
                  name="phone"
                  type="tel"
                  placeholder="+91 | Mobile Number"
                  value={formData.phone}
                  onChange={handleInput}
                />
              )}
              <CustomInput
                icon={<DynamicIcon name="mail" />}
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleInput}
              />
              <div className="relative">
                <CustomInput
                  icon={<DynamicIcon name="lock" />}
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleInput}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2"
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>
            <Button onClick={isLogin ? handleLogin : handleRegister}>
              <h1>{isLogin ? "Login" : "Register"}</h1>
            </Button>

            <p className="text-center text-sm">
              {isLogin ? "Don't have an account?" : "Already have an account?"}

              <Link
                to={isLogin ? "/register" : "/login"}
                className="text-pink-600 font-semibold ml-1"
              >
                {isLogin ? "Register" : "Login"}
              </Link>
            </p>
          </div>
        </form>
      </div>
    </>
  );
};

export default Login;
