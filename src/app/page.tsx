"use client";

import { motion } from "framer-motion";
import {
  UploadCloud,
  Cpu,
  CheckCircle,
  ArrowRight,
  Zap,
  Sparkles,
  GraduationCap,
  Star
} from "lucide-react";
import { ShimmerButton } from "@/components/ui/ShimmerButton";
import { BentoGrid, BentoCard } from "@/components/ui/BentoGrid";
import { Marquee } from "@/components/ui/Marquee";
import { cn } from "@/lib/utils";

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-zinc-950 font-sans selection:bg-indigo-500/30">
      {/* Background Decorations */}
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-20" />
      <div className="absolute top-[-10%] left-[-10%] h-[40%] w-[40%] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] h-[40%] w-[40%] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none" />

      {/* Navigation */}
      <header className="fixed top-0 z-50 flex w-full items-center justify-between px-6 py-4 backdrop-blur-md md:px-20">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
            <GraduationCap size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">TuitionAI</span>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-400 md:flex">
          <a href="#" className="transition-colors hover:text-white">Features</a>
          <a href="#" className="transition-colors hover:text-white">Workflow</a>
          <a href="#" className="transition-colors hover:text-white">Pricing</a>
        </nav>
        <button className="rounded-full border border-white/10 bg-white/5 px-6 py-2 text-sm font-medium transition-all hover:bg-white/10">
          Login
        </button>
      </header>

      <main className="relative flex flex-col items-center">
        {/* Hero Section */}
        <section className="relative flex min-h-screen w-full flex-col items-center justify-center pt-20 text-center">
          <div className="absolute inset-0 bg-spotlight pointer-events-none opacity-50" />

          <motion.div
            {...fadeInUp}
            className="z-10 flex flex-col items-center px-4"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-400">
              <Star size={14} />
              <span>Next Generation AI Grading</span>
            </div>

            <h1 className="max-w-4xl bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-7xl lg:text-8xl">
              Grade Papers in Seconds, <br className="hidden sm:block" /> Not Sundays.
            </h1>

            <p className="mt-8 max-w-2xl text-lg text-zinc-400 sm:text-xl">
              The AI-powered assistant that automates mock tests and grading for modern coaching centers. Take your productivity to the next level.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
              <ShimmerButton className="text-lg">
                Get Started Free
              </ShimmerButton>
              <button className="flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/50 px-8 py-3 text-lg font-semibold transition-all hover:bg-zinc-800">
                Book a Demo <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        </section>

        {/* Social Proof */}
        <section className="w-full py-20 border-y border-white/5 bg-zinc-900/20">
          <p className="mb-10 text-center text-sm font-medium uppercase tracking-widest text-zinc-500">
            Trusted by 100+ Leading Coaching Centers
          </p>
          <Marquee className="opacity-50 grayscale contrast-125">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex items-center gap-2 px-8">
                <div className="h-8 w-8 rounded bg-zinc-700" />
                <span className="text-xl font-bold">EDUCATOR {i}</span>
              </div>
            ))}
          </Marquee>
        </section>

        {/* Bento Grid Features */}
        <section className="container px-4 py-32">
          <div className="mb-20 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">One platform, limitless speed.</h2>
            <p className="mt-4 text-zinc-400">Everything you need to run a high-performance center.</p>
          </div>

          <BentoGrid>
            <BentoCard
              name="AI Auto-Grader"
              description="Transform handwritten scans into detailed digital scores instantly. Our OCR tech is industry-leading."
              Icon={Cpu}
              className="md:col-span-2"
              href="#"
              cta="Learn more"
              background={
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <div className="h-full w-full rounded-xl bg-zinc-800/50 p-6 border border-white/5">
                    <div className="flex gap-4 items-center mb-6">
                      <div className="h-8 w-32 bg-zinc-700 rounded animate-pulse" />
                      <div className="h-8 w-12 bg-indigo-500/20 rounded ml-auto" />
                    </div>
                    <div className="space-y-3">
                      <div className="h-3 w-full bg-zinc-700/50 rounded" />
                      <div className="h-3 w-full bg-zinc-700/50 rounded" />
                      <div className="h-3 w-2/3 bg-zinc-700/50 rounded" />
                    </div>
                  </div>
                </div>
              }
            />
            <BentoCard
              name="Instant Mock Tests"
              description="Generate balanced mock tests from your syllabus with one click."
              Icon={Zap}
              href="#"
              cta="Try now"
            />
            <BentoCard
              name="Notes Beautifier"
              description="Clean up messy whiteboard shots into perfect study notes."
              Icon={Sparkles}
              href="#"
              cta="Transform"
            />
            <BentoCard
              name="Performance Analytics"
              description="Track student progress with deep surgical precision."
              Icon={CheckCircle}
              className="md:col-span-2"
              href="#"
              cta="View Dashboard"
              background={
                <div className="absolute inset-x-8 bottom-0 h-32 bg-gradient-to-t from-indigo-500/10 to-transparent rounded-t-2xl border-x border-t border-indigo-500/20" />
              }
            />
          </BentoGrid>
        </section>

        {/* Workflow */}
        <section className="w-full py-32">
          <div className="container relative overflow-hidden rounded-[2.5rem] bg-indigo-600/5 border border-indigo-500/10 p-12 md:p-24">
            <div className="relative z-10 flex flex-col items-center">
              <h2 className="mb-20 text-3xl font-bold tracking-tight text-white sm:text-5xl">Magical Pipeline</h2>

              <div className="relative flex w-full flex-col items-center justify-between gap-12 md:flex-row">
                {/* Connector Line */}
                <div className="absolute top-1/2 left-0 hidden h-[2px] w-full bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent md:block" />

                {[
                  { icon: UploadCloud, label: "Upload Scans", desc: "Batch upload PDFs or JPGs" },
                  { icon: Cpu, label: "AI Analysis", desc: "Contextual grading engine", animate: true },
                  { icon: CheckCircle, label: "Result", desc: "Export to student dashboard" }
                ].map((step, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="relative flex flex-col items-center text-center"
                  >
                    <div className={cn(
                      "z-20 flex h-20 w-20 items-center justify-center rounded-2xl border border-indigo-500/20 bg-zinc-900 shadow-xl",
                      step.animate && "ring-4 ring-indigo-500/10 animate-pulse"
                    )}>
                      <step.icon size={32} className="text-indigo-400" />
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-white">{step.label}</h3>
                    <p className="mt-2 text-sm text-zinc-500 max-w-[120px]">{step.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="container px-4 py-32">
          <div className="mb-20 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">Simple Scaling.</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            {/* Starter Plan */}
            <motion.div
              whileHover={{ y: -10 }}
              className="flex flex-col rounded-[2.5rem] border border-white/5 bg-zinc-900/40 p-10 backdrop-blur-xl"
            >
              <h3 className="text-xl font-bold text-zinc-100">Starter</h3>
              <p className="mt-2 text-zinc-500">For individual tutors</p>
              <div className="mt-8 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-white">$49</span>
                <span className="text-zinc-500">/mo</span>
              </div>
              <ul className="mt-10 space-y-4 text-zinc-400">
                <li className="flex items-center gap-2 pt-4 border-t border-white/5"><CheckCircle size={16} className="text-zinc-600" /> 500 papers / month</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-zinc-600" /> Core features</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-zinc-600" /> Email support</li>
              </ul>
              <button className="mt-10 rounded-full bg-zinc-800 py-4 font-bold text-white transition-all hover:bg-zinc-700">
                Get Started
              </button>
            </motion.div>

            {/* Pro Plan */}
            <motion.div
              whileHover={{ y: -10 }}
              className="relative flex flex-col rounded-[2.5rem] border-2 border-indigo-500/50 bg-zinc-900/60 p-10 backdrop-blur-2xl shadow-[0_0_50px_-12px_rgba(99,102,241,0.3)]"
            >
              <div className="absolute top-5 right-5 rounded-full bg-indigo-500 px-3 py-1 text-xs font-bold text-white uppercase tracking-wider">
                Most Popular
              </div>
              <h3 className="text-xl font-bold text-zinc-100">Professional</h3>
              <p className="mt-2 text-indigo-400/80">For growing centers</p>
              <div className="mt-8 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-white">$149</span>
                <span className="text-zinc-500">/mo</span>
              </div>
              <ul className="mt-10 space-y-4 text-zinc-200">
                <li className="flex items-center gap-2 pt-4 border-t border-white/10"><CheckCircle size={16} className="text-indigo-500" /> Unlimited papers</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-indigo-500" /> Advanced analytics</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-indigo-500" /> 24/7 Priority support</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-indigo-500" /> White-label reports</li>
              </ul>
              <ShimmerButton className="mt-10 py-4 text-center">
                Get Started Pro
              </ShimmerButton>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 px-6 border-t border-white/5 bg-zinc-950">
        <div className="container flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <GraduationCap className="text-indigo-500" />
            <span className="font-bold">TuitionAI</span>
          </div>
          <p className="text-sm text-zinc-500">© 2026 TuitionAI Inc. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-zinc-500">
            <a href="#" className="hover:text-white">Twitter</a>
            <a href="#" className="hover:text-white">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

