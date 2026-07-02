"use client";

import { motion, useScroll, useTransform, useSpring, type Variants } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Star, Mail, MapPin, ExternalLink, Check, Sparkles, Eye, Heart, ArrowUpRight } from 'lucide-react';
import { APP_NAME, APP_TAGLINE, APP_EMAIL, APP_LOCATION, socialLinks } from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
  floatUp,
  revealMask,
} from "@/lib/motion";
import { useTranslations } from "next-intl";

// ─── Inline data ────────────────────────────────────────────────────────────

const projects = [
  {
    id: "luminary",
    title: "Luminary Brand System",
    category: "Brand Identity",
    year: "2024",
    description:
      "A complete visual identity for a Berlin-based luxury wellness brand. From logo mark to motion guidelines, every touchpoint was crafted to evoke calm confidence.",
    tags: ["Branding", "Motion", "Typography"],
    image: "https://s3-alpha.figma.com/hub/file/2243587999456758553/75e4372a-8462-487a-9eef-232cbcde11ad-cover.png",
    accent: "#a855f7",
    featured: true,
  },
  {
    id: "orbit",
    title: "Orbit Design System",
    category: "UI / UX",
    year: "2024",
    description:
      "A scalable component library and design system for a SaaS analytics platform, enabling a team of 30 to ship consistent interfaces at speed.",
    tags: ["Design Systems", "Figma", "React"],
    image: "https://s3-alpha.figma.com/hub/file/2243587999456758553/75e4372a-8462-487a-9eef-232cbcde11ad-cover.png",
    accent: "#6366f1",
    featured: true,
  },
  {
    id: "nova",
    title: "Nova Editorial",
    category: "Art Direction",
    year: "2023",
    description:
      "Art direction and layout design for a quarterly print and digital magazine covering architecture and contemporary culture.",
    tags: ["Editorial", "Print", "Art Direction"],
    image: "https://www.penguinrandomhousegrupoeditorial.com/wp-content/uploads/2020/12/sellos_NOVA-parrilla.png",
    accent: "#ec4899",
    featured: false,
  },
  {
    id: "pulse",
    title: "Pulse Mobile App",
    category: "Product Design",
    year: "2023",
    description:
      "End-to-end product design for a health-tracking app with 50k+ downloads. Focused on reducing cognitive load through progressive disclosure.",
    tags: ["Mobile", "UX Research", "Prototyping"],
    image: "https://play-lh.googleusercontent.com/3gvSC902Etqh70J9zBlwpPYNu9C79LAu_Y1ebPuCQ2wVw-qdxg_uelAZo0GzMJAVgh2PIKnRo9Iymm8NOlXZmjE",
    accent: "#10b981",
    featured: false,
  },
];

const services = [
  {
    icon: "✦",
    title: "Brand Identity",
    description:
      "Logos, visual systems, and brand guidelines that give your company a distinct, lasting presence across every medium.",
  },
  {
    icon: "◈",
    title: "UI / UX Design",
    description:
      "Interfaces that feel intuitive and look exceptional. From wireframes to polished Figma handoffs, ready for engineering.",
  },
  {
    icon: "◎",
    title: "Art Direction",
    description:
      "Creative leadership for campaigns, editorial projects, and digital experiences that demand a cohesive visual voice.",
  },
  {
    icon: "⬡",
    title: "Motion Design",
    description:
      "Purposeful animation that brings interfaces and brand moments to life without sacrificing performance or clarity.",
  },
];

const testimonials = [
  {
    name: "Lena Hoffmann",
    role: "CEO, Luminary Wellness",
    avatar: "https://blog.adobe.com/en/publish/2025/02/11/media_11f444937b45ecbb58d737a77b072551702d7d3cd.png?width=750&format=png&optimize=medium",
    quote:
      "Aria transformed how our brand communicates. The identity she built is timeless and immediately recognizable. Our conversion rate jumped 40% after the rebrand.",
    rating: 5,
  },
  {
    name: "Marcus Chen",
    role: "Head of Product, Orbit Analytics",
    avatar: "https://podcastle.org/wp-content/uploads/2024/09/photo_2024-06-24_16-15-54-660x989.jpg",
    quote:
      "The design system Aria delivered cut our design-to-dev handoff time in half. Every component is documented, accessible, and genuinely beautiful.",
    rating: 5,
  },
  {
    name: "Sofia Reyes",
    role: "Editor-in-Chief, Nova Magazine",
    avatar: "https://upload.wikimedia.org/wikipedia/commons/7/78/Sof%C3%ADa_Reyes_2016.jpg",
    quote:
      "Working with Aria felt like having a creative director who truly understood our voice. The layouts she created set a new standard for the publication.",
    rating: 5,
  },
];

