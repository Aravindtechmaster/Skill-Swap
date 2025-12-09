import React from "react";
import { FiTwitter, FiLinkedin, FiGithub } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="footer">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:12, maxWidth:1100, margin:'0 auto', padding:'8px 16px'}}>
        <div>© {new Date().getFullYear()} SkillSwap — All rights reserved.</div>
        <div style={{display:'flex', gap:12}}>
          <a href="#" aria-label="Twitter"><FiTwitter/></a>
          <a href="#" aria-label="LinkedIn"><FiLinkedin/></a>
          <a href="#" aria-label="GitHub"><FiGithub/></a>
        </div>
      </div>
    </footer>
  );
}
