"use client";

import Link from "next/link";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { confirmAction } from "@/lib/alerts";
import Loader from "@/components/Loader";
import StatusBadge from "@/components/StatusBadge";

export default function MyEquipmentPage() {
  const { data: items, loading, error, reload } = useApi("/equipment/owner/mine");

  const handleDelete = async (id) => {
    if (!(await confirmAction({ title: "Delete this equipment?", text: "This cannot be undone.", confirmText: "Delete" }))) return;
    try {
      await api(`/equipment/${id}`, { method: "DELETE" });
      toast.success("Equipment deleted");
      reload();
    } catch (e) {
      toast.error(e.message);
    }
  };

  if (loading) return <Loader />;
  if (error) return <div role="alert" className="alert alert-error">{error}</div>;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold md:text-3xl">My Equipment</h1>
        <Link href="/dashboard/add-equipment" className="btn btn-primary btn-sm">Add Equipment</Link>
      </div>

      <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
        <table className="table">
          <thead>
            <tr>
              <th>Equipment</th><th>Category</th><th>Rental Price</th>
              <th>Available Qty</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id}>
                <td>
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />
                    <span className="font-semibold">{item.name}</span>
                  </div>
                </td>
                <td>{item.category}</td>
                <td>${item.price} / {item.rentalType}</td>
                <td>{item.quantity}</td>
                <td><StatusBadge status={item.status} /></td>
                <td>
                  <div className="flex flex-wrap gap-2">
                    <Link href={`/equipment/${item._id}`} className="btn btn-xs btn-outline">View Details</Link>
                    <Link href={`/dashboard/edit-equipment/${item._id}`} className="btn btn-xs btn-info">Update</Link>
                    <button onClick={() => handleDelete(item._id)} className="btn btn-xs btn-error">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={6} className="py-10 text-center opacity-70">You have not added any equipment yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}