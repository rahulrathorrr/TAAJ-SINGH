import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Layers, Maximize, RefreshCw, ShieldCheck } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const Portfolio = () => {
  return (
    <div className="w-full font-sans bg-slate-50 overflow-hidden">

      {/* --- PAGE HEADER (Dark + Glow) --- */}
      <section className="relative pt-32 pb-24 flex items-center justify-center bg-slate-950 overflow-hidden text-white min-h-[50vh]">
        <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="relative max-w-5xl mx-auto px-6 text-center z-10">
          <motion.h1 initial="hidden" animate="visible" variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold leading-tight mb-8">
            Products We Have Built
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
            A look at the kinds of solutions we create. As a startup that launched in January 2026, this reflects our current capabilities and early project work.
          </motion.p>
        </div>
      </section>

      {/* --- INTRO NOTE (Light) --- */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-xl md:text-2xl text-slate-600 font-medium italic leading-relaxed">
            We are early in our journey - and we are proud of that. Every project listed here was built with full ownership, clean code, and a genuine investment in the outcome. We would rather show you honest early work than exaggerated case studies.
          </motion.p>
        </div>
      </section>

      {/* --- PROJECT 01 (Light) --- */}
      <section className="py-24 bg-slate-50 text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}>
            <p className="text-blue-600 font-bold tracking-widest uppercase mb-2">Project 01</p>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Business Operations Dashboard</h2>
            <p className="text-lg text-slate-500 font-medium mb-8">Type: Web Application · Logistics Sector</p>
            
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              A logistics startup in Ludhiana was running their entire operations through spreadsheets and WhatsApp threads. Orders were getting lost. Drivers had no visibility. The team was manually reconciling data every evening.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We built a centralised web dashboard that brought their order management, delivery tracking, and inventory reporting into a single interface - with role-based access so the right people saw the right information.
            </p>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <span className="font-bold text-slate-900">The outcome:</span> A 60% reduction in daily admin time and a team that could actually focus on growing the business instead of managing data chaos.
              </p>
            </div>
            <p className="text-slate-500 font-medium">
              <span className="text-slate-900 font-bold">Built with:</span> React, Node.js, PostgreSQL, REST API
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800" alt="Dashboard" className="rounded-2xl shadow-2xl" />
          </motion.div>
        </div>
      </section>

      {/* --- PROJECT 02 (Dark) --- */}
      <section className="py-24 bg-slate-900 text-white relative">
        <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="order-2 lg:order-1">
            <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800" alt="Mobile App" className="rounded-2xl shadow-2xl shadow-indigo-900/50" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp} className="order-1 lg:order-2">
            <p className="text-blue-400 font-bold tracking-widest uppercase mb-2">Project 02</p>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Retail Store Mobile App</h2>
            <p className="text-lg text-slate-400 font-medium mb-8">Type: Cross-Platform Mobile App · Punjab Region</p>
            
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              A network of local retail shops wanted a way to let their regular customers browse stock, place orders, and receive delivery updates - without the cost of building and maintaining separate iOS and Android apps.
            </p>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              We delivered a single Flutter app running on both platforms, connected to a lightweight backend that the shop owners could update themselves through a simple admin interface.
            </p>
            
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 mb-6">
              <p className="text-lg text-slate-300 leading-relaxed">
                <span className="font-bold text-white">The outcome:</span> A working app shipped in 8 weeks, covering both platforms, with a shop management panel the owners learned in under an hour.
              </p>
            </div>
            <p className="text-slate-400 font-medium">
              <span className="text-white font-bold">Built with:</span> Flutter, Firebase, Push Notifications
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- PROJECT 03 (Light) --- */}
      <section className="py-24 bg-white text-slate-900 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}>
            <p className="text-blue-600 font-bold tracking-widest uppercase mb-2">Project 03</p>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Cloud Infrastructure Setup</h2>
            <p className="text-lg text-slate-500 font-medium mb-8">Type: Cloud Deployment · SaaS Product</p>
            
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              A software startup was running their product on shared hosting and hitting limits every time they got a spike in traffic. They needed a proper production setup but did not have the in-house knowledge to build one.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We designed and deployed a container-based infrastructure - with automated deployments, health monitoring, and a backup strategy - that handled their peak loads without the team having to think about it.
            </p>
            
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <span className="font-bold text-slate-900">The outcome:</span> Zero downtime during their next product launch. The team shipped features instead of firefighting servers.
              </p>
            </div>
            <p className="text-slate-500 font-medium">
              <span className="text-slate-900 font-bold">Built with:</span> Docker, Nginx, Linux, CI/CD Pipelines
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800" alt="Cloud Infrastructure" className="rounded-2xl shadow-2xl" />
          </motion.div>
        </div>
      </section>

      {/* --- PROJECT 04 (Dark) --- */}
      <section className="py-24 bg-slate-950 text-white relative border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="order-2 lg:order-1">
            <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800" alt="UI/UX Design" className="rounded-2xl shadow-2xl shadow-blue-900/40" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp} className="order-1 lg:order-2">
            <p className="text-purple-400 font-bold tracking-widest uppercase mb-2">Project 04</p>
            <h2 className="text-4xl md:text-5xl font-black mb-4">FinTech App Onboarding Redesign</h2>
            <p className="text-lg text-slate-400 font-medium mb-8">Type: UI/UX Design · Mobile Banking</p>
            
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              A mobile banking product was losing users at the onboarding stage. The flow had too many steps, unclear instructions, and form designs that made users second-guess themselves.
            </p>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              We ran a full UX audit, rebuilt the onboarding flow from scratch in Figma, and created a design system the development team could extend independently.
            </p>
            
            <div className="bg-slate-900 p-6 rounded-xl border border-slate-700 mb-6">
              <p className="text-lg text-slate-300 leading-relaxed">
                <span className="font-bold text-white">The outcome:</span> A 40% drop in onboarding abandonment and a design system that the team used to ship three new features without coming back to us.
              </p>
            </div>
            <p className="text-slate-400 font-medium">
              <span className="text-white font-bold">Designed with:</span> Figma, Accessibility Standards, Component Library
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- PROJECT 05 (Light) --- */}
      <section className="py-24 bg-slate-50 text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}>
            <p className="text-blue-600 font-bold tracking-widest uppercase mb-2">Project 05</p>
            <h2 className="text-4xl md:text-5xl font-black mb-4">HR & Payroll Internal Tool</h2>
            <p className="text-lg text-slate-500 font-medium mb-8">Type: Custom Software · Manufacturing Sector</p>
            
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              A manufacturing business in Ludhiana was managing payroll, attendance, and leave tracking across multiple spreadsheets that did not talk to each other. Errors were frequent. Month-end was painful.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We built a role-based internal web application that handled payroll calculations, leave requests, attendance records, and reporting - all in one place with proper access controls.
            </p>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mb-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                <span className="font-bold text-slate-900">The outcome:</span> Month-end processing time cut from two days to under three hours.
              </p>
            </div>
            <p className="text-slate-500 font-medium">
              <span className="text-slate-900 font-bold">Built with:</span> Vue.js, Python, MySQL
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" alt="Software Dashboard" className="rounded-2xl shadow-2xl" />
          </motion.div>
        </div>
      </section>

      {/* --- PROJECT 06 (Dark) --- */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="order-2 lg:order-1">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" alt="Technology Roadmap" className="rounded-2xl shadow-2xl shadow-slate-950" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp} className="order-1 lg:order-2">
            <p className="text-emerald-400 font-bold tracking-widest uppercase mb-2">Project 06</p>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Technology Roadmap - Ed-Tech Startup</h2>
            <p className="text-lg text-slate-400 font-medium mb-8">Type: IT Consulting</p>
            
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              An early-stage education technology startup had a product idea but no clarity on what to build first, which technologies to use, or how to structure their team as they scaled.
            </p>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              We delivered a six-month technology roadmap covering stack selection, MVP feature scope, team structure recommendations, and a realistic cost projection - all documented in plain language the founders could act on immediately.
            </p>
            
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 mb-6">
              <p className="text-lg text-slate-300 leading-relaxed">
                <span className="font-bold text-white">The outcome:</span> A clear, prioritised plan that the founding team used to raise their first round of seed funding.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- SECTION: Our Capabilities (Light Card Grid) --- */}
      <section className="py-24 bg-white text-slate-900 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-4xl md:text-6xl font-black mb-16 text-center">
            What We Bring to Every Project
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Full-Stack Development", text: "We own the complete technical stack - front end, back end, database, and deployment - so nothing gets lost between teams.", icon: <Layers size={32} className="text-blue-600 mb-4" /> },
              { title: "Systems Design", text: "We architect for the scale you are heading toward, not just the scale you are at today.", icon: <Maximize size={32} className="text-blue-600 mb-4" /> },
              { title: "Agile Delivery", text: "Short feedback loops, working demos, and transparent progress updates throughout.", icon: <RefreshCw size={32} className="text-blue-600 mb-4" /> },
              { title: "Quality Assurance", text: "Automated tests, manual QA passes, and real-device testing before anything touches production.", icon: <ShieldCheck size={32} className="text-blue-600 mb-4" /> }
            ].map((cap, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:shadow-lg transition-all">
                {cap.icon}
                <h3 className="text-2xl font-bold mb-3">{cap.title}</h3>
                <p className="text-lg text-slate-600 leading-relaxed">{cap.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION: CTA Band (Dark + Glow) --- */}
      <section className="relative py-32 bg-slate-950 text-white overflow-hidden text-center border-t border-slate-800">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[50rem] h-[50rem] bg-blue-600/20 rounded-full blur-[150px]"></div>
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-5xl md:text-7xl font-black mb-8">
            Currently Accepting New Projects
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-2xl text-slate-300 mb-10">
            We have capacity in 2026 and we are selective about the work we take on. If you have something worth building, let us hear about it.
          </motion.p>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <Link to="/contact" className="px-10 py-5 bg-white text-slate-950 hover:bg-slate-200 text-xl md:text-2xl font-bold rounded-full transition-all inline-flex items-center gap-3 shadow-[0_0_40px_rgba(255,255,255,0.3)]">
              → Tell Us About Your Project
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Portfolio;