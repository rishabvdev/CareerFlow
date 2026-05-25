import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../hooks/useTheme.js";

const navItems = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Applications", path: "/applications" },
  { label: "Analytics", path: "/analytics" },
  { label: "Settings", path: "/settings" }
];

const AppLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-cloud text-slate-900 dark:bg-ink dark:text-slate-100">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white p-5 transition-transform dark:border-slate-800 dark:bg-slate-950 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-600 text-sm font-black text-white">CF</div>
          <div>
            <p className="font-bold text-slate-950 dark:text-white">CareerFlow</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Career dashboard</p>
          </div>
        </Link>
        <nav className="mt-8 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-brand-600 text-white"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-5 left-5 right-5 rounded-xl bg-slate-50 p-4 dark:bg-slate-900">
          <p className="text-sm font-bold text-slate-950 dark:text-white">{user?.name}</p>
          <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
        </div>
      </aside>

      {mobileOpen && <button aria-label="Close menu" className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" onClick={() => setMobileOpen(false)} />}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-cloud/85 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-ink/85 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <button className="btn-secondary px-3 py-2 lg:hidden" onClick={() => setMobileOpen(true)}>
              Menu
            </button>
            <div className="hidden w-full max-w-md sm:block">
              <input className="input" placeholder="Search roles, companies, or notes" />
            </div>
            <div className="ml-auto flex items-center gap-2">
              <button className="btn-secondary px-3 py-2" onClick={toggleTheme}>
                {theme === "dark" ? "Light" : "Dark"}
              </button>
              <button className="btn-secondary px-3 py-2" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