const stats = [
  { value: "8+", label: "Years of craft" },
  { value: "120+", label: "Projects shipped" },
  { value: "40+", label: "Happy clients" },
  { value: "12", label: "Design awards" },
];

const skills = [
  { name: "Brand Identity", level: 97 },
  { name: "UI / UX Design", level: 95 },
  { name: "Motion Design", level: 88 },
  { name: "Art Direction", level: 92 },
  { name: "Design Systems", level: 90 },
  { name: "Typography", level: 94 },
];

// ─── Magnetic button hook ────────────────────────────────────────────────────

function useMagnetic(strength = 0.35) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setPos({ x: (e.clientX - cx) * strength, y: (e.clientY - cy) * strength });
  }

  function handleMouseLeave() {
    setPos({ x: 0, y: 0 });
  }

  return { ref, pos, handleMouseMove, handleMouseLeave };
}

// ─── 3D tilt card hook ───────────────────────────────────────────────────────

function useTilt() {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (py - 0.5) * -14, y: (px - 0.5) * 14 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return { ref, tilt, handleMouseMove, handleMouseLeave };
}

// ─── Skill bar ───────────────────────────────────────────────────────────────

function SkillBar({ name, level, index }: { name: string; level: number; index: number }) {
  const barVariant: Variants = {
    hidden: { width: "0%" },
    visible: {
      width: `${level}%`,
      transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 },
    },
  };

  return (
    <motion.div
      variants={fadeInUp}
      className="space-y-2"
    >
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-white/80">{name}</span>
        <span className="text-xs font-mono text-purple-400">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          variants={barVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="h-full rounded-full bg-gradient-to-r from-purple-600 to-purple-400"
        />
      </div>
    </motion.div>
  );
}

// ─── Project card ────────────────────────────────────────────────────────────

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const { ref, tilt, handleMouseMove, handleMouseLeave } = useTilt();

  return (
    <motion.div
      variants={index % 2 === 0 ? slideInLeft : slideInRight}
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.18s ease-out",
      }}
      className="group relative rounded-2xl overflow-hidden border border-white/8 bg-white/3 backdrop-blur-sm cursor-pointer"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />

        {/* Overlay on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 flex items-center justify-center gap-4 bg-black/50 backdrop-blur-sm"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold"
          >
            <Eye size={15} /> View Case
          </motion.button>
        </motion.div>

        {/* Year badge */}
        <span className="absolute top-4 right-4 text-xs font-mono text-white/60 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
          {project.year}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-1">
              {project.category}
            </p>
            <h3 className="text-xl font-bold text-white tracking-tight">{project.title}</h3>
          </div>
          <motion.div
            whileHover={{ rotate: 45, scale: 1.1 }}
            transition={{ duration: 0.2 }}
            className="mt-1 p-2 rounded-full border border-white/10 text-white/40 hover:text-white hover:border-purple-500 transition-colors"
          >
            <ArrowUpRight size={16} />
          </motion.div>
        </div>
        <p className="text-sm text-white/50 leading-relaxed mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {(project.tags ?? []).map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/8 text-white/50"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Accent glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `inset 0 0 60px -20px ${project.accent}30` }}
      />
    </motion.div>
  );
}

// ─── Floating orb ────────────────────────────────────────────────────────────

