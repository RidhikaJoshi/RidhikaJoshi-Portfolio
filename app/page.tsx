"use client"

import { useEffect, useState } from "react"
import { ArrowDown, ArrowUpRight, Code2, BriefcaseBusiness, Mail, Moon, Sun } from "lucide-react"

const projects = [
  { name: "VideoTweets", kind: "Video sharing platform", description: "A video-sharing backend for uploads, playlists, tweets, likes, comments, and subscriptions—built for dependable growth.", stack: ["Node.js", "Express", "MongoDB", "Redis", "Docker"], link: "https://github.com/RidhikaJoshi/VideoTweets" },
  { name: "BlogSphere", kind: "Blogging platform", description: "A responsive writing experience powered by Appwrite, with automated delivery through AWS and GitHub Actions.", stack: ["React", "Tailwind CSS", "Appwrite", "AWS"], link: "https://github.com/RidhikaJoshi/Blog" },
  { name: "CollabSphere", kind: "Real-time collaboration", description: "Live chat and collaborative documents in secure rooms, with an AI writing assistant and production-ready deployment.", stack: ["Next.js", "WebSockets", "PostgreSQL", "AWS EC2"], link: "https://github.com/RidhikaJoshi/CollabSphere" },
]

const skillGroups = [
  { title: "Languages", skills: ["Python", "C++", "JavaScript", "TypeScript", "SQL"] },
  { title: "Data & infrastructure", skills: ["PySpark", "Databricks", "Apache Kafka", "Airflow", "AWS", "Docker"] },
  { title: "Product engineering", skills: ["React", "Next.js", "Node.js", "Express", "REST APIs", "Tailwind CSS"] },
  { title: "Databases & tools", skills: ["PostgreSQL", "MongoDB", "Redis", "Git", "Postman"] },
]

