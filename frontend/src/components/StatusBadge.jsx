const STATUS_CLASSES = {
  Open: "badge badge-open",
  Claimed: "badge badge-claimed",
  Returned: "badge badge-returned",
};

function StatusBadge({ status }) {
  const className = STATUS_CLASSES[status] || "badge";
  return <span className={className}>{status}</span>;
}

export default StatusBadge;
