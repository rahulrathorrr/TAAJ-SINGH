import React from 'react';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const PrivacyPolicy = () => {
  return (
    <div className="w-full font-sans bg-slate-50 overflow-hidden">

      {/* --- PAGE HEADER (Dark + Glow) --- */}
      <section className="relative pt-32 pb-24 flex items-center justify-center bg-slate-950 overflow-hidden text-white">
        <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="relative max-w-4xl mx-auto px-6 text-center z-10">
          <motion.h1 initial="hidden" animate="visible" variants={fadeInUp} className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Privacy Policy
          </motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="text-lg md:text-xl text-slate-400 flex flex-col md:flex-row justify-center items-center gap-2 md:gap-6">
            <span><strong>Effective Date:</strong> 1st January 2026</span>
            <span className="hidden md:block text-slate-600">|</span>
            <span><strong>Last Updated:</strong> 1st February 2026</span>
          </motion.div>
        </div>
      </section>

      {/* --- CONTENT SECTION (Light & Highly Readable) --- */}
      <section className="py-24 bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="space-y-12 text-lg text-slate-700 leading-relaxed">
            
            {/* 1. Who We Are */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">1. Who We Are</h2>
              <p className="mb-4">Taaj Singh OPC Private Limited ("Taaj Singh OPC", "we", "our", "us") is a One Person Company incorporated under the Companies Act, 2013, in India. We provide IT services including web development, mobile application development, cloud solutions, UI/UX design, custom software development, and IT consulting.</p>
              <p className="mb-4">Our registered office is at 339, Nitesh Vihar, Dhandra Road, Basant Avenue, Ludhiana, Punjab - 141013, India. Our website is accessible at taajsinghopc.in.</p>
              <p>This Privacy Policy describes how we collect, use, store, and protect personal information when you visit our website or engage with our services. Please read it carefully.</p>
            </div>

            {/* 2. Information We Collect */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">2. Information We Collect</h2>
              
              <h3 className="text-xl font-bold text-slate-800 mb-3 mt-6">2.1 Information You Provide Directly</h3>
              <p className="mb-4">We collect information you choose to give us when you:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Complete and submit an enquiry or contact form on our website</li>
                <li>Send us an email or reach out through any communication channel</li>
                <li>Enter into a service agreement or project engagement with us</li>
              </ul>
              <p>This may include your name, email address, phone number, organisation name, project description, and any other details you share.</p>

              <h3 className="text-xl font-bold text-slate-800 mb-3 mt-6">2.2 Information Collected Automatically</h3>
              <p className="mb-4">When you visit our website, certain technical data is collected automatically:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Your IP address and general geographic location</li>
                <li>Browser type, version, and operating system</li>
                <li>Pages visited, time on page, and navigation patterns</li>
                <li>Referring website or search terms that brought you to our site</li>
                <li>Date and time of your visit</li>
              </ul>

              <h3 className="text-xl font-bold text-slate-800 mb-3 mt-6">2.3 Information from Project Engagements</h3>
              <p>If you hire us for services, we may collect additional information required to deliver those services - such as technical specifications, system access credentials (handled with strict security measures), and project feedback. This information is used solely to fulfil the contracted scope of work.</p>
            </div>

            {/* 3. How We Use Your Information */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">3. How We Use Your Information</h2>
              <p className="mb-4">We use the information we collect to:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Respond to your enquiries and communicate about potential or live projects</li>
                <li>Deliver, manage, and improve the IT services we provide</li>
                <li>Send relevant service updates or project progress communications</li>
                <li>Understand how visitors use our website so we can make it better</li>
                <li>Meet our legal obligations and resolve any disputes that may arise</li>
                <li>Protect the rights, property, and safety of Taaj Singh OPC, our clients, and others</li>
              </ul>
              <p>We do not sell, rent, or trade your personal information to any third party for marketing or any other commercial purpose.</p>
            </div>

            {/* 4. Information Sharing and Disclosure */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">4. Information Sharing and Disclosure</h2>
              <p className="mb-4">We do not share your personal information with third parties except in the following limited circumstances:</p>
              <p className="mb-3"><strong>4.1 Service Providers</strong> We may use trusted third-party tools for hosting, email, project management, or analytics. These providers are bound by contractual obligations to protect your data and may only use it to perform services on our behalf.</p>
              <p className="mb-3"><strong>4.2 Legal Requirements</strong> We may disclose your information if required by law, court order, or governmental authority, or if we believe disclosure is necessary to protect rights, prevent fraud, or respond to a security incident.</p>
              <p><strong>4.3 Business Transfers</strong> If Taaj Singh OPC is involved in a merger, acquisition, or asset transfer, your information may transfer as part of that process. We will notify you of any such change in advance.</p>
            </div>

            {/* 5. Cookies and Tracking Technologies */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">5. Cookies and Tracking Technologies</h2>
              <p className="mb-4">Our website may use cookies and similar technologies to improve your browsing experience and collect usage analytics.</p>
              <ul className="space-y-3 mb-4">
                <li><strong>Essential Cookies</strong> are required for the website to function and cannot be disabled.</li>
                <li><strong>Analytics Cookies</strong> help us understand how visitors interact with our site. Data collected through these cookies is anonymised.</li>
                <li><strong>Preference Cookies</strong> remember choices you have made to improve your experience on return visits.</li>
              </ul>
              <p>You can manage cookie preferences through your browser settings. Note that disabling certain cookies may affect how parts of our website function.</p>
            </div>

            {/* 6. Data Security */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">6. Data Security</h2>
              <p className="mb-4">We take appropriate technical and organisational measures to protect your personal information against unauthorised access, loss, misuse, alteration, or destruction. These measures include secure HTTPS connections, access controls limiting who can view personal data, and the use of reputable, security-conscious service providers.</p>
              <p>No digital transmission or storage system is entirely without risk. While we maintain strong safeguards, we cannot provide an absolute guarantee of security.</p>
            </div>

            {/* 7. Data Retention */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">7. Data Retention</h2>
              <p className="mb-4">We keep personal information only for as long as it is needed for the purposes described in this policy, or as required by applicable Indian law.</p>
              <p className="mb-4">Enquiries that do not result in a project engagement are typically retained for up to 12 months. Information related to completed or active project engagements is retained for up to 5 years to meet statutory obligations.</p>
              <p>You may request deletion of your data at any time by contacting us as described in Section 12.</p>
            </div>

            {/* 8. Your Rights */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">8. Your Rights</h2>
              <p className="mb-4">You have the following rights in relation to your personal information held by us:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li><strong>Right to Access</strong> - request a copy of the personal data we hold about you</li>
                <li><strong>Right to Correction</strong> - request that we update or correct inaccurate data</li>
                <li><strong>Right to Erasure</strong> - request deletion of your data, subject to legal retention requirements</li>
                <li><strong>Right to Restrict Processing</strong> - request that we limit how we use your data in specific circumstances</li>
                <li><strong>Right to Data Portability</strong> - request your data in a structured, machine-readable format where applicable</li>
                <li><strong>Right to Withdraw Consent</strong> - where processing is based on consent, you may withdraw it at any time without affecting the lawfulness of prior processing</li>
              </ul>
              <p>To exercise any of these rights, contact us using the details in Section 12. We will respond within 30 days.</p>
            </div>

            {/* 9. Third-Party Links */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">9. Third-Party Links</h2>
              <p>Our website may contain links to external sites or tools. These links are provided for convenience only. We have no control over the content or data practices of third-party sites and are not responsible for their privacy policies. We recommend reviewing the privacy policy of any external site before sharing personal information with it.</p>
            </div>

            {/* 10. Children's Privacy */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">10. Children's Privacy</h2>
              <p>Our website and services are not directed at individuals under the age of 18. We do not knowingly collect personal information from minors. If you believe a minor has submitted information to us, please contact us immediately and we will take appropriate steps to remove that data.</p>
            </div>

            {/* 11. Changes to This Policy */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">11. Changes to This Policy</h2>
              <p className="mb-4">We may update this Privacy Policy from time to time to reflect changes in our practices, services, or applicable law. When we make material changes, we will update the "Last Updated" date at the top of this page.</p>
              <p>We encourage you to review this page periodically. Continued use of our website after changes are posted constitutes acceptance of the updated policy.</p>
            </div>

            {/* 12. Contact Us */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">12. Contact Us</h2>
              <p className="mb-4">For questions, concerns, or requests relating to this Privacy Policy or how we handle your personal data, please reach out:</p>
              <div className="bg-slate-100 p-6 rounded-xl border border-slate-200 mb-4">
                <p className="font-bold text-slate-900 mb-2">Taaj Singh OPC Private Limited</p>
                <p>339, Nitesh Vihar, Dhandra Road, Basant Avenue Ludhiana, Punjab - 141013, India</p>
                <p className="mt-2"><strong>Email:</strong> hello@taajsinghopc.in</p>
                <p><strong>Website:</strong> www.taajsinghopc.in</p>
              </div>
              <p>We are committed to addressing any concerns about our data practices. We will respond within 30 days.</p>
            </div>

          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;