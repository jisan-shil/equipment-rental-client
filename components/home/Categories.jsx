"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CATEGORIES } from "@/lib/constants";
import SectionHeading from "../SectionHeading";

export default function Categories() {
  return (
    <section className="bg-base-200 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          title="Popular Categories"
          subtitle="Find what you need faster by browsing the most rented categories."
        />
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map(({ name, icon: Icon }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileHover={{ y: -6 }}
            >
              <Link
                href={`/equipment?category=${encodeURIComponent(name)}`}
                className="flex h-full flex-col items-center gap-4 rounded-box border border-base-300 bg-base-100 p-6 text-center shadow-sm transition hover:border-primary"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-2xl text-primary">
                  <Icon />
                </span>
                <span className="text-sm font-semibold">{name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}