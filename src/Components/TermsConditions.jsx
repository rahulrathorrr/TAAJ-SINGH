import React from 'react';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const TermsConditions = () => {
  return (
    <div className="w-full font-sans bg-slate-50 overflow-hidden">

      {/* --- PAGE HEADER (Dark + Glow) --- */}
      <section className="relative pt-32 pb-24 flex items-center justify-center bg-slate-950 overflow-hidden text-white">
        <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="relative max-w-4xl mx-auto px-6 text-center z-10">
          <motion.h1 initial="hidden" animate="visible" variants={fadeInUp} className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Terms & Conditions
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
            
            {/* 1. Introduction */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">1. Introduction</h2>
              <p className="mb-4">These Terms and Conditions ("Terms") govern your access to and use of the website located at taajsinghopc.in and any services provided by Taaj Singh OPC Private Limited ("Taaj Singh OPC", "we", "our", "us"), a One Person Company incorporated under the Companies Act, 2013, in India.</p>
              <p>By accessing our website or engaging our services, you agree to be bound by these Terms. If you do not agree with any part of these Terms, please discontinue use of our website and services immediately.</p>
            </div>

            {/* 2. About Us */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">2. About Us</h2>
              <p>Taaj Singh OPC Private Limited is incorporated in India with its registered office at 339, Nitesh Vihar, Dhandra Road, Basant Avenue, Ludhiana, Punjab - 141013. We provide IT services including web development, mobile application development, cloud solutions, UI/UX design, custom software development, and IT consulting.</p>
            </div>

            {/* 3. Use of Our Website */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">3. Use of Our Website</h2>
              <p className="mb-4"><strong>3.1 Permitted Use</strong> You may use this website for lawful purposes only. You agree not to use our website in any way that violates applicable local, national, or international law or regulation.</p>
              
              <p className="mb-4"><strong>3.2 Prohibited Activities</strong> When using our website, you agree not to:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Attempt to gain unauthorised access to any part of the website or its related systems</li>
                <li>Upload, transmit, or distribute any viruses, malware, or harmful code</li>
                <li>Scrape, harvest, or systematically extract data from the website without our written permission</li>
                <li>Use the website to send unsolicited commercial communications</li>
                <li>Impersonate any individual or entity or misrepresent your affiliation with any person or organisation</li>
                <li>Engage in any activity that could damage, overload, or impair the proper functioning of the website</li>
              </ul>

              <p><strong>3.3 Accuracy of Information</strong> We make every reasonable effort to ensure the information on our website is accurate and up to date. However, we do not warrant that all content is complete, current, or free from errors. We reserve the right to update or remove content at any time without prior notice.</p>
            </div>

            {/* 4. Intellectual Property */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">4. Intellectual Property</h2>
              <p className="mb-4"><strong>4.1 Our Content</strong> All content on this website - including but not limited to text, graphics, logos, icons, images, audio clips, and software - is the property of Taaj Singh OPC Private Limited or its content suppliers and is protected under applicable intellectual property laws.</p>
              <p className="mb-4"><strong>4.2 Restrictions</strong> You may not reproduce, distribute, modify, republish, or commercially exploit any content from this website without our prior written consent.</p>
              <p><strong>4.3 Limited Use Permission</strong> You may access and view website content for your personal, non-commercial use only. Any other use requires express written permission from us.</p>
            </div>

            {/* 5. Services and Engagements */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">5. Services and Engagements</h2>
              <p className="mb-4"><strong>5.1 Service Agreements</strong> Any engagement for IT services provided by Taaj Singh OPC will be governed by a separate written agreement or Statement of Work ("SOW") agreed upon by both parties prior to the commencement of work. These Terms apply alongside any such agreement.</p>
              <p className="mb-4"><strong>5.2 Scope of Work</strong> The scope, deliverables, timeline, and fees for any project will be clearly defined in the relevant SOW. Work outside the agreed scope may be subject to additional fees and timeline adjustments.</p>
              <p className="mb-4"><strong>5.3 Client Responsibilities</strong> To allow us to deliver work effectively, clients agree to provide timely feedback, accurate information, necessary access, and designated points of contact as outlined in the SOW. Delays caused by late or incomplete client input may affect the agreed delivery timeline without fault to Taaj Singh OPC.</p>
              <p><strong>5.4 Payment Terms</strong> Payment terms for services will be outlined in the project SOW or invoice. Unless otherwise agreed in writing, invoices are due within 14 days of issue. We reserve the right to pause or suspend work on projects where payments are overdue by more than 14 days.</p>
            </div>

            {/* 6. Enquiries and Communications */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">6. Enquiries and Communications</h2>
              <p className="mb-4">By submitting a contact form or sending us an email, you acknowledge that:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>The information you provide is accurate to the best of your knowledge</li>
                <li>You have the authority to make the enquiry on behalf of any organisation you represent</li>
                <li>We may respond to your enquiry by email or telephone using the details you have provided</li>
                <li>Your information will be handled in accordance with our Privacy Policy</li>
              </ul>
            </div>

            {/* 7. Confidentiality */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">7. Confidentiality</h2>
              <p className="mb-4"><strong>7.1 Client Information</strong> We treat all project-related information shared by clients as confidential. We do not share, sell, or disclose client information to third parties except as required by law or as necessary to deliver the agreed services using trusted third-party service providers.</p>
              <p><strong>7.2 Non-Disclosure Agreements</strong> If you require a formal Non-Disclosure Agreement before sharing project details, please request one before submitting sensitive information. We are open to reviewing and signing reasonable NDAs.</p>
            </div>

            {/* 8. Intellectual Property in Deliverables */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">8. Intellectual Property in Deliverables</h2>
              <p className="mb-4"><strong>8.1 Ownership of Deliverables</strong> Upon full payment of all applicable fees, Taaj Singh OPC assigns ownership of the final deliverables - as defined in the project SOW - to the client. This transfer applies only to the custom elements created specifically for the client's project.</p>
              <p className="mb-4"><strong>8.2 Underlying Tools and Frameworks</strong> Any open-source tools, frameworks, libraries, or pre-existing code used in delivering a project remain subject to their original licences. Taaj Singh OPC retains ownership of any proprietary tools, templates, or methodologies used in delivery that are not specific to the client's project.</p>
              <p><strong>8.3 Portfolio Use</strong> Unless otherwise agreed in writing, Taaj Singh OPC reserves the right to reference the existence of a completed project and describe the general nature of the work in our portfolio and marketing materials. We will not disclose sensitive client information without explicit consent.</p>
            </div>

            {/* 9. Disclaimer of Warranties */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">9. Disclaimer of Warranties</h2>
              <p className="mb-4">Our website and services are provided on an "as is" and "as available" basis. To the fullest extent permitted by applicable law, Taaj Singh OPC makes no warranties - express or implied - regarding the website or our services, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement.</p>
              <p>We do not warrant that our website will be uninterrupted, error-free, or free from viruses or other harmful components.</p>
            </div>

            {/* 10. Limitation of Liability */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">10. Limitation of Liability</h2>
              <p className="mb-4">To the fullest extent permitted by applicable Indian law, Taaj Singh OPC shall not be liable for:</p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Any indirect, incidental, special, consequential, or punitive damages</li>
                <li>Loss of profits, revenue, data, goodwill, or business opportunities</li>
                <li>Damages arising from reliance on information displayed on our website</li>
                <li>Any interruption or cessation of our website or services</li>
              </ul>
              <p>Where liability cannot be excluded by law, our total aggregate liability to you shall not exceed the total fees paid by you to Taaj Singh OPC in the three months preceding the event giving rise to the claim.</p>
            </div>

            {/* 11. Third-Party Links and Services */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">11. Third-Party Links and Services</h2>
              <p>Our website may contain links to third-party websites or integrate with third-party services. We are not responsible for the availability, accuracy, or content of those external sites or services. Links do not constitute our endorsement of any third-party website, product, or service.</p>
            </div>

            {/* 12. Governing Law and Jurisdiction */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">12. Governing Law and Jurisdiction</h2>
              <p>These Terms are governed by and construed in accordance with the laws of India. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts located in Ludhiana, Punjab, India.</p>
            </div>

            {/* 13. Dispute Resolution */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">13. Dispute Resolution</h2>
              <p>We encourage resolving disputes amicably and in good faith before resorting to formal proceedings. If you have a concern or complaint regarding our services or these Terms, please contact us first at hello@taajsinghopc.in. We commit to responding within 14 days and working towards a reasonable resolution.</p>
            </div>

            {/* 14. Modifications to These Terms */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">14. Modifications to These Terms</h2>
              <p>We may update these Terms at any time to reflect changes in our services, practices, or applicable law. We will update the "Last Updated" date at the top of this page when changes are made. Your continued use of our website after updates are posted constitutes your acceptance of the revised Terms.</p>
            </div>

            {/* 15. Severability */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">15. Severability</h2>
              <p>If any provision of these Terms is found to be unlawful, void, or unenforceable under applicable law, that provision shall be considered severable from the remaining Terms, which shall continue to be valid and enforceable to the fullest extent permitted by law.</p>
            </div>

            {/* 16. Entire Agreement */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">16. Entire Agreement</h2>
              <p>These Terms, together with our Privacy Policy and any applicable project SOW or service agreement, constitute the entire agreement between you and Taaj Singh OPC in relation to your use of our website and services. They supersede any prior agreements, representations, or understandings.</p>
            </div>

            {/* 17. Contact Us */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">17. Contact Us</h2>
              <p className="mb-4">For any questions or concerns about these Terms, please contact us:</p>
              <div className="bg-slate-100 p-6 rounded-xl border border-slate-200 mb-8">
                <p className="font-bold text-slate-900 mb-2">Taaj Singh OPC Private Limited</p>
                <p>339, Nitesh Vihar, Dhandra Road, Basant Avenue Ludhiana, Punjab - 141013, India</p>
                <p className="mt-2"><strong>Email:</strong> hello@taajsinghopc.in</p>
                <p><strong>Website:</strong> www.taajsinghopc.in</p>
              </div>
              
              <div className="pt-8 border-t border-slate-200 text-center text-slate-500 text-base">
                <p>© 2026 Taaj Singh OPC Private Limited. All rights reserved.</p>
              </div>
            </div>

          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TermsConditions;