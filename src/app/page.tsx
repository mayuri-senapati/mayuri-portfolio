"use client";

import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  Database,
  Gauge,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Sparkles,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Credentials", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

const stats = [
  { label: "Experience", value: "7Y+" },
  { label: "Core Focus", value: "UI + API Automation" },
  { label: "Primary Platform", value: "Salesforce" },
  { label: "Domain", value: "Banking + FinTech" },
];

const skillGroups = [
  {
    title: "Automation",
    icon: Code2,
    items: ["Selenium WebDriver", "Playwright", "Cucumber BDD", "Serenity"],
  },
  {
    title: "API And Performance",
    icon: Gauge,
    items: ["REST Assured", "SOAP UI", "RESTful Web Services", "LoadRunner"],
  },
  {
    title: "Build And Delivery",
    icon: Rocket,
    items: ["Maven", "Jenkins", "Git", "Jira", "Agile And Scrum"],
  },
  {
    title: "Platforms And Domain",
    icon: Database,
    items: ["Salesforce", "Banking", "FinTech", "SQL (Basic)", "Java"],
  },
];

const strengths = [
  "Strong analytical and problem-solving approach",
  "Team-first collaboration and communication",
  "Fast learner with strong adaptability",
  "Structured execution and multitasking",
];

const container: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
      staggerChildren: 0.09,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const EMAIL_LINK = "mailto:mayuri.ssenapati@gmail.com?subject=Opportunity%20for%20Mayuri%20Senapati";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#070b14] text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-140px] top-[-140px] h-[320px] w-[320px] rounded-full bg-emerald-400/12 blur-3xl" />
        <div className="absolute bottom-[-160px] right-[-120px] h-[340px] w-[340px] rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.65),transparent_55%)]" />
      </div>

      <header className="sticky top-0 z-30 border-b border-slate-200/10 bg-[#070b14]/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <p className="font-[family-name:var(--font-display)] text-2xl text-slate-50">Mayuri</p>
          <nav className="hidden items-center gap-4 text-sm text-slate-300 md:flex">
            {navItems.map((itemLink) => (
              <a key={itemLink.href} href={itemLink.href} className="transition-colors hover:text-emerald-200">
                {itemLink.label}
              </a>
            ))}
          </nav>
          <a
            href="/Mayuri_Senapati.docx"
            download
            className="rounded-full border border-emerald-200/30 bg-emerald-300/10 px-4 py-1.5 text-xs font-semibold text-emerald-100 transition hover:bg-emerald-300/20"
          >
            Resume
          </a>
        </div>
      </header>

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-0 pt-8 sm:px-6 lg:px-8">
        <section id="about" className="scroll-mt-24">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid items-start gap-8 lg:grid-cols-[1.3fr_0.9fr]"
          >
            <div>
              <motion.p
                variants={item}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-200/25 bg-emerald-300/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-emerald-100"
              >
                <Sparkles className="h-3.5 w-3.5" /> Hi, I am Mayuri
              </motion.p>
              <motion.h1
                variants={item}
                className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-tight text-white sm:text-5xl lg:text-6xl"
              >
                Senior Automation QA Engineer
              </motion.h1>
              <motion.p variants={item} className="mt-3 text-lg text-emerald-200">
                # Salesforce | UI Automation | API Testing | FinTech
              </motion.p>
              <motion.p variants={item} className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Results-driven QA professional with 7 years and 5 months of experience delivering resilient automation across
                enterprise financial platforms. She specializes in Playwright, Selenium, API validation, and release-quality
                assurance, with strong ownership in Agile delivery, defect prevention, cross-team collaboration, and stable
                CI/CD-enabled quality pipelines.
              </motion.p>
              <motion.div variants={item} className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#skills"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-200"
                >
                  View My Work <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
                >
                  Let&apos;s Connect
                </a>
              </motion.div>
              <motion.div variants={item} className="mt-6 flex flex-wrap gap-3 text-sm text-slate-200">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2">
                  <MapPin className="h-4 w-4 text-emerald-200" /> Hyderabad, India
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2">
                  <Phone className="h-4 w-4 text-emerald-200" /> +91 9849050068
                </span>
                <a
                  href={EMAIL_LINK}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-emerald-300/10 px-3 py-2 text-emerald-100 transition hover:bg-emerald-300/20"
                >
                  <Mail className="h-4 w-4" /> mayuri.ssenapati@gmail.com
                </a>
              </motion.div>
            </div>

            <motion.div variants={item} className="rounded-2xl border border-slate-200/10 bg-slate-900/60 p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Scale & Impact</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-slate-200/10 bg-slate-800/60 p-3">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-slate-400">{stat.label}</p>
                    <p className="mt-1 text-base font-semibold text-slate-100">{stat.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </section>

        <section id="skills" className="scroll-mt-24 pt-14">
          <p className="text-sm uppercase tracking-[0.22em] text-emerald-200">Expertise In Action</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-50">What I Do</h2>
          <p className="mt-3 max-w-4xl text-slate-300">
            Expert in designing and optimizing quality engineering pipelines across UI, API, and backend layers with strong
            delivery ownership in Agile teams.
          </p>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
            className="mt-6 grid gap-4 md:grid-cols-2"
          >
            {skillGroups.map((group) => (
              <motion.div key={group.title} variants={item}>
                <Card className="h-full border-slate-200/10 bg-slate-900/65 transition-transform duration-300 hover:-translate-y-1">
                  <CardContent className="p-5">
                    <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-100">
                      <group.icon className="h-4 w-4" /> {group.title}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <Badge
                          key={skill}
                          className="border border-emerald-200/25 bg-emerald-300/10 text-emerald-100 hover:bg-emerald-300/20"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          <Card className="mt-6 border-slate-200/10 bg-slate-900/60">
            <CardContent className="p-6">
              <h3 className="mb-3 text-xl font-semibold text-slate-50">Velocity & Ownership</h3>
              <ul className="grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
                {strengths.map((strength) => (
                  <li key={strength} className="inline-flex items-start gap-2">
                    <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-200" />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <section id="certifications" className="scroll-mt-24 pt-14">
          <h2 className="mb-6 text-3xl font-semibold text-slate-50">Certifications & Education</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="h-full border-slate-200/10 bg-slate-900/65">
              <CardContent className="flex h-full flex-col gap-4 p-6">
                <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-100">
                  <Award className="h-4 w-4" /> Certifications
                </p>
                <ul className="space-y-3 text-sm text-slate-300">
                  <li className="inline-flex items-start gap-2 leading-relaxed">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-200" /> Playwright 101 Certification
                  </li>
                  <li className="inline-flex items-start gap-2 leading-relaxed">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-200" /> Certificate of Appreciation (Emerging
                    Talent in Banking testing initiatives)
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="h-full border-slate-200/10 bg-slate-900/65">
              <CardContent className="flex h-full flex-col gap-4 p-6">
                <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-100">
                  <GraduationCap className="h-4 w-4" /> Education
                </p>
                <p className="text-sm text-slate-300">Bachelor&apos;s Degree - Utkal University (2009)</p>
                <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-100">
                  <Sparkles className="h-4 w-4" /> Interests
                </p>
                <p className="text-sm text-slate-300">Dancing, Watching TV Shows</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 pt-14">
          <Card className="border-emerald-200/20 bg-gradient-to-r from-emerald-400/10 via-cyan-300/5 to-slate-400/10">
            <CardContent className="flex flex-col gap-5 p-6 sm:p-7 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-emerald-100">Let&apos;s Connect</p>
                <h3 className="mt-2 text-xl font-semibold text-slate-50 sm:text-2xl">Open to automation QA opportunities.</h3>
              </div>
              <a
                href={EMAIL_LINK}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-200"
              >
                Email Mayuri <ArrowRight className="h-4 w-4" />
              </a>
            </CardContent>
          </Card>
        </section>

        <footer className="mt-3 border-t border-slate-200/10 pt-3 text-xs text-slate-400">
          Copyright {new Date().getFullYear()} Mayuri Senapati | Built with Next.js
        </footer>
      </div>
    </main>
  );
}
