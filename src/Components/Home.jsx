import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Smartphone, Cloud, PenTool, Terminal, Lightbulb } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Home = () => {
  return (
    <div className="w-full font-sans bg-slate-50 overflow-hidden">
      
      {/* --- HERO SECTION (Dark + Glow Effect) --- */}
      <section className="relative min-h-screen flex items-center justify-center bg-slate-950 pt-24 overflow-hidden text-white">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-purple-600/20 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="z-10">
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-8">
              We Build Digital Products That Move Fast and Last Long
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed">
              Taaj Singh OPC is a Ludhiana-born IT startup turning sharp ideas into real, working digital products - websites, apps, software, and cloud-ready solutions built for the way modern businesses actually operate.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link to="/about" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-xl font-semibold rounded-full flex items-center gap-2 transition-all w-max">
                → See What We Build
              </Link>
              <Link to="/contact" className="px-8 py-4 bg-transparent border border-white hover:bg-white hover:text-slate-900 text-white text-xl font-semibold rounded-full flex items-center gap-2 transition-all w-max">
                → Let's Talk
              </Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative z-10 hidden lg:block">
            <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800" alt="Coding Setup" className="rounded-2xl shadow-2xl shadow-blue-900/50" />
          </motion.div>
        </div>
      </section>

      {/* --- TRUST BAR (Beneath Hero) --- */}
      <div className="w-full bg-blue-600 text-white py-4 border-b border-blue-700 shadow-inner">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm md:text-base font-medium tracking-wide">
          Incorporated 1st January 2026 · Ludhiana, Punjab · India · taajsinghopc.in
        </div>
      </div>

      {/* --- SECTION: What We Do (Light) --- */}
      <section className="py-24 bg-white text-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="max-w-4xl">
            <h2 className="text-4xl md:text-6xl font-black mb-8">The Short Version</h2>
            <p className="text-2xl md:text-3xl text-slate-600 leading-relaxed">
              We are a focused IT startup that builds digital things - fast, clean, and built to scale. No unnecessary layers. No fluff. Just sharp tech delivered by people who genuinely care about the outcome.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- SECTION: Services Snapshot (Dark) --- */}
      <section className="py-24 bg-slate-900 text-white relative">
        <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-4xl md:text-6xl font-black mb-16">
            Six Things We Do Really Well
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
            {[
              { title: "01 - Web Development", desc: "Responsive, conversion-focused websites and web applications built for real users, not just demo screens.", icon: <Globe size={40} className="text-blue-400"/> },
              { title: "02 - Mobile App Development", desc: "iOS and Android apps that feel native, perform brilliantly, and keep users coming back.", icon: <Smartphone size={40} className="text-blue-400"/> },
              { title: "03 - Cloud Solutions", desc: "Scalable infrastructure that grows with you - set up right from day one so you never have to rebuild it.", icon: <Cloud size={40} className="text-blue-400"/> },
              { title: "04 - UI/UX Design", desc: "Interfaces designed around how people actually think and tap - not how designers wish they did.", icon: <PenTool size={40} className="text-blue-400"/> },
              { title: "05 - Custom Software Development", desc: "Software built specifically around your workflow - because off-the-shelf tools almost never fit perfectly.", icon: <Terminal size={40} className="text-blue-400"/> },
              { title: "06 - IT Consulting", desc: "Honest technology advice from people who build things, not just talk about them.", icon: <Lightbulb size={40} className="text-blue-400"/> }
            ].map((service, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-blue-500 transition-colors">
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-lg text-slate-400">{service.desc}</p>
              </motion.div>
            ))}
          </div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <Link to="/service" className="text-2xl font-bold text-blue-400 hover:text-blue-300 flex items-center gap-2 w-max">
              → Explore All Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* --- SECTION: Why Taaj Singh OPC (Light) --- */}
      <section className="py-24 bg-slate-100 text-slate-900">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" alt="Team Collaboration" className="rounded-2xl shadow-xl" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="text-4xl md:text-6xl font-black mb-12">Why Work With Us</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-2">We Think Like Builders</h3>
                <p className="text-lg text-slate-600">Every product decision we make comes from a builder's mindset - what works, what scales, and what will still make sense six months from now.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">We Move Without Wasting Time</h3>
                <p className="text-lg text-slate-600">Lean processes and direct communication mean your project moves faster without quality taking the hit.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">We Are Invested in Your Outcome</h3>
                <p className="text-lg text-slate-600">We do not just hand over code and disappear. We stay accountable to the result, not just the deliverable.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">We Keep Things Transparent</h3>
                <p className="text-lg text-slate-600">You always know what is being built, why it is being built, and when it will be ready. No surprises.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- SECTION: How We Work (Dark Mix) --- */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-4xl md:text-6xl font-black mb-16 text-center">
            From Idea to Launch - Here Is How It Goes
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "Step 1 - Discovery", desc: "We dig into your idea, your users, and your goals. We ask the uncomfortable questions early so we do not hit them mid-build." },
              { step: "Step 2 - Design & Plan", desc: "Wireframes, architecture, and a clear roadmap. You know exactly what is getting built and in what order before a single line of code is written." },
              { step: "Step 3 - Build & Test", desc: "Iterative development with regular demos. You see progress in real time - not at the very end when changes cost the most." },
              { step: "Step 4 - Launch & Support", desc: "We deploy, monitor, and stay close post-launch. Your first 30 days live are covered by us." }
            ].map((item, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-slate-800 p-8 rounded-2xl border-t-4 border-blue-500">
                <h3 className="text-xl font-bold mb-4 text-blue-400">{item.step}</h3>
                <p className="text-lg text-slate-300">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION: Numbers (Light) --- */}
      <section className="py-24 bg-white text-slate-900">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-4xl md:text-6xl font-black mb-16">
            Taaj Singh OPC at a Glance
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { value: "6+", label: "Core Services Offered" },
              { value: "1st Jan 2026", label: "Date of Incorporation" },
              { value: "Ludhiana, Punjab", label: "Where We Are Based" },
              { value: "1 Day", label: "Typical Enquiry Response Time" }
            ].map((stat, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                <div className="text-4xl md:text-5xl font-black text-blue-600 mb-4">{stat.value}</div>
                <div className="text-xl text-slate-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION: CTA Band (Dark + Glow) --- */}
      <section className="relative py-24 bg-slate-950 text-white overflow-hidden text-center">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[50rem] h-[50rem] bg-blue-600/20 rounded-full blur-[150px]"></div>
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-5xl md:text-7xl font-black mb-8">
            Got a Project Worth Building?
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-2xl text-slate-300 mb-10">
            Tell us what you are solving. We will tell you honestly whether we are the right team for it - and if we are, we will show you exactly how we would approach it.
          </motion.p>
          <Link to="/contact" className="px-10 py-5 bg-white text-slate-950 hover:bg-slate-200 text-2xl font-bold rounded-full transition-all inline-flex items-center justify-center gap-3 shadow-[0_0_40px_rgba(255,255,255,0.3)] w-max mx-auto">
            → Start a Conversation
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;