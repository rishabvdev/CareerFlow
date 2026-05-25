import { statusStyles } from "../utils/constants.js";

const StatusBadge = ({ status }) => {
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}>{status}</span>;
};

export default StatusBadge;
