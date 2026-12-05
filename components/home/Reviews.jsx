"use client";

import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import SectionHeading from "../SectionHeading";

const reviews = [
  { name: "Rahim Uddin", role: "Site Contractor", rating: 5, comment: "Rented a concrete mixer for two weeks. Booking and payment took five minutes and the owner delivered on time." },
  { name: "Nusrat Jahan", role: "Wedding Photographer", rating: 5, comment: "I got a full lens kit for a weekend shoot at a fraction of the buying price. The equipment was in great condition." },
  { name: "Tanvir Ahmed", role: "Farm Owner", rating: 4, comment: "A tractor for the harvest season without the maintenance headache. Weekly pricing made it easy to plan the cost." },
  { name: "Sadia Rahman", role: "Event Organizer", rating: 5, comment: "Sound system and lighting for our annual event, all from one platform. Clear pricing and quick confirmation." },
];

export default function Reviews() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeading
        title="What Our Customers Say"
        subtitle="Real feedback from people who rented through GearHive."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reviews.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            className="flex h-full flex-col rounded-box border border-base-300 bg-base-100 p-6 shadow-sm"
          >
            <div className="mb-3 flex gap-1 text-warning">
              {Array.from({ length: 5 }).map((_, s) => (
                <FaStar key={s} className={s < r.rating ? "" : "opacity-25"} />
              ))}
            </div>
            <p className="flex-1 text-sm leading-relaxed opacity-80">“{r.comment}”</p>
            <div className="mt-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-primary font-bold text-primary-content">
                {r.name[0]}
              </span>
              <div>
                <p className="text-sm font-semibold">{r.name}</p>
                <p className="text-xs opacity-60">{r.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}