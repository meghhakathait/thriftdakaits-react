import React, { useState } from "react";
import CustomInput from "../../buyer/components/form/CustomInput";

import Button from "../../buyer/components/form/Button";
import { Eye, EyeOff } from "lucide-react";

const AdminLogin = () => {
  const [formData, setFormData] = useState(null);
  const [showPass, setShowPass] = useState(false);
  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormData = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/api/auth/register", formData);
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  const handleSetShowPass = () => {
    setShowPass((prev) => !prev);
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-pink-200/50 mt-2">
      <form>
        <div className="w-100 min-h-80 bg-white  flex flex-col  gap-5 p-10 rounded-3xl">
          <div className="flex flex-col gap-2">
            <CustomInput
              name="email"
              type="email"
              placeholder="email"
              onChange={handleInput}
            />
            <CustomInput
              name="password"
              type={setShowPass ? "text" : "password"}
              placeholder="password"
              onChange={handleInput}
            />
            <button onClick={handleSetShowPass}>
              {setShowPass ? <EyeOff /> : <Eye />}
            </button>
          </div>
          <Button onClick={handleFormData} className="flex justify-center ">
            <h1>Login</h1>
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AdminLogin;
