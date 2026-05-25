import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <main className="min-h-screen bg-cloud text-slate-950 dark:bg-ink dark:text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 text-sm font-black text-white">CF</div>
          <span className="font-bold">CareerFlow</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/login" className="btn-secondary">
            Login
          </Link>
          <Link to="/signup" className="btn-primary">
            Start free
          </Link>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:pb-24">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm font-bold uppercase tracking-wide text-brand-600">CareerFlow</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
            A polished job tracker for focused career progress.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-600 dark:text-slate-300">
            Track applications, interviews, outcomes, notes, reminders, and analytics in one clean SaaS-style dashboard.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/signup" className="btn-primary">
              Create account
            </Link>
            <Link to="/login" className="btn-secondary">
              View demo
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["Applications", "48", "12 this month"],
              ["Interviews", "7", "3 upcoming"],
              ["Offers", "2", "4% success"]
            ].map(([label, value, helper]) => (
              <div key={label} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-3 text-3xl font-black">{value}</p>
                <p className="mt-2 text-xs text-slate-500">{helper}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl bg-slate-950 p-5 text-white">
            <p className="text-sm text-slate-300">Smart insight</p>
            <p className="mt-3 text-2xl font-bold">You applied to 12 jobs this month. Keep going!</p>
          </div>
          <div className="mt-4 grid gap-3">
            {["Frontend Developer at NovaHire", "MERN Developer at BrightStack", "React Intern at SkillBridge"].map((item) => (
              <div key={item} className="flex items-center justify-between rounded-xl border border-slate-100 p-4 dark:border-slate-800">
                <span className="text-sm font-semibold">{item}</span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">Active</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default Landing;