export default function Page() {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem("rj-theme")
    setDark(saved ? saved === "dark" : true)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    document.documentElement.classList.toggle("light", !dark)
    localStorage.setItem("rj-theme", dark ? "dark" : "light")
  }, [dark])

  return (
    <main className="portfolio-shell">
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Ridhika Joshi, home"><span className="wordmark-mark">r<span>.</span></span><span>Ridhika Joshi<small>SOFTWARE ENGINEER</small></span></a>
        <nav className="navigation" aria-label="Main navigation"><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#education">Education</a><a href="#contact">Contact</a></nav>
        <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? "light" : "dark"} mode`} title={`Switch to ${dark ? "light" : "dark"} mode`}>{dark ? <Sun size={17} /> : <Moon size={17} />}<span>{dark ? "Light" : "Dark"}</span></button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy"><div className="eyebrow">OPEN TO OPPORTUNITIES <span className="eyebrow-line" /> INDIA</div>
          <h1>Software engineer<br />building <em>data systems.</em></h1>
          <p className="hero-intro">I&apos;m Ridhika Joshi, a Systems Engineer at TCS building cloud-powered data systems with Python, PySpark, Kafka, and Databricks. I design resilient ingestion pipelines, automate high-volume data operations, and build full-stack applications.</p>
          <div className="hero-actions"><a className="button-primary" href="#projects">Explore my work <ArrowDown size={15} /></a><a className="text-link" href="mailto:ridhikasmrh@gmail.com">Let&apos;s talk <ArrowUpRight size={15} /></a></div>
        </div>
        <aside className="hero-note" aria-label="Career highlights"><span className="note-index">A FEW HIGHLIGHTS</span><div className="hero-stat"><strong>10M<span>+</span></strong><p>records processed with automated data workflows</p></div><div className="hero-stat"><strong>1000<span>+</span></strong><p>LeetCode problems solved · Knight</p></div><div className="hero-note-bottom"><span>Currently</span><strong>Systems Engineer at TCS</strong></div></aside>
        <div className="hero-foot"><span>SOFTWARE ENGINEER · DATA & PRODUCT</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="section work-section" id="projects"><div className="section-heading"><div><span className="section-index">SELECTED WORK</span><h2>Selected engineering projects.</h2></div><span className="heading-note">Backend services, cloud deployments,<br />and real-time collaboration.</span></div>
        <div className="project-list">{projects.map((project, index) => <article className="project-card" key={project.name}><div className={`project-art art-${index + 1}`}><span className="art-motif">{index === 0 ? "V" : index === 1 ? "B" : "C"}</span><span className="art-caption">{project.kind.toUpperCase()}</span><a href={project.link} target="_blank" rel="noreferrer" className="art-arrow" aria-label={`View ${project.name} on GitHub`}><ArrowUpRight size={18} /></a></div><div className="project-info"><div className="project-title-row"><div><span className="project-kind">{project.kind}</span><h3>{project.name}</h3></div><a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.name}`}><ArrowUpRight size={18} /></a></div><p>{project.description}</p><div className="tag-row">{project.stack.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div></article>)}</div>
      </section>

      <section className="section experience-section"><div className="about-intro" id="about"><span className="section-index">ABOUT</span><p>I build and operate cloud-powered data systems, from Kafka ingestion pipelines to large-scale data cleanup workflows. My day-to-day work combines Python, PySpark, Databricks, and Airflow with a focus on reliability, observability, and measurable operational impact.</p><p>Outside of work, I enjoy competitive programming and algorithmic problem-solving—especially on LeetCode and Codeforces—and keep sharpening my skills by exploring new tools and system design approaches.</p><p>I&apos;m especially interested in the space where dependable data infrastructure meets thoughtful product engineering: making complex systems easier to trust, operate, and use.</p></div><div className="section-heading" id="experience"><div><span className="section-index">EXPERIENCE</span><h2>Data engineering at scale.</h2></div><span className="heading-note">Streaming ingestion, bulk operations,<br />and enterprise MDM modernization.</span></div>
        <article className="experience-entry"><div className="experience-date"><span>DEC 2025 — PRESENT</span></div><div className="experience-content"><div className="role-heading"><div><h3>Systems Engineer</h3><p>Tata Consultancy Services <span>·</span> Enterprise data & MDM</p></div><span className="role-location">INDIA</span></div><ul className="achievement-list"><li>Designed an end-to-end Kafka-to-Databricks ingestion architecture for Data Change Request processing, with SSL connectivity and reliable offset recovery.</li><li>Built a Python and Databricks bulk-deletion framework for <strong>10M+ records</strong>, cutting manual effort by <strong>95%</strong> through parallel execution, retries, checkpoints, and audit logging.</li><li>Modernized enterprise MDM pipelines across environments using PySpark, Airflow, and standardized data transformations.</li></ul><div className="tag-row">{["Python", "PySpark", "Databricks", "Kafka", "Airflow", "AWS"].map((tag, index) => <span className={`tag experience-tag experience-tag-${index + 1}`} key={tag}>{tag}</span>)}</div></div></article>
      </section>

      <section className="section toolkit-section"><div className="section-heading"><div><span className="section-index">TOOLKIT</span><h2>Technical toolkit.</h2></div><span className="heading-note">Languages, data platforms, cloud<br />infrastructure, and web frameworks.</span></div><div className="skill-grid">{skillGroups.map((group) => <div className="skill-group" key={group.title}><h3>{group.title}</h3><div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div></section>

      <section className="section achievements-section" id="achievements"><div className="section-heading"><div><span className="section-index">ACHIEVEMENTS</span><h2>Consistency, measured in milestones.</h2></div><span className="heading-note">Competitive programming and<br />hands-on cloud learning.</span></div><div className="achievement-grid"><article className="achievement-card"><strong>1000<span>+</span></strong><h3>Problems solved</h3><p>LeetCode Knight with a peak contest rating of 1,910.</p></article><article className="achievement-card"><strong>573</strong><h3>Global contest rank</h3><p>LeetCode Weekly Contest 346 · 21,504 participants.</p></article><article className="achievement-card"><strong>440<span>th</span></strong><h3>TCS CodeVita Season 11</h3><p>Ranked 440th in Round 2.</p></article><article className="achievement-card"><strong>1,316</strong><h3>Codeforces Pupil</h3><p>Reached a peak rating of 1,316.</p></article></div></section>

      <section className="section coding-section" id="coding-profiles"><div className="section-heading"><div><span className="section-index">AROUND THE WEB</span><h2>Find me on coding platforms.</h2></div><span className="heading-note">Follow along with my problem-solving<br />and programming journey.</span></div><div className="coding-links"><a href="https://leetcode.com/u/RIDHIKA_JOSHI/" target="_blank" rel="noreferrer"><span>01</span><strong>LeetCode</strong><small>Knight · 1000+ solved</small><ArrowUpRight size={18} /></a><a href="https://www.geeksforgeeks.org/profile/qmq0dxjk1xbl7bp49wz1cmicj5xcpcqfmn6vd7oe" target="_blank" rel="noreferrer"><span>02</span><strong>GeeksforGeeks</strong><small>600+ problems solved</small><ArrowUpRight size={18} /></a><a href="https://codeforces.com/profile/ridhika17" target="_blank" rel="noreferrer"><span>03</span><strong>Codeforces</strong><small>Pupil · peak 1,316</small><ArrowUpRight size={18} /></a></div></section>

      <section className="section certifications-section" id="certifications"><div className="section-heading"><div><span className="section-index">CERTIFICATIONS</span><h2>Credentials &amp; certifications.</h2></div><span className="heading-note">Cloud foundations and developer tooling.</span></div><div className="certification-grid"><a className="certification-card certification-card-aws" href="https://www.credly.com/badges/34b8a827-d4c6-4ebb-8524-1d099e1aad2c" target="_blank" rel="noreferrer"><span className="certification-provider">AWS · CLOUD</span><strong>AWS Certified Cloud Practitioner</strong><span className="certification-link">Certificate <ArrowUpRight size={16} /></span></a><a className="certification-card certification-card-postman" href="https://badges.parchment.com/public/assertions/7mZ48RVeRjCsqA3JdcnkNg?identity__email=ridhikasmrh@gmail.com" target="_blank" rel="noreferrer"><span className="certification-provider">POSTMAN · API</span><strong>Postman Student Expert</strong><span className="certification-link">Certificate <ArrowUpRight size={16} /></span></a></div></section>

      <section className="section education-section" id="education"><div className="section-heading"><div><span className="section-index">EDUCATION</span><h2>Learning that shaped my work.</h2></div><span className="heading-note">Computer science foundations,<br />built on curiosity and practice.</span></div><div className="education-timeline"><article className="education-entry"><span className="education-years">2021 — 2025</span><div className="education-details"><span className="education-degree">BACHELOR OF TECHNOLOGY · COMPUTER SCIENCE &amp; ENGINEERING</span><h3>Academy of Technology</h3><p>Adisaptagram, West Bengal</p></div><strong className="education-score">9.38 <span>/ 10 CGPA</span></strong></article><article className="education-entry"><span className="education-years">2018 — 2020</span><div className="education-details"><span className="education-degree">HIGHER SECONDARY · ISC</span><h3>St. Joseph&apos;s Convent School</h3><p>Chandannagar, West Bengal</p></div><strong className="education-score">96.25<span>%</span></strong></article><article className="education-entry"><span className="education-years">2018</span><div className="education-details"><span className="education-degree">SECONDARY · ICSE</span><h3>Stepping Stone School</h3><p>Rishra, West Bengal</p></div><strong className="education-score">93.25<span>%</span></strong></article></div></section>

      <footer className="footer" id="contact"><div className="footer-top"><div><span className="section-index">CONTACT</span><h2>Let&apos;s discuss<br /><em>engineering opportunities.</em></h2><a className="button-primary" href="mailto:ridhikasmrh@gmail.com">Get in touch <ArrowUpRight size={15} /></a></div><div className="footer-links"><a href="mailto:ridhikasmrh@gmail.com"><Mail size={16} /> Email <ArrowUpRight size={14} /></a><a href="https://linkedin.com/in/ridhika-joshi" target="_blank" rel="noreferrer"><BriefcaseBusiness size={16} /> LinkedIn <ArrowUpRight size={14} /></a><a href="https://github.com/RidhikaJoshi" target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub <ArrowUpRight size={14} /></a><a href="https://medium.com/@ridhikasmrh" target="_blank" rel="noreferrer"><Code2 size={16} /> Medium <ArrowUpRight size={14} /></a></div></div><div className="footer-bottom"><a className="wordmark footer-mark" href="#top"><span className="wordmark-mark">r<span>.</span></span><span>Ridhika Joshi<small>BUILT WITH INTENTION</small></span></a><span>© {new Date().getFullYear()} Ridhika Joshi</span><a href="#top" className="back-top">BACK TO TOP ↑</a></div></footer>
    </main>
  )
}
