"use client";

import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { fmtDate, money } from "@/lib/format";
import Loader from "@/components/Loader";
import StatusBadge from "@/components/StatusBadge";

export default function AllRentalsPage() {
  const { data: bookings, loading, error, reload } = useApi("/bookings/admin");

  const setStatus = async (id, status) => {
    try {
      await api(`/bookings/${id}/status`, { method: "PATCH", body: { status } });
      toast.success("Booking status updated");
      reload();
    } catch (e) {
      toast.error(e.message);
    }
  };

  if (loading) return <Loader />;
  if (error) return <div role="alert" className="alert alert-error">{error}</div>;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">All Rentals</h1>
      <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
        <table className="table">
          <thead>
            <tr>
              <th>Customer</th><th>Owner</th><th>Equipment</th><th>Rental Duration</th>
              <th>Amount</th><th>Payment</th><th>Booking Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id}>
                <td>
                  <p className="font-semibold">{b.customer.name}</p>
                  <p className="text-xs opacity-60">{b.customer.email}</p>
                </td>
                <td>
                  <p className="font-semibold">{b.ownerName}</p>
                  <p className="text-xs opacity-60">{b.ownerEmail}</p>
                </td>
                <td className="font-semibold">{b.equipmentName}</td>
                <td className="whitespace-nowrap text-sm">{fmtDate(b.startDate)} - {fmtDate(b.endDate)}</td>
                <td>{money(b.totalAmount)}</td>
                <td><StatusBadge status={b.paymentStatus} /></td>
                <td>
                  <select
                    value={b.bookingStatus}
                    onChange={(e) => setStatus(b._id, e.target.value)}
                    className="select select-sm w-36 capitalize"
                  >
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr><td colSpan={7} className="py-10 text-center opacity-70">No rentals yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}