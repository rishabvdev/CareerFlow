import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login, continueDemo, loading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await login(form);
      showToast("Welcome back to CareerFlow");
      navigate("/dashboard");
    } catch (error) {
      showToast(error.response?.data?.message || "Login failed. Check your API connection.", "error");
    }
  };

  const handleDemo = () => {
    continueDemo();
    showToast("Demo dashboard loaded");
    navigate("/dashboard");
  };

  return (
    <div className="w-full max-w-md">
      <h2 className="text-3xl font-bold text-slate-950 dark:text-white">Welcome back</h2>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Login to manage your job search pipeline.</p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
          Email
          <input className="input mt-1.5" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
        </label>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
          Password
          <input className="input mt-1.5" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
        </label>
        <button className="btn-primary w-full" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      <button className="btn-secondary mt-3 w-full" onClick={handleDemo}>
        Continue with demo data
      </button>
      <p className="mt-6 text-center text-sm text-slate-500">
        New here?{" "}
        <Link to="/signup" className="font-semibold text-brand-600">
          Create an account
        </Link>
      </p>
    </div>
  );
};

export default Login;
