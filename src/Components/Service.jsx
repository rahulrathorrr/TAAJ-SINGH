import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const staggerList = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const listItem = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
};

const Service = () => {
  return (
    <div className="w-full font-sans bg-slate-50 overflow-hidden">

      {/* --- PAGE HEADER (Dark + Glow) --- */}
      <section className="relative pt-32 pb-24 flex items-center justify-center bg-slate-950 overflow-hidden text-white min-h-[50vh]">
        <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="relative max-w-5xl mx-auto px-6 text-center z-10">
          <motion.h1 initial="hidden" animate="visible" variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold leading-tight mb-8">
            Services Built for Real Problems
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
            We focus on six core areas - and we focus on doing each one exceptionally well.
          </motion.p>
        </div>
      </section>

      {/* --- SERVICE 01: Web Development (Light) --- */}
      <section className="py-24 bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}>
            <h2 className="text-4xl md:text-5xl font-black mb-6">01 - Web Development</h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Your website is usually the first conversation your product has with the world. We build that conversation to perform - not just look good on a design preview.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We handle everything from lightweight landing pages to complex, data-driven web applications. Every build is mobile-first, SEO-structured, and optimised for real-world load conditions.
            </p>
            
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4">What's included:</h3>
              <motion.ul variants={staggerList} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
                {[
                  "Custom design aligned to your brand and goals",
                  "Fully responsive across all screen sizes and devices",
                  "Content Management System integration where needed",
                  "Performance tuning and fast load times",
                  "SEO-ready structure, sitemap, and metadata setup",
                  "Form integrations, analytics, and third-party tool connections",
                  "30-day post-launch support"
                ].map((item, i) => (
                  <motion.li key={i} variants={listItem} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="text-blue-600 mt-1 flex-shrink-0" size={20} />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
            <p className="text-slate-500 font-medium">
              <span className="text-slate-900 font-bold">Built with:</span> React, Next.js, Node.js, WordPress, MongoDB, PostgreSQL, and more.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="relative">
            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" alt="Web Development" className="rounded-2xl shadow-2xl" />
          </motion.div>
        </div>
      </section>

      {/* --- SERVICE 02: Mobile App Development (Dark) --- */}
      <section className="py-24 bg-slate-900 text-white relative">
        <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="order-2 lg:order-1">
            <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800" alt="Mobile App Development" className="rounded-2xl shadow-2xl shadow-indigo-900/50" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp} className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-blue-400">02 - Mobile App Development</h2>
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              Mobile is where your users are. We build cross-platform apps for iOS and Android that feel native, perform smoothly, and hold user attention beyond the first session.
            </p>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              We take you from wireframe to app store - managing backend APIs, authentication, push notifications, and everything in between.
            </p>
            
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4 text-white">What's included:</h3>
              <motion.ul variants={staggerList} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
                {[
                  "Cross-platform iOS and Android development",
                  "Native-level performance through Flutter or React Native",
                  "Backend API development and third-party integrations",
                  "User authentication and secure session management",
                  "Push notification and in-app messaging setup",
                  "App Store and Google Play submission support",
                  "Version management and post-launch update cycles"
                ].map((item, i) => (
                  <motion.li key={i} variants={listItem} className="flex items-start gap-3 text-slate-400">
                    <CheckCircle2 className="text-blue-500 mt-1 flex-shrink-0" size={20} />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
            <p className="text-slate-400 font-medium">
              <span className="text-white font-bold">Built with:</span> Flutter, React Native, Firebase, REST APIs, and more.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- SERVICE 03: Cloud Solutions (Light) --- */}
      <section className="py-24 bg-slate-50 text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}>
            <h2 className="text-4xl md:text-5xl font-black mb-6">03 - Cloud Solutions</h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Modern applications need modern infrastructure - infrastructure that scales automatically, recovers from failure, and does not cost a fortune to run.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We design and deploy cloud setups that are reliable, cost-efficient, and properly monitored from the start. Whether you are moving off shared hosting or setting up production infrastructure for the first time, we handle the full setup.
            </p>
            
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4">What's included:</h3>
              <motion.ul variants={staggerList} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
                {[
                  "Cloud architecture design for your specific workload",
                  "Containerised deployments with Docker and Kubernetes",
                  "CI/CD pipeline setup for automated, reliable deployments",
                  "Auto-scaling and load balancing configuration",
                  "Uptime monitoring, alerting, and logging dashboards",
                  "Database backup and disaster recovery planning",
                  "Cost audit and resource optimisation reviews"
                ].map((item, i) => (
                  <motion.li key={i} variants={listItem} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="text-blue-600 mt-1 flex-shrink-0" size={20} />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
            <p className="text-slate-500 font-medium">
              <span className="text-slate-900 font-bold">Built with:</span> Docker, Kubernetes, Linux, Nginx, CI/CD tooling, and more.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="relative">
            <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800" alt="Cloud Infrastructure" className="rounded-2xl shadow-2xl" />
          </motion.div>
        </div>
      </section>

      {/* --- SERVICE 04: UI/UX Design (Dark) --- */}
      <section className="py-24 bg-slate-950 text-white relative border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="order-2 lg:order-1">
            <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800" alt="UI/UX Design" className="rounded-2xl shadow-2xl shadow-blue-900/40" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp} className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-purple-400">04 - UI/UX Design</h2>
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              Great design reduces friction. It makes the right action obvious, keeps users oriented, and builds trust without them even noticing. We design interfaces with real users in mind - not award submissions.
            </p>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              From your first user flow sketch to a complete, handoff-ready design system, we bring structure and clarity to how your product looks and works.
            </p>
            
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4 text-white">What's included:</h3>
              <motion.ul variants={staggerList} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
                {[
                  "User research and persona development",
                  "Information architecture and user flow mapping",
                  "Wireframes and low-fidelity prototypes",
                  "High-fidelity visual design in Figma",
                  "Interactive prototypes for user testing",
                  "Design system and component library creation",
                  "Developer-ready handoff assets and documentation"
                ].map((item, i) => (
                  <motion.li key={i} variants={listItem} className="flex items-start gap-3 text-slate-400">
                    <CheckCircle2 className="text-purple-500 mt-1 flex-shrink-0" size={20} />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
            <p className="text-slate-400 font-medium">
              <span className="text-white font-bold">Designed with:</span> Figma, accessibility-first principles, and real usability thinking.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- SERVICE 05: Custom Software Development (Light) --- */}
      <section className="py-24 bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}>
            <h2 className="text-4xl md:text-5xl font-black mb-6">05 - Custom Software Development</h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Off-the-shelf software almost never fits the way your team actually works. When you need something built specifically for your processes, your data, and your users - we build it from the ground up.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              From internal tools and workflow automation to full-scale SaaS products, we own the full development lifecycle: scoping, building, testing, and delivering.
            </p>
            
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4">What's included:</h3>
              <motion.ul variants={staggerList} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
                {[
                  "Requirements workshops and detailed scoping sessions",
                  "System architecture and technical design documentation",
                  "Agile, sprint-based development with regular check-ins",
                  "Third-party API, payment gateway, and platform integrations",
                  "Automated testing and comprehensive QA",
                  "Full technical documentation and developer handover notes",
                  "Post-launch support and planned iteration cycles"
                ].map((item, i) => (
                  <motion.li key={i} variants={listItem} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="text-blue-600 mt-1 flex-shrink-0" size={20} />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
            <p className="text-slate-500 font-medium">
              <span className="text-slate-900 font-bold">Built with:</span> Python, Node.js, Vue.js, PostgreSQL, MySQL, and more.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="relative">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" alt="Software Development Team" className="rounded-2xl shadow-2xl" />
          </motion.div>
        </div>
      </section>

      {/* --- SERVICE 06: IT Consulting (Dark) --- */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="order-2 lg:order-1">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" alt="IT Consulting" className="rounded-2xl shadow-2xl shadow-slate-950" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp} className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-emerald-400">06 - IT Consulting</h2>
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              Sometimes the most valuable thing we can offer is not code - it is clarity. A clear-eyed review of your current technology setup, your decisions, and your roadmap can save you months of expensive detours.
            </p>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              We work best with teams that are evaluating their stack, planning a new product, or trying to fix a system that has started to hold them back.
            </p>
            
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4 text-white">What's included:</h3>
              <motion.ul variants={staggerList} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-3">
                {[
                  "Technology stack review and tailored recommendations",
                  "Product roadmap planning and feature prioritisation sessions",
                  "Codebase and system architecture audit",
                  "Vendor, platform, and tooling selection guidance",
                  "Development team process review and improvement",
                  "Security posture assessment",
                  "Written reports with clear, actionable next steps"
                ].map((item, i) => (
                  <motion.li key={i} variants={listItem} className="flex items-start gap-3 text-slate-400">
                    <CheckCircle2 className="text-emerald-500 mt-1 flex-shrink-0" size={20} />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- SECTION: Engagement Types (Light Card Grid) --- */}
      <section className="py-24 bg-slate-100 text-slate-900 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-4xl md:text-6xl font-black mb-16 text-center">
            How We Can Work Together
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Fixed-Scope Project", text: "You have a clear deliverable. We scope it, quote it, build it, and deliver it on time. Ideal for MVPs, redesigns, and defined features." },
              { title: "Monthly Retainer", text: "You need ongoing development availability each month. We commit dedicated hours and work through your priorities in rolling sprints." },
              { title: "Consulting Session", text: "You need expert input without committing to a full build. Strategy sessions, audits, and second opinions - flexible and focused." }
            ].map((type, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                <h3 className="text-2xl font-bold mb-4 text-blue-600">{type.title}</h3>
                <p className="text-lg text-slate-600 leading-relaxed">{type.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION: CTA Band (Dark + Glow) --- */}
      <section className="relative py-32 bg-slate-950 text-white overflow-hidden text-center">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[50rem] h-[50rem] bg-blue-600/20 rounded-full blur-[150px]"></div>
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-5xl md:text-7xl font-black mb-8">
            Not Sure Which Service Fits?
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-2xl text-slate-300 mb-10">
            Tell us what you are trying to solve. We will point you in the right direction - even if the right direction is not us.
          </motion.p>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <Link to="/contact" className="px-10 py-5 bg-white text-slate-950 hover:bg-slate-200 text-2xl font-bold rounded-full transition-all inline-flex items-center gap-3 shadow-[0_0_40px_rgba(255,255,255,0.3)]">
              → Talk to Us
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Service;