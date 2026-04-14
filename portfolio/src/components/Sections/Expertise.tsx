"use client";

import React from "react";
import SectionHeader from "../UI/SectionHeader";
import { motion } from "framer-motion";

const expertiseData = [
  {
    title: "Federated Learning Systems",
    desc: "Architecting decentralized training pipelines and secure model aggregation strategies for edge-device ecosystems.",
    icon: "🌐"
  },
  {
    title: "Audio Classification Models",
    desc: "Developing high-fidelity spectrogram-based deep learning systems for bioacoustic and behavior analysis.",
    icon: "🔊"
  },
  {
    title: "ML Pipelines & Evaluation",
    desc: "Building robust workflows for training, validation, and performance tuning to ensure reliable real-world inference.",
    icon: "⚙️"
  },
  {
    title: "Applied AI Systems",
    desc: "Bridging the gap between theoretical research and practical deployment, focusing on usability and system-level design.",
    icon: "🚀"
  }
];

export default function Expertise() {
  return (
    <section id="expertise">
      <SectionHeader 
        label="Expertise" 
        title={<>Depth over <span className="grad-text">keywords.</span></>}
        subtitle="I focus on the core engineering challenges of building production-grade AI."
      />

      <div className="responsive-grid-1" style={{ gap: '1.5rem' }}>
        {expertiseData.map((item, i) => (
          <motion.div
            key={item.title}
            className="glass-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            style={{ padding: '2.5rem' }}
          >
            <div style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>{item.icon}</div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{item.title}</h3>
            <p style={{ fontSize: '0.95rem' }}>{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
