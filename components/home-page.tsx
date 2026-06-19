"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Transition } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Gem,
  Home,
  LampCeiling,
  Layers3,
  Lightbulb,
  PanelsTopLeft,
  Phone,
  Sparkles,
  Tv,
} from "lucide-react";

const phone = "+91 91627 72469";
const phoneHref = "tel:+919162772469";
const whatsappHref =
  "https://wa.me/919162772469?text=Hello%20Iqbal%20Traders%20%26%20Interior%2C%20I%20would%20like%20to%20discuss%20an%20interior%20project.";

const navItems = [
  ["Work", "#work"],
  ["Services", "#services"],
  ["Showcase", "#showcase"],
  ["Contact", "#contact"],
];

const featuredImages = [
  { src: "/projects/iqbal-1.png", alt: "Luxury living room interior with warm lighting", height: "h-[420px]" },
  { src: "/projects/iqbal-2.png", alt: "Modern ceiling and designer lighting interior", height: "h-[520px]" },
  { src: "/projects/iqbal-3.png", alt: "Elegant interior wall and seating design", height: "h-[360px]" },
  { src: "/projects/iqbal-4.png", alt: "Premium TV unit and wall panel design", height: "h-[500px]" },
  { src: "/projects/iqbal-5.png", alt: "Warm luxury interior lighting and wood finishes", height: "h-[390px]" },
  { src: "/projects/iqbal-6.png", alt: "Contemporary interior design with refined details", height: "h-[470px]" },
];

const services = [
  { title: "Interior Design", icon: Home },
  { title: "False Ceiling", icon: Layers3 },
  { title: "Designer Lighting", icon: Lightbulb },
  { title: "Jhumar Lights", icon: LampCeiling },
  { title: "TV Unit Design", icon: Tv },
  { title: "Decorative Partitions", icon: PanelsTopLeft },
];

const showcase = [
  {
    image: "/projects/iqbal-4.png",
    title: "Modern Wall Panel & TV Units",
    text: "Clean geometry, rich textures and integrated lighting for a polished living experience.",
  },
  {
    image: "/projects/iqbal-2.png",
    title: "False Ceiling With Designer Lighting",
    text: "Layered ceiling profiles and warm illumination designed to make the room feel refined.",
  },
  {
    image: "/projects/iqbal-5.png",
    title: "Luxury Residential Interiors",
    text: "Balanced materials, calm color palettes and detailed finishing for everyday elegance.",
  },
];

const why = [
  ["Custom Designs", "Tailored concepts for homes and commercial spaces."],
  ["Premium Materials", "Refined finishes selected for durability and presence."],
  ["Expert Installation", "Precise execution across ceiling, lighting and panels."],
  ["Customer Satisfaction", "Clear guidance from first idea to final handover."],
];

const smoothTransition: Transition = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1],
};

const fadeUp = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: smoothTransition,
};

export function HomePage() {
  return (
    <main className="overflow-hidden bg-white">
      <Hero />
      <FeaturedWork />
      <Services />
      <ProjectShowcase />
      <WhyChooseUs />
      <ContactCta />
      <Footer />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0F172A] text-white">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/iqbal-hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-mask absolute inset-0" />

      <header className="luxury-shell absolute left-1/2 top-0 z-20 flex -translate-x-1/2 items-center justify-between py-6">
        <a href="#" className="group leading-none" aria-label="Iqbal Traders & Interior home">
          <span className="block text-sm font-semibold uppercase tracking-[0.28em] text-white">
            Iqbal
          </span>
          <span className="mt-1 block text-[11px] uppercase tracking-[0.35em] text-white/68">
            Traders & Interior
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.24em] text-white/76 md:flex">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} className="transition hover:text-[#D4AF37]">
              {label}
            </a>
          ))}
        </nav>
        <a
          href={phoneHref}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/18 bg-white/8 text-white backdrop-blur transition hover:border-[#D4AF37]/70 hover:text-[#D4AF37] md:h-auto md:w-auto md:gap-2 md:px-5 md:py-3"
          aria-label={`Call ${phone}`}
        >
          <Phone className="h-4 w-4" />
          <span className="hidden text-sm md:inline">{phone}</span>
        </a>
      </header>

      <div className="luxury-shell relative z-10 flex min-h-screen items-center pb-20 pt-28">
        <motion.div
          className="max-w-4xl"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-8 h-px w-32 gold-line" />
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.34em] text-[#D4AF37]">
            Modern Interior Design For Elegant Living
          </p>
          <h1 className="font-display max-w-4xl text-balance text-5xl leading-[0.96] text-white sm:text-7xl lg:text-[92px]">
            Transform Your Home Into A Modern Masterpiece
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
            Premium Interior Design, False Ceilings, Designer Lighting, Decorative
            Partitions & Luxury Interiors.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-3 bg-white px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#0F172A] transition hover:bg-[#D4AF37]"
            >
              View Projects <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={phoneHref}
              className="inline-flex items-center justify-center gap-3 border border-white/24 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white backdrop-blur transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              Call Now <Phone className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-7 text-sm uppercase tracking-[0.22em] text-white/70">{phone}</p>
        </motion.div>
      </div>

      <motion.a
        href="#work"
        className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-white/62"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        Scroll
        <span className="h-12 w-px bg-gradient-to-b from-[#D4AF37] to-transparent" />
      </motion.a>
    </section>
  );
}

