"use client";

import React from "react";
import { motion } from "framer-motion";

import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="responsive-flex" style={{ 
      gap: '4rem',
      minHeight: '100vh',
      paddingBottom: '2rem'
    }}>
      {/* Dark overlay for text readability */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to right, rgba(10,10,15,0.8), transparent)', zIndex: -1 }} />

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ flex: '1', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
      >
        {/* 1. Primary Name Heading (Big) */}
        <h1 className="syne" style={{ marginBottom: '0.2rem', letterSpacing: '-0.02em' }}>
          A.K. <span className="grad-text">ANITH</span>
        </h1>
        
        {/* Subtle Role Line */}
        <p style={{ 
          fontSize: '0.75rem', 
          textTransform: 'uppercase', 
          letterSpacing: '0.2em', 
          color: 'rgba(255,255,255,0.4)',
          marginBottom: '1.2rem',
          fontWeight: 600
        }}>
          ML Engineer | Frontend Developer | UI/UX Designer
        </p>

        {/* 2. Mission Statement (Smaller) */}
        <div style={{ marginBottom: '2rem', textAlign: 'left' }}>
          <h2 style={{ 
            fontWeight: '600', 
            color: 'rgba(255,255,255,0.85)', 
            lineHeight: '1.4',
            maxWidth: '600px'
          }}>
            ML Engineer building real-world AI systems<br />
            with strong frontend and UI/UX expertise.
          </h2>
        </div>
        
        {/* 3. Supporting Paragraph */}
        <p style={{ maxWidth: '600px', marginBottom: '1.2rem', textAlign: 'left', opacity: 0.75 }}>
          I design and deploy intelligent systems — from federated learning pipelines to 
          deep learning models — focused on real-world performance, not just experiments.
        </p>
        
        {/* 4. Specialization Highlight */}
        <p style={{ fontSize: '0.95rem', color: 'var(--accent)', fontWeight: '600', marginBottom: '2.5rem', textAlign: 'left', letterSpacing: '0.01em' }}>
          Specialized in ML systems, not just models.
        </p>

        {/* 5. CTA + Metrics Grouping */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', alignItems: 'flex-start', width: '100%' }}>
          <div className="mobile-stack" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button 
              className="btn-primary" 
              style={{ 
                height: '52px', padding: '0 2.5rem', borderRadius: '0.5rem', background: '#fff', color: '#000', 
                border: 'none', fontWeight: '700', cursor: 'pointer', fontSize: '0.95rem'
              }}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects
            </button>
            <a 
              href="/Anith_Resume.pdf" 
              download 
              style={{ textDecoration: 'none' }}
            >
              <button 
                className="btn-outline"
                style={{ 
                  height: '52px', padding: '0 2.5rem', borderRadius: '0.5rem', background: 'transparent', color: '#fff', 
                  border: '1px solid var(--border)', fontWeight: '600', cursor: 'pointer', fontSize: '0.95rem'
                }}
              >
                Download Resume
              </button>
            </a>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', 
            gap: '2rem', 
            borderTop: '1px solid var(--border)', 
            paddingTop: '2rem',
            width: '100%'
          }}>
            <div>
              <div className="metric-highlight" style={{ fontSize: '1.4rem' }}>7+</div>
              <div style={{ fontSize: '0.6rem', textTransform: 'uppercase', opacity: 0.5 }}>Projects Built</div>
            </div>
            <div>
              <div className="metric-highlight" style={{ fontSize: '1.4rem' }}>10+</div>
              <div style={{ fontSize: '0.6rem', textTransform: 'uppercase', opacity: 0.5 }}>Hackathon Wins</div>
            </div>
            <div>
              <div className="metric-highlight" style={{ fontSize: '1.4rem' }}>91%</div>
              <div style={{ fontSize: '0.6rem', textTransform: 'uppercase', opacity: 0.5 }}>Model Accuracy</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3D Image Section - Moved to bottom for mobile flow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{ 
          flex: '0.8', 
          width: '100%',
          maxWidth: '400px',
          position: 'relative', 
          aspectRatio: '1', 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          perspective: '1200px',
          transformStyle: 'preserve-3d',
          margin: '0 auto'
        }}
      >
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{ position: 'relative', width: '90%', height: '90%' }}
        >
          {/* Back Glow */}
          <div style={{ 
            position: 'absolute', top: '10%', left: '10%', width: '80%', height: '80%', 
            background: 'linear-gradient(135deg, var(--c4), var(--c5))', 
            filter: 'blur(80px)', opacity: 0.4, zIndex: 0 
          }} />
          
          <div style={{ 
            position: 'relative', 
            width: '100%', 
            height: '100%', 
            zIndex: 1,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center'
          }}>
            <Image 
              src="/profile_confirmed.png" 
              alt="Anith A.K." 
              width={500}
              height={700}
              style={{ 
                width: 'auto', 
                height: '100%', 
                objectFit: 'contain',
                filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))'
              }}
              priority
            />
          </div>

          {/* Floating Accent */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ 
              position: 'absolute', bottom: '-5%', right: '-5%', width: '100px', height: '100px', 
              border: '2px dashed var(--accent)', borderRadius: '50%', opacity: 0.2, zIndex: 2 
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
