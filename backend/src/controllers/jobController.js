import JobApplication from "../models/JobApplication.js";

export const getJobs = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const query = { user: req.user._id };

    if (status && status !== "All") query.status = status;
    if (search) {
      query.$or = [
        { companyName: { $regex: search, $options: "i" } },
        { jobTitle: { $regex: search, $options: "i" } }
      ];
    }

    const jobs = await JobApplication.find(query).sort({ appliedDate: -1, createdAt: -1 });
    res.json({ jobs });
  } catch (error) {
    next(error);
  }
};

export const getJobById = async (req, res, next) => {
  try {
    const job = await JobApplication.findOne({ _id: req.params.id, user: req.user._id });

    if (!job) {
      res.status(404);
      throw new Error("Application not found");
    }

    res.json({ job });
  } catch (error) {
    next(error);
  }
};

export const createJob = async (req, res, next) => {
  try {
    const job = await JobApplication.create({
      ...req.body,
      user: req.user._id
    });

    res.status(201).json({ job });
  } catch (error) {
    next(error);
  }
};

export const updateJob = async (req, res, next) => {
  try {
    const job = await JobApplication.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!job) {
      res.status(404);
      throw new Error("Application not found");
    }

    res.json({ job });
  } catch (error) {
    next(error);
  }
};

export const deleteJob = async (req, res, next) => {
  try {
    const job = await JobApplication.findOneAndDelete({ _id: req.params.id, user: req.user._id });

    if (!job) {
      res.status(404);
      throw new Error("Application not found");
    }

    res.json({ message: "Application deleted" });
  } catch (error) {
    next(error);
  }
};
