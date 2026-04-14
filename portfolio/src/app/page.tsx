"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/UI/Navbar";
import Footer from "@/components/UI/Footer";
import Hero from "@/components/Sections/Hero";
import Projects from "@/components/Sections/Projects";
import Expertise from "@/components/Sections/Expertise";
import Experience from "@/components/Sections/Experience";
import Achievements from "@/components/Sections/Achievements";
import Skills from "@/components/Sections/Skills";
import HowIThink from "@/components/Sections/HowIThink";
import Status from "@/components/Sections/Status";
import Contact from "@/components/Sections/Contact";
import CustomCursor from "@/components/Cursor/CustomCursor";

// Dynamically import BackgroundScene to avoid SSR issues with Three.js
const BackgroundScene = dynamic(() => import("@/components/Scene/BackgroundScene"), {
  ssr: false,
});

export default function Home() {
  return (
    <main>
      <CustomCursor />
      <BackgroundScene />
      <Navbar />
      
      {/* Strict Section Order for Conversion */}
      <Hero />
      <Projects />
      <Expertise />
      <Experience />
      <Achievements />
      <Skills />
      <HowIThink />
      <Status />
      <Contact />
      
      <Footer />
    </main>
  );
}
