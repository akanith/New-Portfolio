"use client";

import React from "react";
import SectionHeader from "../UI/SectionHeader";
import { motion } from "framer-motion";

export default function HowIThink() {
  return (
    <section id="how-i-think">
      <SectionHeader 
        label="Philosophy" 
        title={<>How I <span className="grad-text">Think.</span></>}
        subtitle="Moving from theoretical models to deployable systems."
      />
      
      <div className="glass-card" style={{ padding: 'clamp(1.5rem, 5vw, 4rem)', maxWidth: '900px', margin: '0 auto' }}>
        <p style={{ fontSize: '1.75rem', color: 'white', lineHeight: '1.4', marginBottom: '2.5rem', fontWeight: '500' }}>
          "I focus on building machine learning systems that work in real-world conditions — not just achieving high accuracy in controlled environments."
        </p>
        <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)', lineHeight: '1.8' }}>
          Technical excellence in ML isn't just about the model architecture. It's about the data pipelines, the deployment constraints, and the end-user impact. 
          My approach combines model performance, system design, and usability to create practical, deployable solutions that solve actual business or research problems.
        </p>
      </div>
    </section>
  );
}
