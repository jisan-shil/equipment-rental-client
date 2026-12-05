"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { confirmAction } from "@/lib/alerts";
import Loader from "@/components/Loader";
import StatusBadge from "@/components/StatusBadge";

export default function AllEquipmentAdminPage() {
  const { data: items, loading, error, reload } = useApi("/equipment/admin/all");
  const [filter, setFilter] = useState("");

  const setStatus = async (id, status) => {
    try {
      await api(`/equipment/admin/${id}/status`, { method: "PATCH", body: { status } });
      toast.success(`Equipment ${status}`);
      reload();
    } catch (e) {
      toast.error(e.message);
    }
  };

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

  const shown = filter ? items.filter((i) => i.status === filter) : items;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold md:text-3xl">All Equipment</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="select select-sm w-40">
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
        <table className="table">
          <thead>
            <tr>
              <th>Equipment</th><th>Owner</th><th>Category</th>
              <th>Price</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((item) => (
              <tr key={item._id}>
                <td>
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />
                    <span className="font-semibold">{item.name}</span>
                  </div>
                </td>
                <td>
                  <p className="text-sm font-medium">{item.owner?.name}</p>
                  <p className="text-xs opacity-60">{item.owner?.email}</p>
                </td>
                <td>{item.category}</td>
                <td>${item.price} / {item.rentalType}</td>
                <td><StatusBadge status={item.status} /></td>
                <td>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setStatus(item._id, "approved")}
                      disabled={item.status === "approved"}
                      className="btn btn-xs btn-success"
                    >Approve</button>
                    <button
                      onClick={() => setStatus(item._id, "rejected")}
                      disabled={item.status === "rejected"}
                      className="btn btn-xs btn-warning"
                    >Reject</button>
                    <Link href={`/dashboard/edit-equipment/${item._id}`} className="btn btn-xs btn-info">Update</Link>
                    <button onClick={() => handleDelete(item._id)} className="btn btn-xs btn-error">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {shown.length === 0 && (
              <tr><td colSpan={6} className="py-10 text-center opacity-70">No equipment found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}