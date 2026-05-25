import { motion } from "framer-motion";

const MetricCard = ({ label, value, helper, tone = "brand" }) => {
  const tones = {
    brand: "bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-100",
    green: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-100",
    red: "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-100",
    amber: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-100"
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="panel p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">{value}</p>
        </div>
        <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${tones[tone]}`}>Live</span>
      </div>
      <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{helper}</p>
    </motion.div>
  );
};

export default MetricCard;
