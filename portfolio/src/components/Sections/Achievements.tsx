"use client";

import React from "react";
import SectionHeader from "../UI/SectionHeader";
import { motion } from "framer-motion";

const achievements = [
  { rank: "1st Prize", event: "CEEATECH", metric: "National Technical Symposium" },
  { rank: "1st Prize", event: "OMNITRIX", metric: "Inter-collegiate Tech Hack" },
  { rank: "1st Prize", event: "TECHCRUZ", metric: "National Project Competition" }
];

export default function Achievements() {
  return (
    <section id="achievements">
      <SectionHeader 
        label="Achievements" 
        title={<>Consistently <span className="grad-text">High-Ranked.</span></>}
        subtitle="Validation of technical excellence through competitive performance."
      />
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
        {achievements.map((item, i) => (
          <motion.div
            key={item.event}
            className="glass-card"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            style={{ padding: '2.5rem', textAlign: 'center' }}
          >
            <div className="grad-text" style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>{item.rank}</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{item.event}</h3>
            <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.5 }}>{item.metric}</p>
          </motion.div>
        ))}
      </div>

      <div className="glass-card" style={{ padding: '2rem 3rem', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Hackathon Track Record</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)' }}>Consistently ranked in top positions across 10+ national-level hackathons and technical competitions, demonstrating rapid prototyping and problem-solving skills under pressure.</p>
        </div>
        <div className="badge" style={{ fontSize: '1rem', padding: '0.6rem 1.2rem' }}>10+ National Wins</div>
      </div>
    </section>
  );
}
