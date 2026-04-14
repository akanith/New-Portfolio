"use client";

import React from "react";
import SectionHeader from "../UI/SectionHeader";
import { motion } from "framer-motion";
import { 
  Brain, Cpu, Network, Workflow, 
  Database, BarChart3, DatabaseZap, SearchCode,
  Layout, Code2, FileCode2, Palette,
  Terminal, Github, Database as DbIcon, Figma
} from "lucide-react";

const skillCategories = [
  {
    title: "ML & AI",
    skills: [
      { name: "TensorFlow", icon: Brain, detail: "Deep learning & production ML" },
      { name: "PyTorch", icon: Cpu, detail: "Research-grade model dev" },
      { name: "CNN", icon: Network, detail: "Vision & spatial processing" },
      { name: "Federated Learning", icon: Workflow, detail: "Edge-based privacy AI" }
    ]
  },
  {
    title: "Data",
    skills: [
      { name: "Pandas", icon: Database, detail: "Complex data manipulation" },
      { name: "NumPy", icon: BarChart3, detail: "Vectorized numerical ops" },
      { name: "Scikit-learn", icon: DatabaseZap, detail: "Predictive analytics & stats" },
      { name: "SMOTE", icon: SearchCode, detail: "Class-imbalance resolution" }
    ]
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: Layout, detail: "Scalable UI architectures" },
      { name: "JavaScript", icon: Code2, detail: "Robust frontend logic" },
      { name: "HTML", icon: FileCode2, detail: "Semantic document structure" },
      { name: "CSS", icon: Palette, detail: "Modern, high-end styling" }
    ]
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: Terminal, detail: "Version control workflows" },
      { name: "GitHub", icon: Github, detail: "Collaborative CI/CD" },
      { name: "MySQL", icon: DbIcon, detail: "Relational data persistence" },
      { name: "Figma", icon: Figma, detail: "Design to dev handoff" }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills">
      <SectionHeader 
        label="Technical Stack" 
        title={<>Core <span className="grad-text">Capabilities.</span></>}
        subtitle="A visual breakdown of the engineering tools used to build production AI systems."
      />
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
        {skillCategories.map((category, idx) => (
          <div key={category.title}>
            <h3 style={{ 
              fontSize: '0.9rem', 
              textTransform: 'uppercase', 
              letterSpacing: '0.2em', 
              color: 'var(--accent)', 
              marginBottom: '2rem',
              fontWeight: 700 
            }}>
              {category.title}
            </h3>
            
            <div 
              className="responsive-grid-2"
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
                gap: '1rem' 
              }}
            >
              {category.skills.map((skill, sIdx) => (
                <motion.div
                  key={skill.name}
                  className="glass-card"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  viewport={{ once: true }}
                  transition={{ delay: sIdx * 0.05 }}
                  style={{ 
                    padding: '1.2rem', 
                    display: 'flex', 
                    flexDirection: 'column',
                    alignItems: 'center', 
                    textAlign: 'center',
                    gap: '1rem',
                    cursor: 'default'
                  }}
                >
                  <div style={{ 
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '0.6rem', 
                    background: 'rgba(255,255,255,0.04)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'var(--accent)',
                    flexShrink: 0
                  }}>
                    <skill.icon size={20} strokeWidth={1.5} />
                  </div>
                  
                  <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#fff', marginBottom: '0.2rem' }}>{skill.name}</h4>
                    <p style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', fontWeight: 400, display: 'block' }}>{skill.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
