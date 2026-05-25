import { STATUSES } from "./constants.js";

export const buildDashboardData = (jobs) => {
  const totalApplications = jobs.length;
  const interviewsScheduled = jobs.filter((job) => job.status === "Interview Scheduled").length;
  const rejections = jobs.filter((job) => job.status === "Rejected").length;
  const offersReceived = jobs.filter((job) => job.status === "Offer Received").length;
  const monthlyApplications = jobs.filter((job) => {
    const applied = new Date(job.appliedDate);
    const now = new Date();
    return applied.getMonth() === now.getMonth() && applied.getFullYear() === now.getFullYear();
  }).length;

  const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    return {
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      applications: jobs.filter((job) => new Date(job.appliedDate).toDateString() === date.toDateString()).length
    };
  });

  return {
    stats: {
      totalApplications,
      interviewsScheduled,
      rejections,
      offersReceived,
      monthlyApplications,
      successRate: totalApplications ? Math.round((offersReceived / totalApplications) * 100) : 0
    },
    weeklyActivity,
    recentApplications: jobs.slice(0, 5),
    insight: `You applied to ${monthlyApplications} jobs this month. Keep going!`
  };
};

export const buildAnalyticsData = (jobs) => {
  const statusDistribution = STATUSES.map((status) => ({
    name: status,
    value: jobs.filter((job) => job.status === status).length
  }));

  const companyTracking = Object.entries(
    jobs.reduce((acc, job) => {
      acc[job.companyName] = (acc[job.companyName] || 0) + 1;
      return acc;
    }, {})
  ).map(([company, applications]) => ({ company, applications }));

  const monthlyAnalytics = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setMonth(date.getMonth() - (5 - index));
    return {
      month: date.toLocaleDateString("en-US", { month: "short" }),
      applications: jobs.filter((job) => {
        const applied = new Date(job.appliedDate);
        return applied.getMonth() === date.getMonth() && applied.getFullYear() === date.getFullYear();
      }).length
    };
  });

  const offers = jobs.filter((job) => job.status === "Offer Received").length;
  const interviews = jobs.filter((job) => job.status === "Interview Scheduled").length;

  return {
    statusDistribution,
    companyTracking,
    monthlyAnalytics,
    successRate: jobs.length ? Math.round((offers / jobs.length) * 100) : 0,
    interviewRate: jobs.length ? Math.round((interviews / jobs.length) * 100) : 0
  };
};
