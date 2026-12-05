import Swal from "sweetalert2";

export async function confirmAction({
  title = "Are you sure?",
  text = "",
  confirmText = "Yes",
} = {}) {
  const result = await Swal.fire({
    title,
    text,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: confirmText,
    confirmButtonColor: "#ea580c",
    background: "var(--color-base-100)",
    color: "var(--color-base-content)",
  });
  return result.isConfirmed;
}