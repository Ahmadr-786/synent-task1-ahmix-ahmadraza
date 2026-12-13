"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Mail, ExternalLink, Code2, Palette, MonitorSmartphone, 
  Sparkles, PenTool, Layout, Braces, Cpu, Menu, X
} from "lucide-react";

export default function Home() {
  // UI/UX Enthusiast ko yahan se hata diya hai
  const titles = ["Front-End Developer", "Graphic Designer", "Creative Coder"];
  
  const [typed, setTyped] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    const current = titles[titleIndex];
    const speed = deleting ? 40 : 90;
    const timeout = setTimeout(() => {
      if (!deleting) {
        setTyped(current.slice(0, charIndex + 1));
        if (charIndex + 1 === current.length) setTimeout(() => setDeleting(true), 1500);
        else setCharIndex((c) => c + 1);
      } else {
        setTyped(current.slice(0, charIndex - 1));
        if (charIndex - 1 === 0) {
          setDeleting(false);
          setTitleIndex((i) => (i + 1) % titles.length);
          setCharIndex(0);
        } else setCharIndex((c) => c - 1);
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, titleIndex]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            if (entry.target.classList.contains("skill-fill")) {
              (entry.target as HTMLElement).style.width = (entry.target as HTMLElement).dataset.width || "0%";
            }
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal, .skill-fill").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const dot = document.createElement("div");
    const ring = document.createElement("div");
    dot.className = "cursor-dot"; ring.className = "cursor-ring";
    document.body.append(dot, ring);
    const move = (e: MouseEvent) => {
      dot.style.left = ring.style.left = e.clientX + "px";
      dot.style.top = ring.style.top = e.clientY + "px";
    };
    window.addEventListener("mousemove", move);
    return () => { window.removeEventListener("mousemove", move); dot.remove(); ring.remove(); };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const skills = [
    { name: "HTML5", icon: Layout, desc: "Semantic, accessible markup." },
    { name: "CSS3", icon: Palette, desc: "Modern layouts & animations." },
    { name: "Front-End Development", icon: Code2, desc: "Pixel-perfect interfaces." },
    { name: "Graphic Design", icon: PenTool, desc: "Brands, posters & visuals." },
    { name: "CorelDRAW", icon: Sparkles, desc: "Vector & print design." },
    { name: "AI Web Development", icon: Cpu, desc: "Building smarter websites." },
  ];

  const projects = [
    { 
      title: "FittBite Pizza", 
      desc: "A modern, responsive restaurant web experience designed for delicious pizza delivery.", 
      tech: ["Next.js", "Tailwind", "AI"], 
      img: "/project1.jpg", 
      liveLink: "https://fittbite-pizza-lxoz.vercel.app",
      codeLink: "#" 
    },
    { 
      title: "Fashion Sale Poster", 
      desc: "A bold and vibrant promotional poster designed to showcase a new fashion collection with an eye-catching layout.", 
      tech: ["CorelDRAW", "Graphic Design"], 
      img: "/project2.jpg", 
      liveLink: "#", 
      codeLink: "#" 
    },
    { 
      title: "Luxury Brand Logo", 
      desc: "A premium 3D gold and diamond logo concept created for a luxury brand, featuring an elegant crown and monogram design.", 
      tech: ["CorelDRAW", "Logo Design"], 
      img: "/project3.jpg", 
      liveLink: "#", 
      codeLink: "#" 
    },
  ];

  const socials = [
    { label: "GitHub", href: "https://github.com/Ahmadr-786", short: "GH" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ahmad-raza", short: "IN" },
  ];

  return (
    <main className="relative w-full overflow-x-hidden">
      <div className="particles" aria-hidden>
        {Array.from({ length: 15 }).map((_, i) => (
          <span key={i} className="particle" style={{ left: `${(i * 7) % 100}%`, width: `${(i % 3) + 2}px`, height: `${(i % 3) + 2}px`, animationDuration: `${12 + (i % 5)}s`, animationDelay: `${i * 0.8}s` }} />
        ))}
      </div>

      <header className="sticky top-0 z-50 w-full bg-[#080d1b]/80 backdrop-blur-md border-b border-white/10">
        <nav className="w-full max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#home" className="text-2xl font-bold">
            <span className="gradient-text" style={{ fontFamily: "var(--font-space)" }}>AHMIX</span>
          </a>
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
            <li><a href="#home" className="nav-link">Home</a></li>
            <li><a href="#about" className="nav-link">About</a></li>
            <li><a href="#skills" className="nav-link">Skills</a></li>
            <li><a href="#projects" className="nav-link">Projects</a></li>
            <li><a href="#contact" className="nav-link">Contact</a></li>
            <li><a href="#contact" className="glow-btn !py-2 !px-6 text-xs">Let's Talk</a></li>
          </ul>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
        
        {menuOpen && (
          <div className="md:hidden bg-[#080d1b] border-b border-white/10 px-6 py-4 flex flex-col gap-4">
            {["home", "about", "skills", "projects", "contact"].map((id) => (
              <a key={id} href={`#${id}`} className="nav-link capitalize" onClick={() => setMenuOpen(false)}>{id}</a>
            ))}
          </div>
        )}
      </header>

      <section id="home" className="container-custom pt-16 pb-24 min-h-[85vh] flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1 text-left">
          <p className="text-[var(--cyan)] text-sm tracking-widest mb-2 font-semibold">HELLO, I'M</p>
          <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-4" style={{ fontFamily: "var(--font-space)" }}>
            AHMAD <span className="gradient-text">RAZA</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-zinc-300 mb-6 h-10">
            {typed}<span className="animate-pulse text-[var(--cyan)]">|</span>
          </h2>
          <p className="text-zinc-400 max-w-md mb-8 leading-relaxed text-lg">
            I create modern digital experiences through creative Design and Clean, responsive web development.
          </p>
          <div className="flex flex-wrap gap-4 mb-8">
            <a href="#projects" className="glow-btn text-lg !py-3 !px-8">Explore My Work</a>
            <a href="#contact" className="outline-btn text-lg !py-3 !px-8">Contact Me</a>
          </div>
          <div className="flex gap-5 mt-4">
            {socials.map(({ label, href, short }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass !p-0 flex items-center justify-center text-sm font-bold text-[var(--cyan)] hover:scale-110 transition">{short}</a>
            ))}
          </div>
        </div>
        <div className="flex-1 flex justify-center md:justify-end">
          <div className="portrait-wrap">
            <Image src="/ahmad.png" alt="Ahmad Raza" width={500} height={500} priority className="portrait-img" />
          </div>
        </div>
      </section>

      <section id="about" className="container-custom section-padding">
        <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
        <p className="section-sub">A creative mind behind the code</p>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass !p-8">
            <p className="text-zinc-300 leading-relaxed mb-4">
              I'm Ahmad Raza, a passionate Front-End Developer and Graphic Designer who enjoys combining technology with creativity. I love building visually appealing websites, designing creative graphics, and transforming ideas into engaging digital experiences.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              My goal is to create digital products that are not only beautiful but also functional, user-friendly, and responsive.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {["Design: Creative & Modern", "Code: Clean & Responsive", "Focus: User Experience", "Tools: Web + Graphics"].map((item, i) => {
              const [k, v] = item.split(": ");
              return (
                <div key={i} className="glass !p-5 flex flex-col justify-center">
                  <p className="text-[var(--cyan)] text-xs uppercase tracking-widest">{k}</p>
                  <p className="font-semibold text-sm mt-1">{v}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="skills" className="container-custom section-padding">
        <h2 className="section-title">My <span className="gradient-text">Skills</span></h2>
        <p className="section-sub">Tools & technologies I work with</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map(({ name, icon: Icon, desc }) => (
            <div key={name} className="glass skill-card reveal">
              <div>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--blue)] to-[var(--purple)] flex items-center justify-center mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="font-bold text-lg">{name}</h3>
                <p className="text-zinc-400 text-sm mt-1">{desc}</p>
              </div>
              <div className="skill-track">
                <div className="skill-fill" data-width="85%" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="container-custom section-padding">
        <h2 className="section-title">My Creative <span className="gradient-text">Work</span></h2>
        <p className="section-sub">A selection of projects & designs</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p) => (
            <div key={p.title} className="glass project-card reveal">
              <div className="relative w-full h-52 overflow-hidden rounded-t-xl group">
                 <Image src={p.img} alt={p.title} fill className="object-cover group-hover:scale-110 transition duration-500" /> 
              </div>
              <div className="project-content">
                <h3 className="font-bold text-lg">{p.title}</h3>
                <p className="text-zinc-400 text-sm mt-2 flex-grow">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10 text-[var(--cyan)]">{t}</span>
                  ))}
                </div>
                
                <div className="flex gap-4 mt-6 pt-4 border-t border-white/10 text-sm">
                  {p.liveLink !== "#" && (
                    <a href={p.liveLink} target="_blank" rel="noreferrer" className="text-[var(--cyan)] flex items-center gap-1 hover:underline cursor-pointer">
                      <ExternalLink size={14} /> Live
                    </a>
                  )}
                  {p.codeLink !== "#" && (
                    <a href={p.codeLink} target="_blank" rel="noreferrer" className="text-zinc-300 flex items-center gap-1 hover:underline cursor-pointer">
                      <Code2 size={14} /> Code
                    </a>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="container-custom section-padding">
        <h2 className="section-title">Let's Work <span className="gradient-text">Together</span></h2>
        <p className="section-sub">Have a project? Send a message</p>
        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="glass !p-8 flex flex-col gap-4">
            <input type="text" placeholder="Your Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-[var(--cyan)] transition" />
            <input type="email" placeholder="Your Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-[var(--cyan)] transition" />
            <textarea rows={4} placeholder="Your Message" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-[var(--cyan)] transition resize-none" />
            <button type="submit" className="glow-btn w-full mt-2">Send Message</button>
            {sent && <p className="text-[var(--cyan)] text-sm mt-2">✅ Message sent (demo)!</p>}
          </form>
          
          <div className="glass !p-8 flex flex-col justify-center gap-6">
            <h3 className="text-xl font-bold">Get in touch</h3>
            <a href="mailto:ahmadraza121272@gmail.com" className="flex items-center gap-3 text-zinc-300 hover:text-[var(--cyan)] transition text-sm">
              <Mail size={20} /> ahmadraza121272@gmail.com
            </a>
            <div className="flex gap-3">
              {socials.map(({ label, href, short }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass !p-0 flex items-center justify-center text-xs font-bold text-[var(--cyan)] hover:scale-110 transition">{short}</a>
              ))}
            </div>
            <p className="text-xs text-zinc-500">* This is a demo form.</p>
          </div>
        </div>
      </section>

      <footer className="text-center py-8 border-t border-white/10 text-sm text-zinc-500">
<p>© 2025 <span className="gradient-text font-bold">AHMIX</span> — Ahmad Raza. All rights reserved.</p>      </footer>
    </main>
  );
}