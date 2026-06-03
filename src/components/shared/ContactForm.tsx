"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-sm bg-mc-green/10 p-8 text-center text-mc-green"
      >
        <p className="font-semibold">Thank you! Your message has been sent.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <input
          type="text"
          placeholder="Your Name *"
          required
          className="w-full border border-surface-section bg-white px-4 py-3 text-sm outline-none transition focus:border-mc-blue"
        />
        <input
          type="email"
          placeholder="Your Email *"
          required
          className="w-full border border-surface-section bg-white px-4 py-3 text-sm outline-none transition focus:border-mc-blue"
        />
      </div>
      <input
        type="text"
        placeholder="Subject"
        className="w-full border border-surface-section bg-white px-4 py-3 text-sm outline-none transition focus:border-mc-blue"
      />
      <textarea
        placeholder="Your Message *"
        required
        rows={6}
        className="w-full resize-none border border-surface-section bg-white px-4 py-3 text-sm outline-none transition focus:border-mc-blue"
      />
      <button type="submit" className="mc-btn w-full md:w-auto">
        Send Message
      </button>
    </form>
  );
}
