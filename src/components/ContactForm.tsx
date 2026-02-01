'use client';

import React, { useState } from 'react';
import { ContactFormData } from '../types';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: ''
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Name
        </label>
        <input 
          type="text" 
          id="name" 
          name="name"
          value={formData.name}
          onChange={handleFormChange}
          className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-indigo-600 focus:border-transparent" 
          placeholder="Your name"
          required
        />
      </div>
      
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input 
          type="email" 
          id="email" 
          name="email"
          value={formData.email}
          onChange={handleFormChange}
          className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-indigo-600 focus:border-transparent" 
          placeholder="Your email"
          required
        />
      </div>
      
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          Message
        </label>
        <textarea 
          id="message" 
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleFormChange}
          className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-indigo-600 focus:border-transparent" 
          placeholder="Your message"
          required
        />
      </div>
      
      <button 
        type="submit" 
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transform transition hover:-translate-y-1 duration-300"
      >
        Send Message
      </button>
    </form>
  );
};

export default ContactForm;