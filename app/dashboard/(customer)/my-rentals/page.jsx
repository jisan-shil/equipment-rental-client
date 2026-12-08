"use client";

import { useState } from "react";
import { useApi } from "@/lib/useApi";
import { fmtDate, money } from "@/lib/format";
import Loader from "@/components/Loader";
import StatusBadge from "@/components/StatusBadge";

export default function MyRentalsPage() {
  const [page, setPage] = useState(1);
  const { data, loading, error } = useApi(`/bookings/my?page=${page}&limit=10`);

  if (loading) return <Loader />;
  if (error) return <div role="alert" className="alert alert-error">{error}</div>;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">My Rentals</h1>
      <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
        <table className="table">
          <thead>
            <tr>
              <th>Equipment Name</th><th>Start Date</th><th>End Date</th>
              <th>Booking Date</th><th>Total Amount</th><th>Payment</th><th>Booking Status</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((b) => (
              <tr key={b._id}>
                <td>
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.equipmentImage} alt={b.equipmentName} className="h-12 w-12 rounded-lg object-cover" />
                    <span className="font-semibold">{b.equipmentName}</span>
                  </div>
                </td>
                <td>{fmtDate(b.startDate)}</td>
                <td>{fmtDate(b.endDate)}</td>
                <td>{fmtDate(b.createdAt)}</td>
                <td>{money(b.totalAmount)}</td>
                <td><StatusBadge status={b.paymentStatus} /></td>
                <td><StatusBadge status={b.bookingStatus} /></td>
              </tr>
            ))}
            {data.items.length === 0 && (
              <tr><td colSpan={7} className="py-10 text-center opacity-70">You have no rentals yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {data.pages > 1 && (
        <div className="mt-6 flex justify-center">
          <div className="join">
            <button className="btn join-item" disabled={page === 1} onClick={() => setPage(page - 1)}>«</button>
            <button className="btn join-item no-animation">Page {page} of {data.pages}</button>
            <button className="btn join-item" disabled={page === data.pages} onClick={() => setPage(page + 1)}>»</button>
          </div>
        </div>
      )}
    </div>
  );
}