"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

const points = ["Verified owners", "Secure Stripe payments", "Flexible rental periods"];

export default function Banner() {
  return (
    <section className="relative overflow-hidden bg-neutral text-neutral-content">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: "url(/hero.jpg)" }}
      />
      <div className="absolute inset-0 bg-linear-to-r from-neutral via-neutral/85 to-neutral/30" />

      <div className="relative mx-auto max-w-7xl px-4 py-24 md:py-36">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="badge badge-primary mb-5 px-3 py-3">Equipment rental marketplace</span>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            Rent the right equipment, exactly when you need it
          </h1>
          <p className="mt-5 text-lg opacity-80">
            Browse construction machinery, cameras, vehicles and event gear from
            trusted owners. Book online, pay securely and get to work.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/equipment" className="btn btn-primary btn-lg">
              Browse Equipment
            </Link>
            <Link href="/register" className="btn btn-outline btn-lg border-white/40 text-white hover:bg-white hover:text-black">
              List Your Equipment
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <FaCheckCircle className="text-primary" /> {p}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}