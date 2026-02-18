import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Target, Shield, Users, Zap, CheckCircle, Globe } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const About = () => {
  return (
    <div className="w-full font-sans bg-slate-50 overflow-hidden">

      {/* --- PAGE HEADER (Dark + Glow) --- */}
      <section className="relative pt-32 pb-24 flex items-center justify-center bg-slate-950 overflow-hidden text-white min-h-[60vh]">
        <div className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[20rem] h-[20rem] bg-purple-600/20 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
          <motion.h1 initial="hidden" animate="visible" variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            We Are Builders at Heart
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="text-2xl text-blue-400 font-medium tracking-wide">
            About Taaj Singh OPC Private Limited
          </motion.p>
        </div>
      </section>

      {/* --- SECTION: Our Story (Light) --- */}
      <section className="py-24 bg-white text-slate-900">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp} className="order-2 lg:order-1 relative">
            <div className="absolute -inset-4 bg-slate-100 rounded-3xl transform -rotate-3 -z-10"></div>
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" alt="Office Space" className="rounded-2xl shadow-2xl" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerContainer} className="order-1 lg:order-2">
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-black mb-10 text-slate-900">
              It Started With a Simple Idea
            </motion.h2>
            <div className="space-y-6 text-lg md:text-xl text-slate-600 leading-relaxed">
              <motion.p variants={fadeInUp}>
                Taaj Singh OPC Private Limited was incorporated on 1st January 2026 in Ludhiana, Punjab - one of India's most industrious cities. The name "Taaj" means Crown, and it represents exactly what we aim for with every product we ship: the highest version of what something can be.
              </motion.p>
              <motion.p variants={fadeInUp}>
                We did not start this to become another faceless IT outfit. We started it because we saw a clear gap - too many growing teams and ambitious founders were struggling to access quality technology without going through slow, expensive, and often indifferent vendors.
              </motion.p>
              <motion.p variants={fadeInUp} className="font-semibold text-slate-900 text-2xl">
                We exist to be the alternative to that.
              </motion.p>
              <motion.p variants={fadeInUp}>
                Our setup is intentional. As a One Person Company, we are lean, direct, and fully accountable. No layers between you and the people actually doing the work. When you reach out to Taaj Singh OPC, you speak to the same people building your product.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- SECTION: Our Mission (Dark + Big Quote) --- */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-3xl md:text-5xl font-black mb-12 text-blue-400">
            What We Are Here to Do
          </motion.h2>
          <motion.blockquote initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-3xl md:text-5xl font-bold leading-tight mb-12 italic text-slate-200">
            "Make powerful, scalable technology accessible to every team with a real problem worth solving - without unnecessary gatekeeping, bloated processes, or inflated costs."
          </motion.blockquote>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-xl md:text-2xl text-slate-400">
            That is the mission. Everything we build, every conversation we have, and every decision we make gets measured against it.
          </motion.p>
        </div>
      </section>

      {/* --- SECTION: Our Values (Light Background + Grid) --- */}
      <section className="py-24 bg-slate-100 text-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-4xl md:text-6xl font-black mb-16 text-center">
            What We Stand For
          </motion.h2>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Build With Intention", text: "We do not ship features to check boxes. Every line of code, every screen, every integration has a purpose that ties back to your actual goal.", icon: <Target size={32} className="text-blue-600 mb-6" /> },
              { title: "Radical Transparency", text: "If something is going wrong, we tell you first. If your idea has a flaw, we flag it before we build it. Honesty is the only working foundation for good work.", icon: <CheckCircle size={32} className="text-blue-600 mb-6" /> },
              { title: "Relentless Improvement", text: "We treat every project as a chance to do something better than the last one. Feedback is not criticism - it is fuel.", icon: <Zap size={32} className="text-blue-600 mb-6" /> },
              { title: "Partnership Over Transactions", text: "A completed project is not the end of our interest. We want to be the team you call when the next challenge shows up.", icon: <Users size={32} className="text-blue-600 mb-6" /> },
              { title: "Security by Default", text: "Security is not a feature we add later. It is built into the foundation of everything we deliver, from day one.", icon: <Shield size={32} className="text-blue-600 mb-6" /> },
              { title: "Local Roots, Global Standards", text: "We are proud to be from Ludhiana. We hold ourselves to the same technical and delivery standards as any world-class technology team.", icon: <Globe size={32} className="text-blue-600 mb-6" /> }
            ].map((val, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="bg-white p-10 rounded-3xl shadow-lg border border-slate-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                {val.icon}
                <h3 className="text-2xl font-bold mb-4">{val.title}</h3>
                <p className="text-lg text-slate-600 leading-relaxed">{val.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- SECTION: The Team (Dark) --- */}
      <section className="py-24 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-4xl md:text-6xl font-black mb-16">
            The People Behind the Products
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-slate-900 p-10 rounded-3xl border-l-4 border-blue-500">
              <h3 className="text-3xl font-bold mb-2">Taaj Singh - Founder & Director</h3>
              <p className="text-lg text-slate-300 mt-4 leading-relaxed">
                The force behind Taaj Singh OPC. Responsible for technology strategy, product quality, and making sure every project we ship reflects our best thinking.
              </p>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-slate-900 p-10 rounded-3xl border-l-4 border-purple-500">
              <h3 className="text-3xl font-bold mb-2">A Growing Team</h3>
              <p className="text-lg text-slate-300 mt-4 leading-relaxed">
                We are actively adding talented developers, designers, and problem-solvers who share our approach: build carefully, communicate honestly, and never settle for "good enough."
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SECTION: Our Location (Light + Image) --- */}
      <section className="py-24 bg-white text-slate-900">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-black">Built in Ludhiana, Delivered Everywhere</h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Ludhiana has always been a city of makers - people who build real things that work under real conditions. That spirit runs through everything we do digitally.
            </p>
            <div className="flex items-start gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <MapPin size={32} className="text-blue-600 flex-shrink-0 mt-1" />
              <p className="text-lg text-slate-700 leading-relaxed font-medium">
                Our registered office is at 339, Nitesh Vihar, Dhandra Road, Basant Avenue, Ludhiana, Punjab - 141013. While we are rooted here, we collaborate with clients across India and work remotely without friction.
              </p>
            </div>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="relative h-full min-h-[400px]">
             <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" alt="Map and Location" className="absolute inset-0 w-full h-full object-cover rounded-3xl shadow-xl" />
          </motion.div>
        </div>
      </section>

      {/* --- SECTION: CTA Band (Dark + Glow) --- */}
      <section className="relative py-32 bg-slate-900 text-white overflow-hidden text-center border-t border-slate-800">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[60rem] h-[60rem] bg-blue-600/10 rounded-full blur-[150px]"></div>
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-5xl md:text-7xl font-black mb-8">
            Want to Know More?
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-2xl text-slate-300 mb-12">
            The best way to understand how we work is to have a conversation. No commitment required - just an honest chat about what you are building.
          </motion.p>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <Link to="/contact" className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white text-2xl font-bold rounded-full transition-all inline-flex items-center justify-center gap-3 shadow-[0_0_40px_rgba(37,99,235,0.4)] w-max mx-auto">
              → Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default About;