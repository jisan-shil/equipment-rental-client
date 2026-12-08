"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { api } from "@/lib/api";
import { fmtDate, money } from "@/lib/format";
import RequireAuth from "@/components/RequireAuth";
import Loader from "@/components/Loader";

function Inner() {
  const sessionId = useSearchParams().get("session_id");
  const [state, setState] = useState({ status: sessionId ? "loading" : "error", booking: null, message: "Missing payment session." });
  const called = useRef(false);

  useEffect(() => {
    if (!sessionId || called.current) return;
    called.current = true;
    api("/bookings/confirm", { method: "POST", body: { sessionId } })
      .then((booking) => setState({ status: "ok", booking }))
      .catch((e) => setState({ status: "error", booking: null, message: e.message }));
  }, [sessionId]);

  if (state.status === "loading") return <Loader />;

  if (state.status === "error") {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <FaTimesCircle className="mx-auto text-6xl text-error" />
        <h1 className="mt-4 text-3xl font-bold">Payment could not be confirmed</h1>
        <p className="mt-2 opacity-70">{state.message}</p>
        <Link href="/equipment" className="btn btn-primary mt-6">Back to equipment</Link>
      </div>
    );
  }

  const b = state.booking;
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <FaCheckCircle className="mx-auto text-6xl text-success" />
      <h1 className="mt-4 text-3xl font-bold">Payment successful</h1>
      <p className="mt-2 opacity-70">Your rental has been confirmed.</p>
      <div className="mt-8 space-y-2 rounded-box border border-base-300 bg-base-100 p-6 text-left text-sm">
        <p><b>Equipment:</b> {b.equipmentName}</p>
        <p><b>Rental period:</b> {fmtDate(b.startDate)} to {fmtDate(b.endDate)}</p>
        <p><b>Quantity:</b> {b.quantity}</p>
        <p><b>Amount paid:</b> {money(b.totalAmount)}</p>
        <p className="break-all"><b>Transaction ID:</b> {b.transactionId}</p>
      </div>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/dashboard/my-rentals" className="btn btn-primary">View My Rentals</Link>
        <Link href="/equipment" className="btn btn-outline">Browse more</Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <RequireAuth roles={["customer"]}>
      <Suspense fallback={<Loader />}>
        <Inner />
      </Suspense>
    </RequireAuth>
  );
}