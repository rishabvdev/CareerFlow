import JobApplication from "../models/JobApplication.js";

const getWeekStart = () => {
  const date = new Date();
  date.setDate(date.getDate() - 6);
  date.setHours(0, 0, 0, 0);
  return date;
};

export const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const jobs = await JobApplication.find({ user: userId }).sort({ appliedDate: -1 });

    const totalApplications = jobs.length;
    const interviewsScheduled = jobs.filter((job) => job.status === "Interview Scheduled").length;
    const rejections = jobs.filter((job) => job.status === "Rejected").length;
    const offersReceived = jobs.filter((job) => job.status === "Offer Received").length;
    const monthlyApplications = jobs.filter((job) => {
      const applied = new Date(job.appliedDate);
      const now = new Date();
      return applied.getMonth() === now.getMonth() && applied.getFullYear() === now.getFullYear();
    }).length;

    const weekStart = getWeekStart();
    const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + index);
      const label = date.toLocaleDateString("en-US", { weekday: "short" });
      const count = jobs.filter((job) => {
        const applied = new Date(job.appliedDate);
        return applied.toDateString() === date.toDateString();
      }).length;
      return { day: label, applications: count };
    });

    res.json({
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
    });
  } catch (error) {
    next(error);
  }
};
