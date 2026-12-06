import React, { useEffect, useState } from "react";
import api from "../../api/config";
import { showToast } from "../../buyer/helper/toast-utility";

const Customers = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/admin/users");
      console.log(res.data);
      setUsers(res.data.users);
    } catch (error) {
      showToast("error", "Failed to get data");
    }
  };
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="mt-5 bg-emerald-700 p-5 rounded-md">
      <h2 className="text-2xl mb-6">Customers</h2>
      {/* only customer role users */}

      <div className="flex items-center mb-4 bg-emerald-800 rounded-md p-4">
        <div className="w-2/12">Sno.</div>
        <div className="w-2/12">Name</div>
        <div className="w-3/12">Email</div>
        <div className="w-1/12">Phone</div>
      </div>

      {users
        .filter((user) => user.role === "user")
        .map(({ name, email, phone }, i) => (
          <div
            key={i}
            className="flex items-center mb-4 bg- rounded-md p-4"
          >
            <div className="w-2/12">{i + 1}</div>
            <div className="w-2/12">{name}</div>
            <div className="w-3/12">{email}</div>
            <div className="w-1/12">{phone}</div>
          </div>
        ))}
    </div>
  );
};

export default Customers;
