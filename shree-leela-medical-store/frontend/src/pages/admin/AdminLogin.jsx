import React, { useState } from "react";
import axios from "axios";
import { Card, Input, Button, Loader, Modal } from "../../components/ui";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await axios.post("/api/auth/admin/login", form);
      localStorage.setItem("adminToken", res.data.token);
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-200">
      <Card className="glassmorphism p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Admin Login</h1>
        <form onSubmit={handleSubmit}>
          <Input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="mb-4" />
          <Input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" className="mb-4" />
          {error && <div className="text-red-500 mb-2 text-sm">{error}</div>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? <Loader size="sm" /> : "Login"}
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default AdminLogin;
