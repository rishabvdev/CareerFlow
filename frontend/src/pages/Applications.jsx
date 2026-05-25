import { useEffect, useMemo, useState } from "react";
import EmptyState from "../components/EmptyState.jsx";
import JobForm from "../components/JobForm.jsx";
import JobTable from "../components/JobTable.jsx";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { useToast } from "../context/ToastContext.jsx";
import { createJob, deleteJob, getJobs, updateJob } from "../services/jobService.js";
import { STATUSES } from "../utils/constants.js";
import { demoJobs } from "../utils/demoData.js";

const Applications = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const { showToast } = useToast();

  const isDemo = localStorage.getItem("careerflow_token") === "demo-token";

  useEffect(() => {
    const loadJobs = async () => {
      try {
        setJobs(isDemo ? demoJobs : await getJobs());
      } catch (error) {
        setJobs(demoJobs);
        showToast("Showing demo applications because the API is not connected.", "error");
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, [isDemo, showToast]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesStatus = status === "All" || job.status === status;
      const query = search.toLowerCase();
      const matchesSearch =
        job.companyName.toLowerCase().includes(query) ||
        job.jobTitle.toLowerCase().includes(query) ||
        job.notes?.toLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [jobs, search, status]);

  const handleSubmit = async (payload) => {
    try {
      if (editingJob) {
        const updated = isDemo ? { ...editingJob, ...payload } : await updateJob(editingJob._id, payload);
        setJobs((current) => current.map((job) => (job._id === editingJob._id ? updated : job)));
        showToast("Application updated");
      } else {
        const created = isDemo ? { ...payload, _id: crypto.randomUUID() } : await createJob(payload);
        setJobs((current) => [created, ...current]);
        showToast("Application added");
      }
      setEditingJob(null);
      setShowForm(false);
    } catch (error) {
      showToast(error.response?.data?.message || "Could not save application", "error");
    }
  };

  const handleDelete = async (id) => {
    try {
      if (!isDemo) await deleteJob(id);
      setJobs((current) => current.filter((job) => job._id !== id));
      showToast("Application deleted");
    } catch (error) {
      showToast("Could not delete application", "error");
    }
  };

  if (loading) return <LoadingSkeleton rows={5} />;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Applications"
        title="Manage your job pipeline"
        description="Keep company details, links, statuses, notes, and follow-ups organized from first apply to final offer."
        action={
          <button className="btn-primary" onClick={() => setShowForm(true)}>
            Add application
          </button>
        }
      />

      {(showForm || editingJob) && (
        <JobForm
          job={editingJob}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingJob(null);
          }}
        />
      )}

      <div className="panel grid gap-3 p-4 md:grid-cols-[1fr_220px]">
        <input className="input" placeholder="Search applications" value={search} onChange={(event) => setSearch(event.target.value)} />
        <select className="input" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option>All</option>
          {STATUSES.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      {filteredJobs.length ? (
        <JobTable jobs={filteredJobs} onEdit={setEditingJob} onDelete={handleDelete} />
      ) : (
        <EmptyState
          title="No applications found"
          description="Try a different search, clear your filters, or add a new application."
          action={
            <button className="btn-primary" onClick={() => setShowForm(true)}>
              Add application
            </button>
          }
        />
      )}
    </div>
  );
};

export default Applications;
