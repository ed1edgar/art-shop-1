'use client';

import React from 'react';
import { FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import ContactForm from './ContactForm';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center relative">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-500">Get In Touch</span>
        </h2>
        
        <div className="bg-white rounded-xl shadow-lg overflow-hidden p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Let's talk about your project</h3>
              <p className="text-gray-600 mb-8">
                Have a project in mind? Want to know more about my work? Let me help you bring your vision to life. I'm currently available for freelance work and open to new opportunities.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
                    <FaEnvelope className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold">Email</p>
                    <p>epaul8572@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-4 flex-shrink-0">
                    <FaMapMarkerAlt className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold">Location</p>
                    <p>Nairobi, Kenya</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;