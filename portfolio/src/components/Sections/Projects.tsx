"use client";

import React from "react";
import SectionHeader from "../UI/SectionHeader";
import { motion } from "framer-motion";

interface Project {
  title: string;
  tagline: string;
  problem: string;
  approach: string;
  tech: string[];
  result: string;
  metrics: string[];
  impact: string;
  links: { github: string; demo: string };
}

const projects: Project[] = [
  {
    title: "WildShield-FL",
    tagline: "Privacy-preserving wildlife monitoring using federated learning",
    problem: "Centralized ML systems require data aggregation, creating privacy and scalability issues.",
    approach: "Implemented FedAvg aggregation across simulated clients and built a distributed training pipeline integrated with YOLO/CNN detections.",
    tech: ["Python", "PyTorch", "Federated Learning", "YOLOv8"],
    result: "Reduced dependency on centralized data by successfully simulating multi-client training.",
    metrics: ["Federated Learning", "Distributed Training"],
    impact: "Improves privacy and scalability in real-world wildlife monitoring systems.",
    links: { github: "#", demo: "#" }
  },
  {
    title: "Echoes of Instinct",
    tagline: "Classified bird behavior from raw audio using deep learning",
    problem: "Understanding animal behavior from legacy audio recordings is complex and data-heavy.",
    approach: "Converted audio to Mel-spectrograms via Librosa and built a custom TensorFlow classifier optimized with Adam and Cross-Entropy loss.",
    tech: ["TensorFlow", "Librosa", "Deep Learning", "Python"],
    result: "Achieved high classification performance within targeted bioacoustic ranges.",
    metrics: ["91% Accuracy"],
    impact: "Enables scalable bioacoustic monitoring for large-scale wildlife research.",
    links: { github: "#", demo: "#" }
  },
  {
    title: "Fraud Detection Pipeline",
    tagline: "Improved fraud detection using ML with imbalance handling",
    problem: "Financial fraud datasets are highly imbalanced (0.01% fraud), causing traditional models to fail.",
    approach: "Applied Random Forest ensembles with SMOTE-based synthetic minority oversampling to handle class imbalance.",
    tech: ["Scikit-learn", "SMOTE", "Random Forest", "Pandas"],
    result: "Significantly improved detection of rare fraud cases compared to baseline models.",
    metrics: ["82% Recall"],
    impact: "Helps reduce financial losses by accurately identifying subtle fraud patterns.",
    links: { github: "#", demo: "#" }
  },
  {
    title: "Elevate-Hub",
    tagline: "AI-powered inclusive learning system",
    problem: "Current e-learning platforms lack accessibility for differently-abled learners.",
    approach: "Integrated custom OCR and real-time speech-to-text systems within an accessibility-first UX architecture.",
    tech: ["React", "OCR Engine", "Speech API", "UI/UX"],
    result: "Created a bridge between standard content and accessible delivery formats.",
    metrics: ["Inclusion-Focused"],
    impact: "Improves digital literacy access for learners with diverse accessibility needs.",
    links: { github: "#", demo: "#" }
  },
  {
    title: "AgriSense IoT",
    tagline: "Smart irrigation using IoT and real-time monitoring",
    problem: "Inefficient water usage in traditional agricultural irrigation systems leads to waste.",
    approach: "Developed an IoT sensing node using ESP8266 and integrated it with real-time cloud tracking & mobile controls.",
    tech: ["IOT (ESP8266)", "Embedded C++", "Firebase", "Real-time Data"],
    result: "Delivered a full-stack IoT solution for precision moisture management.",
    metrics: ["Real-time Control"],
    impact: "Optimizes water usage and improves overall agricultural efficiency.",
    links: { github: "#", demo: "#" }
  }
];

export default function Projects() {
  return (
    <section id="projects">
      <SectionHeader 
        label="Featured Projects" 
        title={<>Impact-driven <span className="grad-text">systems.</span></>}
        subtitle="I build end-to-end ML solutions focused on solving real-world constraints."
      />
      
      <div 
        className="projects-grid responsive-grid-1"
        style={{ gap: '2.5rem' }}
      >
        {projects.map((proj, i) => (
          <motion.div 
            key={proj.title}
            className="glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: i * 0.1 }}
            style={{ 
              padding: '2.5rem', 
              position: 'relative', 
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>{proj.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: '600' }}>{proj.tagline}</p>
                </div>
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', fontSize: '0.65rem', letterSpacing: '0.1em', marginBottom: '0.4rem' }}>Problem</p>
                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>{proj.problem}</p>
              </div>
              
              <div style={{ marginBottom: '2rem' }}>
                <p style={{ color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', fontSize: '0.65rem', letterSpacing: '0.1em', marginBottom: '0.4rem' }}>Approach</p>
                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>{proj.approach}</p>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                {proj.tech.map(t => <span key={t} className="badge" style={{ fontSize: '0.65rem' }}>{t}</span>)}
              </div>
            </div>

            <div>
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', gap: '2rem' }}>
                  {proj.metrics.map(m => (
                    <div key={m}>
                      <div className="metric-highlight" style={{ fontSize: '1.4rem', color: 'var(--accent)' }}>{m}</div>
                      <div style={{ fontSize: '0.6rem', textTransform: 'uppercase', opacity: 0.5 }}>Outcome</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href={proj.links.github} className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.2rem', borderRadius: '0.4rem', textDecoration: 'none', color: '#fff', border: '1px solid var(--border)', fontSize: '0.8rem' }}>
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
