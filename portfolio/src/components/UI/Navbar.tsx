import React from "react";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <div className="logo syne">portfolio</div>
      <ul className="nav-links">
        <li><Link href="#projects">Projects</Link></li>
        <li><Link href="#expertise">Expertise</Link></li>
        <li><Link href="#experience">Experience</Link></li>
        <li><Link href="#skills">Skills</Link></li>
        <li><Link href="#contact">Contact</Link></li>
      </ul>
    </nav>
  );
}
