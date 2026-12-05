"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { api } from "@/lib/api";
import SectionHeading from "../SectionHeading";
import EquipmentCard, { EquipmentCardSkeleton } from "../EquipmentCard";

export default function FeaturedEquipment() {
  const [items, setItems] = useState(null);

  useEffect(() => {
    api("/equipment/featured", { auth: false })
      .then(setItems)
      .catch(() => setItems([]));
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <SectionHeading
        title="Featured Equipment"
        subtitle="Hand-picked, approved equipment that is ready to rent today."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items === null &&
          Array.from({ length: 6 }).map((_, i) => <EquipmentCardSkeleton key={i} />)}
        {items?.map((item, i) => (
          <motion.div
            key={item._id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            <EquipmentCard item={item} />
          </motion.div>
        ))}
      </div>
      {items?.length === 0 && (
        <p className="text-center opacity-70">No equipment has been listed yet. Check back soon.</p>
      )}
      <div className="mt-10 text-center">
        <Link href="/equipment" className="btn btn-primary btn-outline">
          View All Equipment
        </Link>
      </div>
    </section>
  );
}