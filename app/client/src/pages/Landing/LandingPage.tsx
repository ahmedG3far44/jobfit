import { useState, useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import {
  FileText,
  Sparkles,
  GitBranch,
  Download,
  ChevronDown,
  BadgeCheck,
  ArrowRight,
  Upload,
  Wand2,
  CheckCircle2,
  Quote,
  Mail,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/Navbar";
import { SEO } from "@/components/common/SEO";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={cn(
        "reveal",
        inView && "revealed",
        delay === 1 && "reveal-delay-1",
        delay === 2 && "reveal-delay-2",
        delay === 3 && "reveal-delay-3",
        delay === 4 && "reveal-delay-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

const features = [
  {
    icon: FileText,
    title: "Upload Resumes",
    description:
      "Upload your master resumes and keep them organized in one place.",
  },
  {
    icon: Sparkles,
    title: "AI Optimization",
    description: "Get ATS-friendly tailored versions for any job description.",
  },
  {
    icon: GitBranch,
    title: "Version Control",
    description: "Create and manage multiple tailored versions of each resume.",
  },
  {
    icon: Download,
    title: "Export Anywhere",
    description:
      "Export your optimized resumes and cover letters as PDF or text.",
  },
];

const steps = [
  {
    icon: Upload,
    title: "Upload Your Resume",
    description:
      "Upload your master resume in PDF or DOCX format. Keep all your base resumes organized in one secure place.",
  },
  {
    icon: Wand2,
    title: "Paste the Job Description",
    description:
      "Copy and paste any job description. Our AI analyzes it against your resume to identify matching keywords and gaps.",
  },
  {
    icon: CheckCircle2,
    title: "Get Your Optimized Version",
    description:
      "Review the AI-optimized resume side-by-side with your original. Edit, accept, or discard changes — you stay in control.",
  },
];

const testimonials = [
  {
    quote:
      "I was spending hours tailoring my resume for each application. JobFit cut that down to minutes. Landed my dream job within two weeks.",
    name: "Sarah Chen",
    role: "Software Engineer at Google",
  },
  {
    quote:
      "The AI suggestions are surprisingly accurate. It caught keywords I would have missed and my interview call-back rate doubled.",
    name: "Marcus Johnson",
    role: "Product Manager at Stripe",
  },
  {
    quote:
      "Version control for resumes is genius. I can maintain different angles — data science, engineering, consulting — and tailor each one instantly.",
    name: "Priya Patel",
    role: "Data Scientist at Netflix",
  },
];

const faqs = [
  {
    q: "How does the AI optimize my resume?",
    a: "The AI analyzes your original resume alongside the job description, then rewrites bullet points to naturally include relevant ATS keywords while preserving your factual experience. It never fabricates information.",
  },
  {
    q: "Is my data safe?",
    a: "Yes. Your resumes and data are stored securely. We only use your content to generate tailored versions — we never share or sell your data.",
  },
  {
    q: "Can I upload multiple resumes?",
    a: "Yes. You can upload as many master resumes as you need (e.g., Frontend Developer, Backend Developer, PM) and create tailored versions from each one.",
  },
  {
    q: "What file formats are supported?",
    a: "We support PDF and DOCX uploads. You can also paste your resume content directly if you prefer.",
  },
  {
    q: "Can I edit the AI output?",
    a: "Yes. After the AI generates an optimized version, you can review it in a side-by-side comparison, edit any section inline, then accept or discard the changes.",
  },
];

function AccordionItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b last:border-b-0">
      <button
        className="flex w-full items-center justify-between py-5 text-left font-medium transition-colors hover:text-primary"
        onClick={onToggle}
      >
        <span>{question}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 transition-transform duration-300",
            open && "rotate-180",
          )}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-300",
          open ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export function LandingPage() {
  const { user } = useAuth();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="flex flex-col min-h-screen">
      <SEO
        title="AI-Powered Resume Optimization"
        description="Upload your resume once. Generate ATS-optimized versions for every job application with AI precision. Save hours of manual editing and land more interviews."
        keywords="AI resume builder, ATS resume optimizer, resume tailoring, job search tool, optimize resume for job"
      />
      <Navbar />

      {/* ───── Hero ───── */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-[120px]" />
        </div>
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="flex items-center justify-center gap-3 mb-10">
                <div className="flex -space-x-1.5">
                  {["#6366f1", "#8b5cf6", "#ec4899", "#f43f5e"].map(
                    (color, i) => (
                      <div
                        key={i}
                        className="w-5 h-5 rounded-full border-2 border-background"
                        style={{ backgroundColor: color }}
                      />
                    ),
                  )}
                </div>
                <span className="text-sm text-muted-foreground">
                  <strong className="text-foreground font-semibold">
                    12,000+
                  </strong>{" "}
                  job seekers already onboard
                </span>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.92] text-balance">
                One Resume.
                <br />
                <span className="text-muted-foreground/50">Unlimited</span>{" "}
                <span className="relative inline-block">
                  Opportunities.
                  <span className="absolute -bottom-2 left-0 right-0 h-3 bg-primary/10 -skew-x-6" />
                </span>
              </h1>
            </Reveal>

            <Reveal delay={2}>
              <p className="mt-8 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
                Upload your master resume once. Tailor it for every job with AI
                that matches ATS keywords, preserves your experience, and keeps
                you in control.
              </p>
            </Reveal>

            <Reveal delay={3}>
              <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                {user ? (
                  <Link to="/dashboard">
                    <Button size="lg" className="gap-2 px-8">
                      Go to Dashboard <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link to="/auth/register">
                      <Button
                        size="lg"
                        className="gap-2 group px-8 shadow-lg shadow-primary/20"
                      >
                        Get Started Free
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </Link>
                    <Link to="/auth/login">
                      <Button variant="outline" size="lg" className="px-8">
                        Sign In
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </Reveal>

            <Reveal delay={4}>
              <div className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t pt-8">
                {[
                  { value: "50K+", label: "Resumes optimized" },
                  { value: "3.2x", label: "Interview rate boost" },
                  { value: "8h/wk", label: "Time saved" },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold tracking-tight text-foreground">
                      {stat.value}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───── Stats ───── */}
      <section className="border-t py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Resumes Optimized", value: "50K+" },
              { label: "Active Users", value: "12K+" },
              { label: "Interview Rate Boost", value: "3.2x" },
              { label: "Average Time Saved", value: "8h/wk" },
            ].map((stat, i) => (
              <Reveal key={stat.label} delay={i}>
                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-bold tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Features ───── */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
              Everything you need to land the job
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="text-center text-muted-foreground max-w-xl mx-auto mb-16 text-lg">
              From upload to export — a complete toolkit for job seekers who
              refuse to settle.
            </p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <Reveal key={feature.title} delay={i}>
                <div className="group flex flex-col items-start text-left p-6 rounded-xl border bg-card transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="rounded-lg bg-primary/10 p-3 mb-4 ring-1 ring-primary/10 transition-colors group-hover:bg-primary/15">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───── How It Works ───── */}
      <section id="how-it-works" className="py-24 bg-muted/30 border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
              How It Works
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="text-center text-muted-foreground max-w-xl mx-auto mb-16 text-lg">
              Three simple steps to a better resume.
            </p>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3 relative">
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-border" />
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i}>
                <div className="relative flex flex-col items-center text-center">
                  <div className="flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 border-2 border-primary/20 mb-6">
                    <step.icon className="h-10 w-10 text-primary" />
                  </div>
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    {i + 1}
                  </div>
                  <h3 className="font-semibold text-xl mb-3">{step.title}</h3>
                  <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Testimonials ───── */}
      <section id="testimonials" className="py-24 border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
              Loved by job seekers
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="text-center text-muted-foreground max-w-xl mx-auto mb-16 text-lg">
              Hear from people who transformed their job search.
            </p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3 items-stretch">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i}>
                <div className="relative rounded-xl border bg-card p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col h-full">
                  <Quote className="h-8 w-8 text-primary/20 absolute top-6 right-6" />
                  <p className="text-sm leading-relaxed text-muted-foreground mb-6 flex-1">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                      {t.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{t.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {t.role}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Pricing ───── */}
      <section id="pricing" className="py-24 bg-muted/30 border-t">
        <div className="mx-auto max-w-7xl text-center px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Simple Pricing
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="text-muted-foreground mb-16 text-lg">
              Start free, upgrade when you need more.
            </p>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3 items-stretch">
            {/* Free */}
            <Reveal delay={2}>
              <div className="rounded-xl border bg-card p-8 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col h-full">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-5xl font-bold">$0</span>
                </div>
                <div className="text-sm font-semibold text-muted-foreground mb-1">
                  Free
                </div>
                <p className="text-muted-foreground text-sm mb-8">
                  Everything you need to start
                </p>
                <ul className="space-y-4 text-sm text-left mb-8 flex-1">
                  {[
                    "3 master resumes",
                    "AI resume optimization",
                    "Version history",
                    "PDF export",
                    "Basic ATS analysis",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <BadgeCheck className="h-5 w-5 text-green-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {!user && (
                  <Link to="/auth/register">
                    <Button className="w-full" variant="outline" size="lg">
                      Get Started
                    </Button>
                  </Link>
                )}
              </div>
            </Reveal>

            {/* Pro — highlighted */}
            <Reveal delay={3}>
              <div className="rounded-xl border-2 border-primary bg-card p-8 text-center relative transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col h-full">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-medium text-primary-foreground whitespace-nowrap">
                  Most Popular
                </div>
                <div className="flex items-center justify-center gap-2 mb-2 mt-4">
                  <span className="text-5xl font-bold">$19</span>
                  <span className="text-sm text-muted-foreground self-end mb-2">
                    /mo
                  </span>
                </div>
                <div className="text-sm font-semibold text-muted-foreground mb-1">
                  Pro
                </div>
                <p className="text-muted-foreground text-sm mb-8">
                  For serious job seekers
                </p>
                <ul className="space-y-4 text-sm text-left mb-8 flex-1">
                  {[
                    "Unlimited master resumes",
                    "AI resume optimization",
                    "Cover letter generation",
                    "Side-by-side comparison",
                    "Version history & branching",
                    "PDF, DOCX & text export",
                    "Advanced ATS keyword analysis",
                    "Writing style customization",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <BadgeCheck className="h-5 w-5 text-green-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {!user && (
                  <Link to="/auth/register">
                    <Button className="w-full gap-2 group" size="lg">
                      Start Free Trial
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                )}
              </div>
            </Reveal>

            {/* Enterprise */}
            <Reveal delay={4}>
              <div className="rounded-xl border bg-card p-8 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col h-full">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-5xl font-bold">Custom</span>
                </div>
                <div className="text-sm font-semibold text-muted-foreground mb-1">
                  Enterprise
                </div>
                <p className="text-muted-foreground text-sm mb-8">
                  For teams & organizations
                </p>
                <ul className="space-y-4 text-sm text-left mb-8 flex-1">
                  {[
                    "Everything in Pro",
                    "Team collaboration",
                    "Shared resume templates",
                    "Admin dashboard & analytics",
                    "Custom AI model tuning",
                    "Dedicated support",
                    "API access",
                    "SSO & advanced security",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <BadgeCheck className="h-5 w-5 text-green-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a href="mailto:ahmedjaafarbadri@gmail.com?subject=JobFit%20Enterprise%20Inquiry">
                  <Button className="w-full" variant="outline" size="lg">
                    Contact Sales
                  </Button>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───── FAQ ───── */}
      <section id="faq" className="py-24 border-t">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="text-center text-muted-foreground mb-12 text-lg">
              Everything you need to know about JobFit.
            </p>
          </Reveal>
          <Reveal delay={2}>
            <div className="rounded-xl border bg-card px-6 divide-y">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  question={faq.q}
                  answer={faq.a}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───── Footer ───── */}
      <footer className="border-t bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
            <div className="space-y-4">
              <h3 className="font-bold text-lg">JobFit</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                AI-powered resume optimization that helps you land more
                interviews by tailoring your resume for every job.
              </p>
            </div>

            <div className="space-y-4 sm:ml-auto">
              <h4 className="font-semibold text-sm">Product</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <a
                    href="/#features"
                    className="hover:text-foreground transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="/#how-it-works"
                    className="hover:text-foreground transition-colors"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href="/#testimonials"
                    className="hover:text-foreground transition-colors"
                  >
                    Testimonials
                  </a>
                </li>
                <li>
                  <a
                    href="/#pricing"
                    className="hover:text-foreground transition-colors"
                  >
                    Pricing
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-4 sm:ml-auto">
              <h4 className="font-semibold text-sm">Support</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <a
                    href="/#faq"
                    className="hover:text-foreground transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-4 sm:ml-auto">
              <h4 className="font-semibold text-sm">Contact</h4>
              <div className="flex gap-3">
                <a
                  href="https://www.linkedin.com/in/ahmedG3far44"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-9 h-9 rounded-lg border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-all hover:-translate-y-0.5"
                  aria-label="LinkedIn"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href="mailto:ahmedjaafarbadri@gmail.com"
                  className="flex items-center justify-center w-9 h-9 rounded-lg border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-all hover:-translate-y-0.5"
                  aria-label="Email"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>
              &copy; {new Date().getFullYear()} JobFit. All rights reserved.
            </p>
            <p>
              Developed by{" "}
              <a
                href="https://www.linkedin.com/in/ahmedG3far44"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:text-primary transition-colors underline underline-offset-4"
              >
                @ahmedG3far44
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
