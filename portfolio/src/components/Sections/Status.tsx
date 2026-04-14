"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Status() {
  return (
    <section id="status" style={{ padding: '6rem 4rem', textAlign: 'center' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card"
        style={{ padding: '4rem', display: 'inline-block', border: '1px solid var(--accent)' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#22c55e', animation: 'pulse 2s infinite' }} />
          <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: '700', color: '#22c55e' }}>Currently Open to Roles</span>
        </div>
        <h2 style={{ fontSize: '2.5rem', maxWidth: '800px', lineHeight: '1.2' }}>
          Seeking ML Engineer, Frontend Developer, or UI/UX roles where I can build <span className="grad-text">scalable, real-world products.</span>
        </h2>
      </motion.div>
      <style jsx>{`
        @keyframes pulse {
          0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); }
          70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(34, 197, 94, 0); }
          100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
        }
      `}</style>
    </section>
  );
}
