import Link from "next/link";
import { FaTimesCircle } from "react-icons/fa";

export const metadata = { title: "Payment Cancelled" };

export default function PaymentCancelPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <FaTimesCircle className="mx-auto text-6xl text-warning" />
      <h1 className="mt-4 text-3xl font-bold">Payment cancelled</h1>
      <p className="mt-2 opacity-70">No money was charged. You can try booking again any time.</p>
      <Link href="/equipment" className="btn btn-primary mt-6">Back to equipment</Link>
    </div>
  );
}