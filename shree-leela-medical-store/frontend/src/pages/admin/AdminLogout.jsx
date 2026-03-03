import React from "react";
import { Button } from "../../components/ui";
import { useNavigate } from "react-router-dom";

const AdminLogout = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };
  return (
    <Button onClick={handleLogout} className="w-full">Logout</Button>
  );
};

export default AdminLogout;
