import mongoose from "mongoose";

const statuses = ["Applied", "Interview Scheduled", "Rejected", "Offer Received", "Pending"];

const jobApplicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true
    },
    jobTitle: {
      type: String,
      required: [true, "Job title is required"],
      trim: true
    },
    status: {
      type: String,
      enum: statuses,
      default: "Applied"
    },
    jobLink: {
      type: String,
      trim: true,
      default: ""
    },
    notes: {
      type: String,
      trim: true,
      default: ""
    },
    appliedDate: {
      type: Date,
      default: Date.now
    },
    salary: {
      type: Number,
      min: 0
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

export const APPLICATION_STATUSES = statuses;
export default mongoose.model("JobApplication", jobApplicationSchema);
