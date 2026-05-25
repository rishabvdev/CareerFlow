import StatusBadge from "./StatusBadge.jsx";

const JobTable = ({ jobs, onEdit, onDelete }) => {
  return (
    <div className="panel overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-950">
            <tr>
              {["Company", "Role", "Status", "Applied", "Salary", "Actions"].map((heading) => (
                <th key={heading} className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {jobs.map((job) => (
              <tr key={job._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-950 dark:text-white">{job.companyName}</p>
                  {job.jobLink && (
                    <a className="text-xs font-medium text-brand-600" href={job.jobLink} target="_blank" rel="noreferrer">
                      View job
                    </a>
                  )}
                </td>
                <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{job.jobTitle}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={job.status} />
                </td>
                <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                  {new Date(job.appliedDate).toLocaleDateString()}
                </td>
                <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                  {job.salary ? `₹${Number(job.salary).toLocaleString("en-IN")}` : "Not added"}
                </td>
                <td className="px-5 py-4">
                  <div className="flex gap-2">
                    <button className="btn-secondary px-3 py-2" onClick={() => onEdit(job)}>
                      Edit
                    </button>
                    <button className="btn-secondary px-3 py-2 text-red-600 dark:text-red-300" onClick={() => onDelete(job._id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default JobTable;
