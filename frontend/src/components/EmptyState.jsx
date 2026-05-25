const EmptyState = ({ title, description, action }) => {
  return (
    <div className="panel flex min-h-[260px] flex-col items-center justify-center px-6 py-12 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-xl bg-brand-50 text-xl font-bold text-brand-700 dark:bg-brand-500/15 dark:text-brand-100">
        CF
      </div>
      <h3 className="mt-5 text-lg font-bold text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
};

export default EmptyState;