function FeaturedWork() {
  return (
    <section id="work" className="bg-white py-24 sm:py-32">
      <div className="luxury-shell">
        <motion.div {...fadeUp} className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
              Featured Projects
            </p>
            <h2 className="font-display text-4xl text-[#111827] sm:text-6xl">Featured Projects</h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-[#6B7280]">
            Designed to elevate everyday living.
          </p>
        </motion.div>
        <div className="masonry">
          {featuredImages.map((image, index) => (
            <motion.figure
              key={image.src}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.04 }}
              className={`masonry-item group relative overflow-hidden bg-[#0F172A] ${image.height}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1040px) 33vw, (min-width: 720px) 50vw, 100vw"
                className="object-cover transition duration-[1400ms] ease-out group-hover:scale-105"
                priority={index < 2}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/36 via-transparent to-transparent opacity-80" />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-[#F8F6F1] py-24 sm:py-32">
      <div className="luxury-shell">
        <motion.div {...fadeUp} className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
            Services
          </p>
          <h2 className="font-display text-4xl text-[#111827] sm:text-6xl">
            Crafted Details For Refined Spaces
          </h2>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, icon: Icon }, index) => (
            <motion.div
              key={title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.05 }}
              className="group border border-white/70 bg-white/62 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur"
            >
              <div className="mb-9 inline-flex h-12 w-12 items-center justify-center bg-[#0F172A] text-[#D4AF37] shadow-[0_14px_38px_rgba(212,175,55,0.24)] transition group-hover:bg-[#D4AF37] group-hover:text-[#0F172A]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-[#111827]">{title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectShowcase() {
  return (
    <section id="showcase" className="bg-white py-24 sm:py-32">
      <div className="luxury-shell">
        <motion.div {...fadeUp} className="mb-16 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
            Project Showcase
          </p>
          <h2 className="font-display text-4xl text-[#111827] sm:text-6xl">
            Luxury In The Details
          </h2>
        </motion.div>
        <div className="space-y-20">
          {showcase.map((item, index) => (
            <motion.article
              key={item.title}
              {...fadeUp}
              className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                index % 2 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="relative h-[420px] overflow-hidden bg-[#0F172A] shadow-[0_28px_90px_rgba(15,23,42,0.16)] sm:h-[560px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_20%,rgba(212,175,55,0.24),transparent_32%)]" />
              </div>
              <div className="max-w-xl">
                <span className="mb-8 inline-flex h-12 w-12 items-center justify-center bg-[#F8F6F1] text-[#D4AF37]">
                  <Sparkles className="h-5 w-5" />
                </span>
                <h3 className="font-display text-3xl leading-tight text-[#111827] sm:text-5xl">
                  {item.title}
                </h3>
                <p className="mt-6 text-lg leading-8 text-[#6B7280]">{item.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="bg-[#0F172A] py-24 text-white sm:py-32">
      <div className="luxury-shell">
        <motion.div {...fadeUp} className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-display max-w-2xl text-4xl leading-tight sm:text-6xl">
            A Premium Process, Built On Trust
          </h2>
          <Gem className="h-12 w-12 text-[#D4AF37]" />
        </motion.div>
        <div className="grid border-t border-white/12 md:grid-cols-2">
          {why.map(([title, text], index) => (
            <motion.div
              key={title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.04 }}
              className="border-b border-white/12 py-10 md:px-8 md:odd:border-r"
            >
              <CheckCircle2 className="mb-8 h-6 w-6 text-[#D4AF37]" />
              <h3 className="font-display text-3xl text-white sm:text-4xl">{title}</h3>
              <p className="mt-4 max-w-md leading-7 text-white/64">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactCta() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#080D18] py-24 text-white sm:py-32">
      <div className="absolute inset-0 opacity-50">
        <Image
          src="/projects/iqbal-6.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#080D18_0%,rgba(8,13,24,0.92)_40%,rgba(8,13,24,0.68)_100%)]" />
      <div className="absolute right-0 top-0 h-72 w-72 bg-[#D4AF37]/20 blur-3xl" />

      <motion.div {...fadeUp} className="luxury-shell relative z-10">
        <BadgeCheck className="mb-8 h-12 w-12 text-[#D4AF37]" />
        <h2 className="font-display max-w-3xl text-balance text-5xl leading-tight sm:text-7xl">
          Let&apos;s Design Your Dream Space
        </h2>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href={phoneHref}
            className="inline-flex items-center justify-center gap-3 bg-[#D4AF37] px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#0F172A] transition hover:bg-white"
          >
            Call Now <Phone className="h-4 w-4" />
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-3 border border-white/24 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            WhatsApp Us <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="mt-14 grid gap-6 text-white/74 md:grid-cols-2">
          <p className="max-w-md leading-8">
            Deoghar Road Near Dubey Nursing Home<br />
            Jamua, Giridih<br />
            Jharkhand, India 815318
          </p>
          <p className="text-2xl font-semibold text-white md:text-right">{phone}</p>
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white py-12 text-[#111827]">
      <div className="luxury-shell flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <Building2 className="h-5 w-5 text-[#D4AF37]" />
            <p className="font-semibold uppercase tracking-[0.22em]">Iqbal Traders & Interior</p>
          </div>
          <p className="max-w-sm leading-7 text-[#6B7280]">
            Deoghar Road Near Dubey Nursing Home, Jamua, Giridih, Jharkhand, India 815318
          </p>
          <a href={phoneHref} className="mt-4 block font-semibold text-[#0F172A]">
            {phone}
          </a>
        </div>
        <nav className="flex flex-wrap gap-x-7 gap-y-3 text-sm uppercase tracking-[0.2em] text-[#6B7280]">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} className="transition hover:text-[#D4AF37]">
              {label}
            </a>
          ))}
        </nav>
      </div>
      <div className="luxury-shell mt-10 border-t border-[#111827]/10 pt-6 text-xs uppercase tracking-[0.2em] text-[#6B7280]">
        Copyright {new Date().getFullYear()} Iqbal Traders & Interior. All rights reserved.
      </div>
    </footer>
  );
}
