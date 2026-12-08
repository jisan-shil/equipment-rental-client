"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { calcTotal } from "@/lib/pricing";
import { money } from "@/lib/format";
import { UNIT } from "@/lib/constants";

const todayLocal = () =>
  new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);

export default function BookingModal({ item, open, onClose }) {
  const [form, setForm] = useState({
    startDate: "",
    endDate: "",
    quantity: 1,
    contactNumber: "",
    deliveryAddress: "",
    notes: "",
  });
  const [available, setAvailable] = useState(null);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const qty = Number(form.quantity) || 0;
  const summary = calcTotal(item.price, item.rentalType, form.startDate, form.endDate, Math.max(qty, 0));
  const validDates = form.startDate && form.endDate && form.endDate >= form.startDate;

  // check availability for the selected dates
  useEffect(() => {
    if (!open || !validDates) return;
    let cancelled = false;
    api(`/bookings/availability?equipmentId=${item._id}&startDate=${form.startDate}&endDate=${form.endDate}`)
      .then((d) => !cancelled && setAvailable(d.available))
      .catch(() => !cancelled && setAvailable(null));
    return () => {
      cancelled = true;
    };
  }, [open, validDates, form.startDate, form.endDate, item._id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validDates) return toast.error("End date must be on or after the start date");
    if (qty < 1) return toast.error("Quantity must be at least 1");
    if (available !== null && qty > available) {
      return toast.error(
        available > 0
          ? `Only ${available} unit(s) available for these dates`
          : "Not available for these dates"
      );
    }
    setLoading(true);
    try {
      const { url } = await api("/bookings/checkout", {
        method: "POST",
        body: { equipmentId: item._id, ...form, quantity: qty },
      });
      window.location.href = url; // Stripe Checkout
    } catch (err) {
      toast.error(err.message);
      setLoading(false);
    }
  };

  return (
    <div className={`modal ${open ? "modal-open" : ""}`}>
      <div className="modal-box max-w-2xl">
        <h3 className="text-xl font-bold">Book {item.name}</h3>
        <p className="mt-1 text-sm opacity-70">
          ${item.price} per {UNIT[item.rentalType]} ({item.rentalType} rental)
        </p>

        <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Rental Start Date</span>
            <input type="date" required min={todayLocal()} value={form.startDate}
              onChange={(e) => set("startDate", e.target.value)} className="input w-full" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Rental End Date</span>
            <input type="date" required min={form.startDate || todayLocal()} value={form.endDate}
              onChange={(e) => set("endDate", e.target.value)} className="input w-full" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Required Quantity</span>
            <input type="number" required min="1" max={item.quantity} value={form.quantity}
              onChange={(e) => set("quantity", e.target.value)} className="input w-full" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Contact Number</span>
            <input required value={form.contactNumber} placeholder="+880..."
              onChange={(e) => set("contactNumber", e.target.value)} className="input w-full" />
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-1 block text-sm font-medium">Delivery Address</span>
            <input required value={form.deliveryAddress}
              onChange={(e) => set("deliveryAddress", e.target.value)} className="input w-full" />
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-1 block text-sm font-medium">Additional Notes</span>
            <textarea rows={3} value={form.notes}
              onChange={(e) => set("notes", e.target.value)} className="textarea w-full" />
          </label>

          <div className="rounded-lg bg-base-200 p-4 text-sm sm:col-span-2">
            {summary && qty > 0 ? (
              <>
                <p>
                  {summary.days} day(s) = {summary.units} {UNIT[item.rentalType]}(s) x {qty} item(s)
                </p>
                <p className="mt-1 text-lg font-bold">Total: {money(summary.total)}</p>
              </>
            ) : (
              <p className="opacity-70">Select dates and quantity to see the total.</p>
            )}
            {validDates && available !== null && (
              <p className={`mt-1 ${available > 0 ? "text-success" : "text-error"}`}>
                {available > 0 ? `${available} unit(s) available for these dates` : "Not available for these dates"}
              </p>
            )}
          </div>

          <div className="modal-action sm:col-span-2">
            <button type="button" onClick={onClose} className="btn">Cancel</button>
            <button disabled={loading} className="btn btn-primary">
              {loading ? <span className="loading loading-spinner" /> : "Confirm and Pay"}
            </button>
          </div>
        </form>
      </div>
      <div className="modal-backdrop" onClick={onClose} />
    </div>
  );
}