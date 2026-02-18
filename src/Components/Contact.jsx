import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Globe, MapPin, Clock, Calendar, CheckCircle } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const formRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Yahan tum baad me apna API ya EmailJS integrate kar sakte ho
    setTimeout(() => {
      setIsSubmitted(false);
      e.target.reset();
    }, 5000); // 5 second baad success message hat jayega
  };

  const scrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full font-sans bg-slate-50 overflow-hidden">

      {/* --- PAGE HEADER (Dark + Glow) --- */}
      <section className="relative pt-32 pb-24 flex items-center justify-center bg-slate-950 overflow-hidden text-white min-h-[50vh]">
        <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="relative max-w-5xl mx-auto px-6 text-center z-10">
          <motion.h1 initial="hidden" animate="visible" variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold leading-tight mb-8">
            Let's Build Something Together
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
            Whether you have a fully-formed brief or just a problem worth solving - we want to hear from you.
          </motion.p>
        </div>
      </section>

      {/* --- INTRO NOTE (Light) --- */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <p className="text-xl md:text-2xl text-slate-600 font-medium leading-relaxed mb-6">
              We are a small, focused team. When you reach out to Taaj Singh OPC, you are not filling in a ticket or entering a sales queue. You are talking directly to the people who would be working on your project.
            </p>
            <p className="text-xl md:text-2xl text-slate-900 font-bold leading-relaxed">
              We respond to every message. Usually within one business day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- FORM & CONTACT INFO SECTION --- */}
      <section className="py-24 bg-slate-50 text-slate-900 border-b border-slate-200" ref={formRef}>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-5 gap-16">
          
          {/* Form Side (Left - 3 Cols) */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="lg:col-span-3 bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                <CheckCircle size={64} className="text-green-500 mb-6" />
                <h3 className="text-3xl font-bold mb-4">Message Sent!</h3>
                <p className="text-lg text-slate-600">Thank you for reaching out. We will get back to you within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
                    <input type="text" required className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
                    <input type="text" required className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                    <input type="email" required className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number (optional)</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Service You Are Interested In</label>
                  <select required className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all appearance-none cursor-pointer">
                    <option value="" disabled selected>Select a service</option>
                    <option>Web Development</option>
                    <option>Mobile App Development</option>
                    <option>Cloud Solutions</option>
                    <option>UI/UX Design</option>
                    <option>Custom Software Development</option>
                    <option>IT Consulting</option>
                    <option>Not Sure Yet</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Approximate Budget Range</label>
                  <select required className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all appearance-none cursor-pointer">
                    <option value="" disabled selected>Select a budget</option>
                    <option>Under ₹50,000</option>
                    <option>₹50,000 – ₹2,00,000</option>
                    <option>₹2,00,000 – ₹5,00,000</option>
                    <option>₹5,00,000 – ₹10,00,000</option>
                    <option>Above ₹10,00,000</option>
                    <option>Let's Discuss</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Tell Us About Your Project</label>
                  <textarea 
                    required 
                    rows="5" 
                    placeholder="What are you building? What problem are you trying to solve? The more you share, the faster we can give you something useful."
                    className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <div className="pt-4">
                  <button type="submit" className="w-full md:w-auto px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold rounded-xl transition-all shadow-lg hover:shadow-blue-600/30 flex items-center justify-center gap-2">
                    → Send Your Message
                  </button>
                  <p className="text-sm text-slate-500 mt-4 leading-relaxed">
                    By submitting this form, you agree to our Privacy Policy. We do not share your information with third parties.
                  </p>
                </div>
              </form>
            )}
          </motion.div>

          {/* Contact Info Side (Right - 2 Cols) */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="lg:col-span-2 space-y-8">
            <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
              
              <div className="space-y-8 relative z-10">
                <div className="flex flex-col gap-2">
                  <span className="text-blue-400 font-bold flex items-center gap-2"><Mail size={18}/> Email</span>
                  <a href="mailto:hello@taajsinghopc.in" className="text-lg hover:text-blue-300 transition-colors">hello@taajsinghopc.in</a>
                </div>
                
                <div className="flex flex-col gap-2">
                  <span className="text-blue-400 font-bold flex items-center gap-2"><Globe size={18}/> Website</span>
                  <a href="https://www.taajsinghopc.in" target="_blank" rel="noreferrer" className="text-lg hover:text-blue-300 transition-colors">www.taajsinghopc.in</a>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-blue-400 font-bold flex items-center gap-2"><MapPin size={18}/> Registered Office</span>
                  <p className="text-lg leading-relaxed text-slate-300">
                    339, Nitesh Vihar, Dhandra Road<br/>
                    Basant Avenue, Ludhiana<br/>
                    Punjab - 141013, India
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-blue-400 font-bold flex items-center gap-2"><Clock size={18}/> Response Time</span>
                  <p className="text-lg text-slate-300">Within 1 business day</p>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-blue-400 font-bold flex items-center gap-2"><Calendar size={18}/> Incorporated</span>
                  <p className="text-lg text-slate-300">1st January 2026</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* --- SECTION: FAQ (Light Dark Mix) --- */}
      <section className="py-24 bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-4xl md:text-5xl font-black mb-16 text-center">
            A Few Things People Usually Ask
          </motion.h2>
          
          <div className="space-y-8">
            {[
              { q: "How quickly do you get back to people?", a: "Within one business day for most enquiries. If your project is urgent, mention it in your message - we will prioritise accordingly." },
              { q: "Do you take on small projects or only large ones?", a: "We work on projects of all sizes. A single landing page or a full product build - if the problem is real and the brief is clear, we are interested." },
              { q: "Can you work with clients outside Ludhiana?", a: "Yes. We work remotely with teams across India and can adapt to different time zones and communication styles." },
              { q: "What should I include in my message?", a: "Tell us what you are building, who it is for, what you have already tried, and what outcome you are looking for. Even rough ideas are welcome." },
              { q: "Do you sign NDAs?", a: "Yes. If you want an NDA in place before sharing project details, just mention it when you reach out." },
              { q: "What does a typical project timeline look like?", a: "A website is usually 2–4 weeks. A mobile app or web application typically runs 8–16 weeks. We give you realistic timelines from the start, not optimistic ones we cannot keep." }
            ].map((faq, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all">
                <h3 className="text-xl font-bold mb-3 text-slate-900">{faq.q}</h3>
                <p className="text-lg text-slate-600 leading-relaxed">{faq.a}</p>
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
            We Read Every Message
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-2xl text-slate-300 mb-10">
            No automated acknowledgements, no form submissions into a void. If you send us a message, a real person reads it and responds.
          </motion.p>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <button onClick={scrollToForm} className="px-10 py-5 bg-white text-slate-950 hover:bg-slate-200 text-xl md:text-2xl font-bold rounded-full transition-all inline-flex items-center gap-3 shadow-[0_0_40px_rgba(255,255,255,0.3)] cursor-pointer">
              → Use the Form Above
            </button>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Contact;