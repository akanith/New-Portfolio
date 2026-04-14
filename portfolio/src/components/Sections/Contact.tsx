"use client";

import React from "react";
import SectionHeader from "../UI/SectionHeader";
import { motion } from "framer-motion";

import { Mail, Github, Linkedin, Copy, ExternalLink, Check } from "lucide-react";

export default function Contact() {
  const [copied, setCopied] = React.useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("akanith1105@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact">
      <div className="responsive-flex" style={{ gap: '4rem', alignItems: 'center' }}>
        {/* Left Side: Messaging */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ width: '100%' }}
        >
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '0.6rem', 
            padding: '0.5rem 1rem', 
            background: 'rgba(34, 197, 94, 0.1)', 
            borderRadius: '2rem',
            border: '1px solid rgba(34, 197, 94, 0.2)',
            marginBottom: '2rem'
          }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', animation: 'pulse 2s infinite' }} />
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#22c55e', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Available for ML Engineer roles
            </span>
          </div>

          <h2 className="syne" style={{ marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Let’s build something <span className="grad-text">impactful.</span>
          </h2>
          
          <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '2rem' }}>
            I build real-world AI systems and user-focused products. Open to ML Engineer, Frontend Developer, and UI/UX opportunities.
          </p>
        </motion.div>

        {/* Right Side: Interactive Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', width: '100%' }}>
          {/* Email Card (Copyable) */}
          <motion.div
            onClick={copyEmail}
            whileHover={{ scale: 1.02, x: 10 }}
            className="glass-card"
            style={{ 
              padding: '1.5rem 2rem', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between', 
              cursor: 'pointer',
              border: copied ? '1px solid #22c55e' : '1px solid var(--border)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ color: 'var(--accent)' }}><Mail size={24} /></div>
              <div>
                <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', opacity: 0.4, letterSpacing: '0.05em' }}>Email</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 500 }}>akanith1105@gmail.com</p>
              </div>
            </div>
            <div style={{ opacity: 0.4 }}>
              {copied ? <Check size={20} color="#22c55e" /> : <Copy size={20} />}
            </div>
          </motion.div>

          {/* GitHub Card */}
          <a href="https://github.com/akanith" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
            <motion.div
              whileHover={{ scale: 1.02, x: 10 }}
              className="glass-card"
              style={{ padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ color: 'var(--accent)' }}><Github size={24} /></div>
                <div>
                  <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', opacity: 0.4, letterSpacing: '0.05em' }}>GitHub</p>
                  <p style={{ fontSize: '1.1rem', fontWeight: 500 }}>github.com/akanith</p>
                </div>
              </div>
              <ExternalLink size={20} style={{ opacity: 0.4 }} />
            </motion.div>
          </a>

          {/* LinkedIn Card */}
          <a href="https://www.linkedin.com/in/a-k-anith-734b1b256" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
            <motion.div
              whileHover={{ scale: 1.02, x: 10 }}
              className="glass-card"
              style={{ padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ color: 'var(--accent)' }}><Linkedin size={24} /></div>
                <div>
                  <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', opacity: 0.4, letterSpacing: '0.05em' }}>LinkedIn</p>
                  <p style={{ fontSize: '1.1rem', fontWeight: 500 }}>linkdin.com/in/a-k-anith</p>
                </div>
              </div>
              <ExternalLink size={20} style={{ opacity: 0.4 }} />
            </motion.div>
          </a>

          <a href="mailto:akanith1105@gmail.com" style={{ textDecoration: 'none', marginTop: '1rem' }}>
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: '#fff', color: '#000' }}
              whileTap={{ scale: 0.98 }}
              style={{ 
                width: '100%', 
                padding: '1.2rem', 
                borderRadius: '0.8rem', 
                background: 'transparent', 
                border: '1px solid #fff', 
                color: '#fff', 
                fontSize: '1rem', 
                fontWeight: 700, 
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              Start a Conversation
            </motion.button>
          </a>
        </div>
      </div>
    </section>
  );
}
