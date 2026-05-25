import JobApplication, { APPLICATION_STATUSES } from "../models/JobApplication.js";

export const getAnalytics = async (req, res, next) => {
  try {
    const jobs = await JobApplication.find({ user: req.user._id });

    const statusDistribution = APPLICATION_STATUSES.map((status) => ({
      name: status,
      value: jobs.filter((job) => job.status === status).length
    }));

    const companyMap = jobs.reduce((acc, job) => {
      acc[job.companyName] = (acc[job.companyName] || 0) + 1;
      return acc;
    }, {});

    const companyTracking = Object.entries(companyMap)
      .map(([company, applications]) => ({ company, applications }))
      .sort((a, b) => b.applications - a.applications)
      .slice(0, 8);

    const monthlyAnalytics = Array.from({ length: 6 }, (_, index) => {
      const date = new Date();
      date.setMonth(date.getMonth() - (5 - index));
      const month = date.toLocaleDateString("en-US", { month: "short" });
      const applications = jobs.filter((job) => {
        const applied = new Date(job.appliedDate);
        return applied.getMonth() === date.getMonth() && applied.getFullYear() === date.getFullYear();
      }).length;
      return { month, applications };
    });

    const offers = jobs.filter((job) => job.status === "Offer Received").length;
    const interviews = jobs.filter((job) => job.status === "Interview Scheduled").length;

    res.json({
      statusDistribution,
      companyTracking,
      monthlyAnalytics,
      successRate: jobs.length ? Math.round((offers / jobs.length) * 100) : 0,
      interviewRate: jobs.length ? Math.round((interviews / jobs.length) * 100) : 0
    });
  } catch (error) {
    next(error);
  }
};
