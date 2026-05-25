import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";
import MetricCard from "../components/MetricCard.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { getAnalytics } from "../services/dashboardService.js";
import { buildAnalyticsData } from "../utils/analytics.js";
import { demoJobs } from "../utils/demoData.js";

const colors = ["#2563eb", "#f59e0b", "#ef4444", "#10b981", "#64748b"];

const Analytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        if (localStorage.getItem("careerflow_token") === "demo-token") {
          setData(buildAnalyticsData(demoJobs));
          return;
        }
        setData(await getAnalytics());
      } catch (error) {
        setData(buildAnalyticsData(demoJobs));
        showToast("Showing demo analytics because the API is not connected.", "error");
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, [showToast]);

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Analytics"
        title="Understand your job search patterns"
        description="Track momentum, status distribution, company focus, interview rate, and offer progress."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard label="Success rate" value={`${data.successRate}%`} helper="Offers divided by total applications" tone="green" />
        <MetricCard label="Interview rate" value={`${data.interviewRate}%`} helper="Interviews divided by total applications" tone="amber" />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="panel p-5">
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">Monthly applications</h2>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.monthlyAnalytics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis allowDecimals={false} stroke="#64748b" />
                <Tooltip />
                <Bar dataKey="applications" fill="#2563eb" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="panel p-5">
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">Status distribution</h2>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.statusDistribution} dataKey="value" nameKey="name" innerRadius={65} outerRadius={105} paddingAngle={4}>
                  {data.statusDistribution.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="panel p-5">
        <h2 className="text-lg font-bold text-slate-950 dark:text-white">Company-wise tracking</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {data.companyTracking.map((item) => (
            <div key={item.company} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-slate-950 dark:text-white">{item.company}</p>
                <span className="text-sm font-bold text-brand-600">{item.applications}</span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="h-2 rounded-full bg-brand-600" style={{ width: `${Math.min(item.applications * 25, 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Analytics;