function FloatingOrb({ className }: { className?: string }) {
  return (
    <motion.div
      animate={{ y: [0, -20, 0], scale: [1, 1.04, 1] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      className={`absolute rounded-full blur-[80px] pointer-events-none ${className ?? ""}`}
    />
  );
}

// ─── Main page ───────────────────────────────────────────────────────────────

export default function HomePage() {
  const t = useTranslations();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const springY = useSpring(heroY, { stiffness: 80, damping: 20 });

  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const magnetic = useMagnetic(0.4);

  return (
    <main className="bg-[#0a0a0a] text-white overflow-x-hidden">

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        id="home"
        ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      >
        {/* Background glows */}
        <FloatingOrb className="w-[600px] h-[600px] bg-purple-700/20 top-[-100px] left-[-200px]" />
        <FloatingOrb className="w-[400px] h-[400px] bg-indigo-600/15 bottom-[-80px] right-[-100px]" />

        {/* Subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <motion.div
          style={{ y: springY, opacity: heroOpacity }}
          className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 text-center"
        >
          {/* Eyebrow */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-medium mb-8"
          >
            <Sparkles size={14} />
            Available for new projects in 2025
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={floatUp}
            initial="hidden"
            animate="visible"
            className="text-[clamp(3rem,9vw,8rem)] font-black tracking-tight leading-[0.9] text-balance mb-8"
          >
            <span className="text-white">Design that</span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">
              moves people.
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed text-pretty mb-12"
          >
            {APP_NAME} is a Berlin-based designer and creative director crafting brand identities,
            digital products, and motion experiences for ambitious companies worldwide.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <motion.div variants={scaleIn} ref={magnetic.ref} onMouseMove={magnetic.handleMouseMove} onMouseLeave={magnetic.handleMouseLeave}>
              <motion.a
                href="#work"
                style={{ x: magnetic.pos.x, y: magnetic.pos.y }}
                whileTap={{ scale: 0.96 }}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-semibold text-base transition-colors duration-200 shadow-[0_0_40px_rgba(168,85,247,0.35)]"
              >
                View My Work <ArrowRight size={18} />
              </motion.a>
            </motion.div>

            <motion.a
              variants={scaleIn}
              href={`mailto:${APP_EMAIL}`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/15 hover:border-white/30 text-white/70 hover:text-white font-semibold text-base transition-all duration-200"
            >
              <Mail size={18} /> Get in Touch
            </motion.a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto"
          >
            {stats.map((s) => (
              <motion.div key={s.label} variants={fadeInUp} className="text-center">
                <p className="text-3xl md:text-4xl font-black text-white tracking-tight">{s.value}</p>
                <p className="text-xs text-white/40 mt-1 font-medium">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-purple-400" />
          </motion.div>
          <span className="text-[10px] uppercase tracking-widest text-white/25">Scroll</span>
        </motion.div>
      </section>

      {/* ── WORK ─────────────────────────────────────────────────────────── */}
      <section id="work" className="relative py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          {/* Section header */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
          >
            <div>
              <motion.p variants={revealMask} className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-3">
                Selected Work
              </motion.p>
              <motion.h2 variants={floatUp} className="text-5xl md:text-6xl font-black tracking-tight text-white leading-tight">
                Projects that<br />define the craft.
              </motion.h2>
            </div>
            <motion.p variants={fadeInUp} className="text-white/40 max-w-xs text-sm leading-relaxed md:text-right">
              A curated selection of brand, product, and editorial work from the past four years.
            </motion.p>
          </motion.div>

          {/* Grid — asymmetric bento */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section id="about" className="relative py-28 md:py-36 overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-purple-700/10 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Image side */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                <img
                  src="https://i.scdn.co/image/ab67616100005174d1a52dcc0d1302724f87db07"
                  alt="Aria Voss, designer and creative director"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent" />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-6 -right-6 bg-[#111] border border-white/10 rounded-2xl p-5 shadow-[0_8px_40px_rgba(0,0,0,0.5)]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
                    <Heart size={16} className="text-purple-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Crafted with care</p>
                    <p className="text-white/40 text-xs">Every pixel intentional</p>
                  </div>
                </div>
              </motion.div>

              {/* Location badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute top-6 -left-4 bg-[#111] border border-white/10 rounded-xl px-4 py-2.5 flex items-center gap-2 shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
              >
                <MapPin size={14} className="text-purple-400" />
                <span className="text-white/70 text-sm font-medium">{APP_LOCATION}</span>
              </motion.div>
            </motion.div>

            {/* Text side */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="space-y-8"
            >
              <div>
                <motion.p variants={revealMask} className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-4">
                  About Me
                </motion.p>
                <motion.h2 variants={floatUp} className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight mb-6">
                  Eight years of making the complex feel effortless.
                </motion.h2>
                <motion.p variants={fadeInUp} className="text-white/50 leading-relaxed text-pretty">
                  I started my career at a boutique agency in Munich before moving to Berlin to lead
                  design at a Series B startup. Today I work independently with founders, product
                  teams, and cultural institutions who want design that earns attention and builds trust.
                </motion.p>
              </div>

              <motion.p variants={fadeInUp} className="text-white/50 leading-relaxed text-pretty">
                My process is rooted in research and restraint. I believe the best design is the kind
                that disappears, leaving only the idea. Whether I am building a brand from scratch or
                redesigning a product used by millions, I bring the same obsessive attention to craft.
              </motion.p>

              {/* Highlights */}
              <motion.ul variants={staggerContainer} className="space-y-3">
                {[
                  "Worked with 40+ clients across Europe and North America",
                  "Former Design Lead at Orbit Analytics (Berlin)",
                  "Speaker at Config 2023 and Brand New Conference",
                  "Mentor at ADPList with 200+ sessions completed",
                ].map((item) => (
                  <motion.li key={item} variants={fadeInUp} className="flex items-start gap-3 text-sm text-white/60">
                    <Check size={16} className="text-purple-400 mt-0.5 shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </motion.ul>

              <motion.a
                variants={scaleIn}
                href={`mailto:${APP_EMAIL}`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-purple-500/10 text-white/70 hover:text-white text-sm font-semibold transition-all duration-300"
              >
                <Mail size={16} /> Say hello
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────────────────── */}
      <section className="relative py-28 md:py-36 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-16 text-center"
          >
            <motion.p variants={revealMask} className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-3">
              What I Do
            </motion.p>
            <motion.h2 variants={floatUp} className="text-5xl md:text-6xl font-black tracking-tight text-white">
              Services
            </motion.h2>
          </motion.div>

          {/* Asymmetric service layout */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                variants={scaleIn}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className={`group relative p-8 rounded-2xl border border-white/8 bg-white/3 backdrop-blur-sm hover:border-purple-500/30 hover:bg-purple-500/5 transition-all duration-300 ${
                  i === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <div className="text-3xl mb-6 text-purple-400">{service.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{service.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{service.description}</p>

                <motion.div
                  initial={{ opacity: 0, x: -4 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="mt-6 flex items-center gap-2 text-purple-400 text-sm font-medium"
                >
                  Learn more <ArrowRight size={14} />
                </motion.div>

                {/* Corner glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────────────────────── */}
      <section id="skills" className="relative py-28 md:py-36 border-t border-white/5 overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-indigo-700/10 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left: copy */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="space-y-6"
            >
              <motion.p variants={revealMask} className="text-xs font-semibold uppercase tracking-widest text-purple-400">
                Expertise
              </motion.p>
              <motion.h2 variants={floatUp} className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
                Tools of the trade, mastered over a decade.
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-white/50 leading-relaxed text-pretty">
                From Figma to After Effects, from brand strategy to coded prototypes. I work across
                the full design stack so nothing gets lost in translation between vision and execution.
              </motion.p>

              <motion.div variants={staggerContainer} className="grid grid-cols-2 gap-3 pt-4">
                {["Figma", "After Effects", "Illustrator", "Framer", "Webflow", "Principle"].map((tool) => (
                  <motion.div
                    key={tool}
                    variants={fadeInUp}
                    whileHover={{ scale: 1.04, borderColor: "rgba(168,85,247,0.4)" }}
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-white/8 bg-white/3 text-sm text-white/60 font-medium transition-all duration-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                    {tool}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: skill bars */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="space-y-6"
            >
              {skills.map((skill, i) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} index={i} />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="relative py-28 md:py-36 border-t border-white/5 overflow-hidden">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-[300px] bg-purple-700/10 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.p variants={revealMask} className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-3">
              Kind Words
            </motion.p>
            <motion.h2 variants={floatUp} className="text-5xl md:text-6xl font-black tracking-tight text-white">
              What clients say.
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                variants={scaleIn}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className={`relative p-8 rounded-2xl border border-white/8 bg-white/3 backdrop-blur-sm ${
                  i === 1 ? "md:mt-8" : ""
                }`}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <Star key={si} size={14} className="text-purple-400 fill-purple-400" />
                  ))}
                </div>

                <p className="text-white/70 text-sm leading-relaxed mb-8 text-pretty">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 shrink-0">
                    <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-white/40 text-xs">{t.role}</p>
                  </div>
                </div>

                {/* Quote mark */}
                <div className="absolute top-6 right-8 text-6xl font-serif text-purple-500/10 leading-none select-none">
                  &ldquo;
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────── */}
      <section id="contact" className="relative py-28 md:py-36 border-t border-white/5 overflow-hidden">
        <FloatingOrb className="w-[500px] h-[300px] bg-purple-700/15 bottom-0 left-1/2 -translate-x-1/2" />

        <div className="max-w-3xl mx-auto px-6 md:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-14"
          >
            <motion.p variants={revealMask} className="text-xs font-semibold uppercase tracking-widest text-purple-400 mb-3">
              Get in Touch
            </motion.p>
            <motion.h2 variants={floatUp} className="text-5xl md:text-6xl font-black tracking-tight text-white mb-6">
              Let&apos;s build something great.
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-white/50 leading-relaxed text-pretty">
              Have a project in mind? I take on a limited number of new clients each quarter.
              Send me a message and I will get back to you within 48 hours.
            </motion.p>
          </motion.div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-center py-16 px-8 rounded-2xl border border-purple-500/30 bg-purple-500/10"
            >
              <div className="w-16 h-16 rounded-full bg-purple-600/20 border border-purple-500/30 flex items-center justify-center mx-auto mb-6">
                <Check size={28} className="text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Message sent.</h3>
              <p className="text-white/50 text-sm">
                Thanks for reaching out. I will be in touch within 48 hours.
              </p>
            </motion.div>
          ) : (
            <motion.form
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <motion.div variants={fadeInUp}>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-white/40 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Your name"
                    required
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-purple-500/60 focus:bg-purple-500/5 transition-all duration-200"
                  />
                </motion.div>
                <motion.div variants={fadeInUp}>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-white/40 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    placeholder="your@email.com"
                    required
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-purple-500/60 focus:bg-purple-500/5 transition-all duration-200"
                  />
                </motion.div>
              </div>

              <motion.div variants={fadeInUp}>
                <label className="block text-xs font-semibold uppercase tracking-widest text-white/40 mb-2">
                  Message
                </label>
                <textarea
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  placeholder="Tell me about your project..."
                  required
                  rows={6}
                  className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-purple-500/60 focus:bg-purple-500/5 transition-all duration-200 resize-none"
                />
              </motion.div>

              <motion.div variants={scaleIn} className="pt-2">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full py-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-base transition-colors duration-200 shadow-[0_0_40px_rgba(168,85,247,0.3)] flex items-center justify-center gap-2"
                >
                  Send Message <ArrowRight size={18} />
                </motion.button>
              </motion.div>
            </motion.form>
          )}

          {/* Direct contact */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/40"
          >
            <a
              href={`mailto:${APP_EMAIL}`}
              className="flex items-center gap-2 hover:text-white transition-colors duration-200"
            >
              <Mail size={15} className="text-purple-400" />
              {APP_EMAIL}
            </a>
            <span className="hidden sm:block w-px h-4 bg-white/10" />
            <span className="flex items-center gap-2">
              <MapPin size={15} className="text-purple-400" />
              {APP_LOCATION}
            </span>
          </motion.div>
        </div>
      </section>
    </main>
  );
}