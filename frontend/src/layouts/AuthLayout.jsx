import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <main className="min-h-screen bg-cloud px-4 py-10 dark:bg-ink">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-[1fr_0.9fr]">
        <section className="flex flex-col justify-between bg-slate-950 p-8 text-white">
          <div>
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-white text-sm font-black text-brand-700">CF</div>
              <div>
                <p className="font-bold">CareerFlow</p>
                <p className="text-sm text-slate-300">Job search command center</p>
              </div>
            </div>
            <div className="mt-16 max-w-md">
              <h1 className="text-4xl font-bold leading-tight">Track every opportunity with calm, clear momentum.</h1>
              <p className="mt-5 text-slate-300">
                Organize applications, interviews, notes, and progress in a clean dashboard built for focused career growth.
              </p>
            </div>
          </div>
          <div className="mt-12 grid gap-3 text-sm text-slate-300 sm:grid-cols-3 lg:grid-cols-1">
            <span>JWT authentication</span>
            <span>MongoDB powered tracking</span>
            <span>Analytics and reminders</span>
          </div>
        </section>
        <section className="flex items-center justify-center p-6 sm:p-10">
          <Outlet />
        </section>
      </div>
    </main>
  );
};

export default AuthLayout;
