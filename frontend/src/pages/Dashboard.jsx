import { useEffect, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import EmptyState from "../components/EmptyState.jsx";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";
import MetricCard from "../components/MetricCard.jsx";
import PageHeader from "../components/PageHeader.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { getDashboardStats } from "../services/dashboardService.js";
import { buildDashboardData } from "../utils/analytics.js";
import { demoJobs } from "../utils/demoData.js";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    const loadData = async () => {
      try {
        if (localStorage.getItem("careerflow_token") === "demo-token") {
          setData(buildDashboardData(demoJobs));
          return;
        }
        setData(await getDashboardStats());
      } catch (error) {
        setData(buildDashboardData(demoJobs));
        showToast("Showing demo dashboard because the API is not connected.", "error");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [showToast]);

  if (loading) return <LoadingSkeleton rows={5} />;

  const stats = data.stats;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Dashboard"
        title="Your job search, at a glance"
        description="Monitor application volume, interview progress, offer outcomes, and the next actions that keep momentum moving."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total applications" value={stats.totalApplications} helper={`${stats.monthlyApplications} applications this month`} />
        <MetricCard label="Interviews scheduled" value={stats.interviewsScheduled} helper="Keep prep notes fresh" tone="amber" />
        <MetricCard label="Rejections" value={stats.rejections} helper="Every no sharpens the next yes" tone="red" />
        <MetricCard label="Offers received" value={stats.offersReceived} helper={`${stats.successRate}% success rate`} tone="green" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="panel p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">Weekly activity</h2>
            <span className="text-sm font-semibold text-brand-600">Applications</span>
          </div>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.weeklyActivity}>
                <defs>
                  <linearGradient id="activity" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" stroke="#64748b" />
                <YAxis allowDecimals={false} stroke="#64748b" />
                <Tooltip />
                <Area type="monotone" dataKey="applications" stroke="#2563eb" fill="url(#activity)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="panel p-5">
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">Smart insights</h2>
          <div className="mt-4 rounded-xl bg-slate-950 p-5 text-white dark:bg-white dark:text-ink">
            <p className="text-sm opacity-75">Motivation</p>
            <p className="mt-3 text-xl font-bold">{data.insight}</p>
          </div>
          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <p className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">Review your resume bullets before every interview.</p>
            <p className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">Send follow-ups 3 to 5 days after applying.</p>
            <p className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">Practice one project explanation today.</p>
          </div>
        </section>
      </div>

      <section>
        <h2 className="mb-4 text-lg font-bold text-slate-950 dark:text-white">Recent applications</h2>
        {data.recentApplications.length ? (
          <div className="grid gap-3">
            {data.recentApplications.map((job) => (
              <div key={job._id} className="panel flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-bold text-slate-950 dark:text-white">{job.jobTitle}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{job.companyName}</p>
                </div>
                <StatusBadge status={job.status} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState title="No recent applications" description="Add your first application to start building momentum." />
        )}
      </section>
    </div>
  );
};

export default Dashboard;
