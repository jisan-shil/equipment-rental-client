"use client";

import { useApi } from "@/lib/useApi";
import { fmtDate, money } from "@/lib/format";
import Loader from "@/components/Loader";
import StatusBadge from "@/components/StatusBadge";

export default function EquipmentRentalsPage() {
  const { data: bookings, loading, error } = useApi("/bookings/owner");

  if (loading) return <Loader />;
  if (error) return <div role="alert" className="alert alert-error">{error}</div>;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">My Equipment Rental</h1>
      <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
        <table className="table">
          <thead>
            <tr>
              <th>Customer</th><th>Equipment</th><th>Rental Duration</th>
              <th>Qty</th><th>Amount</th><th>Payment</th><th>Booking Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id}>
                <td>
                  <p className="font-semibold">{b.customer.name}</p>
                  <p className="text-xs opacity-60">{b.customer.email}</p>
                  <p className="text-xs opacity-60">{b.contactNumber}</p>
                </td>
                <td>
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.equipmentImage} alt={b.equipmentName} className="h-12 w-12 rounded-lg object-cover" />
                    <span className="font-semibold">{b.equipmentName}</span>
                  </div>
                </td>
                <td className="whitespace-nowrap text-sm">{fmtDate(b.startDate)} - {fmtDate(b.endDate)}</td>
                <td>{b.quantity}</td>
                <td>{money(b.totalAmount)}</td>
                <td><StatusBadge status={b.paymentStatus} /></td>
                <td><StatusBadge status={b.bookingStatus} /></td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr><td colSpan={7} className="py-10 text-center opacity-70">No rentals for your equipment yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}