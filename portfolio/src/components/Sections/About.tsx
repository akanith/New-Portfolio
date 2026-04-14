"use client";

import React from "react";
import SectionHeader from "../UI/SectionHeader";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about">
      <SectionHeader 
        label="01 — About" 
        title={<>Hello — I design<br/>for <span className="grad-text">people.</span></>}
        subtitle="Final year CSE (AI/ML) student at KARE, passionate about bridging the gap between powerful ML systems and beautiful user experiences."
      />
      
      <div className="about-grid">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.8, fontSize: "0.95rem", marginBottom: "1.5rem" }}>
            I'm a UI/UX designer and frontend developer with hands-on experience at Flutterflirt, Bengaluru, where I designed production interfaces for healthcare, retail and consumer applications.
          </p>
          <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.8, fontSize: "0.95rem" }}>
            I've built AI-powered e-learning (Elevate-Hub), IoT smart farming (AgriSense), federated learning systems, and conservation-focused ML. I enjoy fast prototyping and hackathons.
          </p>
        </motion.div>
        
        <div className="about-cards-grid">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="about-card">
            <h3>🎓 Education</h3><p>B.Tech CSE (AI/ML) at KARE · 2022–2026 · CGPA 7.86</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="about-card">
            <h3>💼 Experience</h3><p>UI/UX Designer at Flutterflirt, Bengaluru · Dec 2025 – Feb 2026</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="about-card">
            <h3>🎯 Focus</h3><p>Accessible UX · Frontend Engineering · ML Systems</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="about-card">
            <h3>📍 Location</h3><p>Coimbatore, Tamil Nadu, India</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
