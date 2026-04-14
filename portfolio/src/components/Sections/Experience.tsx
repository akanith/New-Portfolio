"use client";

import React from "react";
import SectionHeader from "../UI/SectionHeader";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience">
      <SectionHeader 
        label="Experience" 
        title={<>Deployment & <span className="grad-text">Impact.</span></>}
        subtitle="Bridging the gap between design requirements and technical delivery."
      />
      
      <div className="glass-card" style={{ padding: '3.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>Flutterflirt</h3>
            <p style={{ color: 'var(--accent)', fontWeight: '600', fontSize: '0.9rem' }}>UI/UX Designer</p>
          </div>
          <div className="badge">Project-based Role</div>
        </div>
        
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', listStyle: 'none' }}>
          <li style={{ display: 'flex', gap: '1rem' }}>
            <span style={{ color: 'var(--accent)' }}>▶</span>
            <p style={{ color: 'rgba(255,255,255,0.9)' }}>Delivered production-ready UI systems for healthcare ERP and POS applications used in real environments.</p>
          </li>
          <li style={{ display: 'flex', gap: '1rem' }}>
            <span style={{ color: 'var(--accent)' }}>▶</span>
            <p style={{ color: 'rgba(255,255,255,0.9)' }}>Improved usability and visual consistency across high-complexity administrative dashboards.</p>
          </li>
          <li style={{ display: 'flex', gap: '1rem' }}>
            <span style={{ color: 'var(--accent)' }}>▶</span>
            <p style={{ color: 'rgba(255,255,255,0.9)' }}>Collaborated directly with engineering teams to ensure pixel-perfect and scalable real-world deployment.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
