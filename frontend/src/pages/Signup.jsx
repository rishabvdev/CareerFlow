import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const { signup, loading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await signup(form);
      showToast("CareerFlow account created");
      navigate("/dashboard");
    } catch (error) {
      showToast(error.response?.data?.message || "Signup failed. Check your API connection.", "error");
    }
  };

  return (
    <div className="w-full max-w-md">
      <h2 className="text-3xl font-bold text-slate-950 dark:text-white">Create your account</h2>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Start tracking applications with a clean portfolio-ready dashboard.</p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
          Name
          <input className="input mt-1.5" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
        </label>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
          Email
          <input className="input mt-1.5" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
        </label>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
          Password
          <input className="input mt-1.5" type="password" minLength="6" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
        </label>
        <button className="btn-primary w-full" disabled={loading}>
          {loading ? "Creating..." : "Create account"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-brand-600">
          Login
        </Link>
      </p>
    </div>
  );
};

export default Signup;
