"use client";

import toast from "react-hot-toast";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

export default function ContactPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Thank you! We will get back to you soon.");
    e.currentTarget.reset();
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold md:text-4xl">Contact Us</h1>
        <p className="mt-3 opacity-70">Questions about a rental or your listing? Send us a message.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-5">
        <div className="space-y-5 md:col-span-2">
          {[
            { icon: FaMapMarkerAlt, label: "Chattogram, Bangladesh" },
            { icon: FaEnvelope, label: "support@gearhive.com" },
            { icon: FaPhoneAlt, label: "+880 1700 000000" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-4 rounded-box border border-base-300 bg-base-100 p-5">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-primary text-primary-content">
                <Icon />
              </span>
              <span className="text-sm font-medium">{label}</span>
            </div>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 rounded-box border border-base-300 bg-base-100 p-6 md:col-span-3">
          <input required placeholder="Your name" className="input w-full" />
          <input required type="email" placeholder="Your email" className="input w-full" />
          <textarea required rows={5} placeholder="Your message" className="textarea w-full" />
          <button className="btn btn-primary w-full">Send message</button>
        </form>
      </div>
    </div>
  );
}