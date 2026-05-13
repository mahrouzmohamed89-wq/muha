"use client";
import React, { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import {
  DraggableCardBody,
  DraggableCardContainer,
} from "@/components/ui/draggable-card";
import { GoogleGeminiEffect } from "@/components/ui/google-gemini-effect";

// ── data ─────────────────────────────────────────────────────────────────────

const projects = [
  {
    title: "Portfolio v1",
    description: "أول موقع شخصي سويته بـ HTML/CSS/JS خالص",
    tag: "HTML · CSS · JS",
    url: "#",
    color: "#00ff88",
  },
  {
    title: "Lua Script Tool",
    description: "أداة سكريبتات Lua لتحليل ومعالجة ملفات",
    tag: "Lua",
    url: "#",
    color: "#0066ff",
  },
  {
    title: "UI Library",
    description: "مكتبة مكونات واجهة مستخدم مخصصة",
    tag: "CSS · JS",
    url: "#",
    color: "#00ff88",
  },
];

const skills = [
  { name: "HTML", level: 95 },
  { name: "CSS", level: 90 },
  { name: "JavaScript", level: 80 },
  { name: "Lua", level: 70 },
  { name: "React / Next.js", level: 60 },
];

const draggableItems = [
  {
    title: "HTML",
    image:
      "https://images.unsplash.com/photo-1621839673705-6617adf9e890?q=80&w=800&auto=format&fit=crop",
    className: "absolute top-8 left-[15%] rotate-[-5deg]",
  },
  {
    title: "CSS",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
    className: "absolute top-32 left-[28%] rotate-[6deg]",
  },
  {
    title: "JavaScript",
    image:
      "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?q=80&w=800&auto=format&fit=crop",
    className: "absolute top-4 left-[45%] rotate-[-8deg]",
  },
  {
    title: "Lua",
    image:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=800&auto=format&fit=crop",
    className: "absolute top-24 left-[58%] rotate-[4deg]",
  },
  {
    title: "React",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop",
    className: "absolute top-10 right-[12%] rotate-[-3deg]",
  },
];

// ── components ────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 border-b border-[#1f1f1f] bg-[#0a0a0a]/80 backdrop-blur-sm">
      <span className="font-mono text-[#00ff88] text-sm tracking-widest uppercase">
        Mohammed.dev
      </span>
      <div className="flex items-center gap-6 text-sm text-[#666]">
        <a href="#about" className="hover:text-white transition-colors">
          About
        </a>
        <a href="#skills" className="hover:text-white transition-colors">
          Skills
        </a>
        <a href="#projects" className="hover:text-white transition-colors">
          Projects
        </a>
        <a
          href="tel:+213000000000"
          className="px-4 py-2 border border-[#00ff88]/40 text-[#00ff88] rounded-sm text-xs font-mono hover:bg-[#00ff88]/10 transition-colors"
        >
          اتصل بي
        </a>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-8 overflow-hidden"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#00ff88 1px, transparent 1px), linear-gradient(90deg, #00ff88 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#00ff88]/5 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#0066ff]/5 blur-[100px]" />

      {/* Big name hover text */}
      <div className="w-full max-w-3xl h-40 mb-4">
        <TextHoverEffect text="MOHAMMED" />
      </div>

      <motion.div
        className="text-center relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1f1f1f] text-[#666] text-xs font-mono mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-pulse" />
          Available for work · الجزائر
        </div>

        <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-none mb-4">
          مطوّر
          <br />
          <span className="text-gradient">مواقع ويب</span>
        </h1>

        <p className="text-[#666] text-base max-w-md mx-auto leading-relaxed font-body">
          أبني تجارب ويب حلوة وعملية باستخدام HTML · CSS · JavaScript · Lua
          <br />
          وتطوير تطبيقات قريباً
        </p>

        <div className="flex items-center justify-center gap-4 mt-8">
          <a
            href="#projects"
            className="px-6 py-3 bg-[#00ff88] text-black font-mono text-sm font-bold hover:bg-[#00ff88]/90 transition-colors rounded-sm"
          >
            شوف مشاريعي
          </a>
          <a
            href="tel:+213000000000"
            className="px-6 py-3 border border-[#1f1f1f] text-[#666] hover:text-white hover:border-[#00ff88]/40 transition-all text-sm font-mono rounded-sm"
          >
            اتصل بي
          </a>
        </div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#333] text-xs font-mono"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span>scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#333] to-transparent" />
      </motion.div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="py-32 px-8 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-mono text-[#00ff88] text-xs tracking-widest uppercase mb-3">
          // skills
        </p>
        <h2 className="font-display text-4xl font-bold text-white mb-16">
          اللغات اللي أشتغل بيها
        </h2>
      </motion.div>

      <div className="space-y-6">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-mono text-sm text-[#e8e8e8]">
                {skill.name}
              </span>
              <span className="font-mono text-xs text-[#666]">
                {skill.level}%
              </span>
            </div>
            <div className="h-px bg-[#1f1f1f] relative overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#00ff88] to-[#0066ff]"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.1 + 0.3, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="py-32 px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="font-mono text-[#00ff88] text-xs tracking-widest uppercase mb-3">
          // projects
        </p>
        <h2 className="font-display text-4xl font-bold text-white">
          مشاريعي
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <CardContainer>
              <CardBody className="bg-[#111] border border-[#1f1f1f] rounded-xl p-6 hover:border-[#00ff88]/30 transition-colors group w-full">
                <CardItem translateZ="30" className="w-full">
                  <div
                    className="w-8 h-8 rounded-sm mb-4"
                    style={{ backgroundColor: `${project.color}20`, border: `1px solid ${project.color}40` }}
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: project.color }} />
                    </div>
                  </div>
                </CardItem>

                <CardItem
                  translateZ="50"
                  className="font-display text-lg font-bold text-white mb-2"
                >
                  {project.title}
                </CardItem>

                <CardItem
                  as="p"
                  translateZ="40"
                  className="text-[#666] text-sm leading-relaxed mb-4"
                >
                  {project.description}
                </CardItem>

                <CardItem translateZ="20" className="flex items-center justify-between w-full">
                  <span className="font-mono text-xs text-[#444] border border-[#1f1f1f] px-2 py-1 rounded">
                    {project.tag}
                  </span>
                  <a
                    href={project.url}
                    className="text-xs font-mono text-[#00ff88] hover:underline"
                  >
                    شوف المشروع →
                  </a>
                </CardItem>
              </CardBody>
            </CardContainer>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function DraggableSection() {
  return (
    <section className="relative min-h-screen overflow-hidden border-y border-[#1f1f1f]">
      <DraggableCardContainer className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0d0d0d]">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p className="font-mono text-xs text-[#333] tracking-widest uppercase mb-4">
              drag the cards
            </p>
            <h3 className="font-display text-4xl md:text-6xl font-black text-[#1a1a1a]">
              لغاتي اللي أستعملها
            </h3>
          </div>
        </div>
        {draggableItems.map((item) => (
          <DraggableCardBody key={item.title} className={item.className}>
            <div className="w-44 h-44 rounded-xl overflow-hidden border border-[#1f1f1f] shadow-2xl">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover pointer-events-none"
              />
            </div>
            <p className="mt-3 text-center font-mono text-sm font-bold text-[#666]">
              {item.title}
            </p>
          </DraggableCardBody>
        ))}
      </DraggableCardContainer>
    </section>
  );
}

function GeminiSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const p1 = useTransform(scrollYProgress, [0, 0.8], [0.2, 1.2]);
  const p2 = useTransform(scrollYProgress, [0, 0.8], [0.15, 1.2]);
  const p3 = useTransform(scrollYProgress, [0, 0.8], [0.1, 1.2]);
  const p4 = useTransform(scrollYProgress, [0, 0.8], [0.05, 1.2]);
  const p5 = useTransform(scrollYProgress, [0, 0.8], [0, 1.2]);

  return (
    <section
      ref={ref}
      className="h-[300vh] bg-black w-full relative overflow-hidden"
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center relative z-10 mb-16"
        >
          <p className="font-mono text-[#00ff88] text-xs tracking-widest uppercase mb-3">
            // coming soon
          </p>
          <h2 className="font-display text-5xl font-bold text-white">
            تطبيقات قريباً
          </h2>
          <p className="text-[#444] mt-3 font-body">
            شغل جديد في الطريق — ابقَ على اطلاع
          </p>
        </motion.div>
        <GoogleGeminiEffect pathLengths={[p1, p2, p3, p4, p5]} />
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="py-32 px-8 text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "radial-gradient(circle, #00ff88 1px, transparent 1px)",
        backgroundSize: "40px 40px"
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative z-10"
      >
        <p className="font-mono text-[#00ff88] text-xs tracking-widest uppercase mb-3">
          // contact
        </p>
        <h2 className="font-display text-5xl md:text-7xl font-bold text-white mb-6">
          نتواصل؟
        </h2>
        <p className="text-[#666] max-w-md mx-auto mb-10 font-body">
          مرحباً بأي تعاون أو مشروع — تواصل معي وبنبدأ شغل
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:mohammed@example.com"
            className="px-8 py-4 bg-[#00ff88] text-black font-mono font-bold text-sm hover:bg-white transition-colors rounded-sm"
          >
            ارسل إيميل
          </a>
          <a
            href="tel:+213000000000"
            className="px-8 py-4 border border-[#1f1f1f] text-[#666] hover:text-white hover:border-[#00ff88]/40 font-mono text-sm transition-all rounded-sm"
          >
            +213 000 000 000
          </a>
        </div>

        <p className="mt-16 font-mono text-xs text-[#333]">
          من الجزائر 🇩🇿 — سنة {new Date().getFullYear()}
        </p>
      </motion.div>
    </section>
  );
}

// ── main page ─────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen" dir="rtl">
      <Navbar />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <DraggableSection />
      <GeminiSection />
      <ContactSection />
    </main>
  );
}
