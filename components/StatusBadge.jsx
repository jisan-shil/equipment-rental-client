const styles = {
  pending: "badge-warning",
  approved: "badge-success",
  rejected: "badge-error",
  confirmed: "badge-info",
  completed: "badge-success",
  cancelled: "badge-error",
  paid: "badge-success",
  unpaid: "badge-warning",
};

export default function StatusBadge({ status }) {
  return (
    <span className={`badge badge-sm capitalize ${styles[status] || "badge-ghost"}`}>
      {status}
    </span>
  );
}