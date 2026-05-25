import { useEffect, useState } from "react";
import { STATUSES } from "../utils/constants.js";

const initialForm = {
  companyName: "",
  jobTitle: "",
  status: "Applied",
  jobLink: "",
  appliedDate: new Date().toISOString().slice(0, 10),
  salary: "",
  notes: ""
};

const JobForm = ({ job, onSubmit, onCancel }) => {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (job) {
      setForm({
        companyName: job.companyName || "",
        jobTitle: job.jobTitle || "",
        status: job.status || "Applied",
        jobLink: job.jobLink || "",
        appliedDate: job.appliedDate ? new Date(job.appliedDate).toISOString().slice(0, 10) : initialForm.appliedDate,
        salary: job.salary || "",
        notes: job.notes || ""
      });
    } else {
      setForm(initialForm);
    }
  }, [job]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      ...form,
      salary: form.salary ? Number(form.salary) : undefined
    });
  };

  return (
    <form onSubmit={handleSubmit} className="panel p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Company name
          <input className="input mt-1.5" name="companyName" value={form.companyName} onChange={handleChange} required />
        </label>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Job title
          <input className="input mt-1.5" name="jobTitle" value={form.jobTitle} onChange={handleChange} required />
        </label>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Status
          <select className="input mt-1.5" name="status" value={form.status} onChange={handleChange}>
            {STATUSES.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Applied date
          <input className="input mt-1.5" type="date" name="appliedDate" value={form.appliedDate} onChange={handleChange} />
        </label>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Salary
          <input className="input mt-1.5" type="number" name="salary" value={form.salary} onChange={handleChange} />
        </label>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Job link
          <input className="input mt-1.5" name="jobLink" value={form.jobLink} onChange={handleChange} />
        </label>
      </div>
      <label className="mt-4 block text-sm font-medium text-slate-700 dark:text-slate-200">
        Notes
        <textarea className="input mt-1.5 min-h-24" name="notes" value={form.notes} onChange={handleChange} />
      </label>
      <div className="mt-5 flex flex-wrap justify-end gap-3">
        {onCancel && (
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn-primary">
          {job ? "Save changes" : "Add application"}
        </button>
      </div>
    </form>
  );
};

export default JobForm;
