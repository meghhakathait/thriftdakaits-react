import React from "react";
import CustomInput from "../components/form/CustomInput";
import Container from "../components/Container";
import Button from "../components/form/Button";
import { CircleUser } from "lucide-react";

const Login = () => {
  return (
    <>
      <div className="w-full min-h-screen flex items-center justify-center bg-pink-200/50 mt-2">
        <form>
          <div className="w-100 min-h-140 bg-white  flex flex-col  gap-5 p-10">
            <h4 className="text-xl">
              <span className="font-bold">Login</span> or{" "}
              <span className="font-bold">Signup</span>
            </h4>
            <div className="flex flex-col gap-2">
              <CustomInput
                icon={<CircleUser className="flex "/>}
                name="name"
                type="text"
                placeholder="Enter your username"
              />
              <CustomInput
                icon={<DynamicIcon name="mail" />}
                name="PhoneNumber"
                type="phone"
                placeholder="+91 | Mobile Number"
              />
              <CustomInput
                icon={<DynamicIcon name="mail" />}
                name="email"
                type="email"
                placeholder="Enter your email"
              />
              <CustomInput
                icon={<DynamicIcon name="square-asterisk" />}
                name="password"
                type="password"
                placeholder="Enter your password"
              />
            </div>
            <Button className="">
              <h1>Login</h1>
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Login;
