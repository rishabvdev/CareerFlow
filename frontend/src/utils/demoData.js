export const demoJobs = [
  {
    _id: "1",
    companyName: "NovaHire",
    jobTitle: "Frontend Developer Intern",
    status: "Interview Scheduled",
    jobLink: "https://example.com",
    notes: "Prepare React project walkthrough and API basics.",
    salary: 450000,
    appliedDate: new Date().toISOString()
  },
  {
    _id: "2",
    companyName: "BrightStack",
    jobTitle: "Junior MERN Developer",
    status: "Applied",
    jobLink: "https://example.com",
    notes: "Follow up next week.",
    salary: 600000,
    appliedDate: new Date(Date.now() - 86400000).toISOString()
  },
  {
    _id: "3",
    companyName: "SkillBridge",
    jobTitle: "React Developer",
    status: "Offer Received",
    jobLink: "https://example.com",
    notes: "Review offer details.",
    salary: 720000,
    appliedDate: new Date(Date.now() - 172800000).toISOString()
  },
  {
    _id: "4",
    companyName: "CloudNest",
    jobTitle: "Software Engineer Trainee",
    status: "Rejected",
    jobLink: "https://example.com",
    notes: "Good learning experience.",
    salary: 500000,
    appliedDate: new Date(Date.now() - 259200000).toISOString()
  }
];
