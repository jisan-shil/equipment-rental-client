"use client";

import { motion } from "framer-motion";
import { FaSearch, FaCalendarCheck, FaCreditCard, FaBoxOpen } from "react-icons/fa";
import SectionHeading from "../SectionHeading";

const steps = [
  { icon: FaSearch, title: "Search", text: "Filter by category, price, location and availability." },
  { icon: FaCalendarCheck, title: "Book", text: "Pick your dates and quantity, we check availability instantly." },
  { icon: FaCreditCard, title: "Pay securely", text: "Complete the payment through Stripe Checkout." },
  { icon: FaBoxOpen, title: "Receive and return", text: "Get the equipment delivered and return it when the period ends." },
];

export default function HowItWorks() {
  return (
    <section className="bg-base-200 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          title="How It Works"
          subtitle="Renting equipment takes four simple steps."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="relative rounded-box border border-base-300 bg-base-100 p-6 text-center shadow-sm"
            >
              <span className="absolute -top-4 left-1/2 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full bg-primary text-sm font-bold text-primary-content">
                {i + 1}
              </span>
              <span className="mx-auto mt-3 mb-4 grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-2xl text-primary">
                <Icon />
              </span>
              <h3 className="mb-2 text-lg font-bold">{title}</h3>
              <p className="text-sm opacity-70">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}