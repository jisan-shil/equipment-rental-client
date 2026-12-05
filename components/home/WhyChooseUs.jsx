"use client";

import { motion } from "framer-motion";
import { FaTag, FaUserCheck, FaCalendarAlt, FaLock } from "react-icons/fa";
import SectionHeading from "../SectionHeading";

const items = [
  { icon: FaTag, title: "Affordable Rental Prices", text: "Rent only for the days you need and skip the cost of buying expensive equipment." },
  { icon: FaUserCheck, title: "Verified Equipment Owners", text: "Every listing is reviewed and approved by our admin team before it goes live." },
  { icon: FaCalendarAlt, title: "Flexible Rental Periods", text: "Choose daily, weekly or monthly rentals that fit the length of your project." },
  { icon: FaLock, title: "Secure Payments", text: "Pay with Stripe Checkout. Your card details never touch our servers." },
];

export default function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeading
        title="Why Choose GearHive"
        subtitle="A transparent rental experience built for both customers and owners."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            className="rounded-box border border-base-300 bg-base-100 p-6 shadow-sm"
          >
            <span className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-primary text-xl text-primary-content">
              <Icon />
            </span>
            <h3 className="mb-2 text-lg font-bold">{title}</h3>
            <p className="text-sm leading-relaxed opacity-70">{text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}