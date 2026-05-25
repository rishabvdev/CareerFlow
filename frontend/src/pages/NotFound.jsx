import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main className="grid min-h-screen place-items-center bg-cloud px-4 text-center dark:bg-ink">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-brand-600">404</p>
        <h1 className="mt-3 text-4xl font-black text-slate-950 dark:text-white">Page not found</h1>
        <p className="mt-3 max-w-md text-slate-500 dark:text-slate-400">This page does not exist or may have moved inside CareerFlow.</p>
        <Link to="/dashboard" className="btn-primary mt-7">
          Back to dashboard
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
