import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/site';

interface ContactViewProps {
  onNavigate: (path: string) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onNavigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: 'Austin, TX',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
  };

  return (
    <div className="space-y-16 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3.5 py-1.5 rounded-full border border-[#DEDCD5]">
          Direct Communication
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#151A18] font-normal">
          Contact Our Concierge Desk
        </h1>
        <p className="text-base text-[#667069] leading-relaxed">
          Have a question about your property or custom scope? Our senior project directors respond within 2 business hours.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Contact Information & Offices */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-[#DEDCD5] space-y-6 shadow-sm">
            <h2 className="font-serif text-2xl text-[#151A18] font-semibold">
              Regional Design Studios
            </h2>

            {/* US Office */}
            <div className="space-y-2 pt-2 border-b border-[#DEDCD5] pb-4">
              <div className="text-xs font-bold uppercase tracking-widest text-[#C49A68] flex items-center gap-1.5">
                <span>🇺🇸 United States Headquarters</span>
              </div>
              <p className="text-xs text-[#151A18] font-medium">{siteConfig.contact.addressHQ}</p>
              <a
                href={`tel:${siteConfig.contact.phoneClean}`}
                className="text-xs font-bold text-[#18352A] hover:text-[#C49A68] flex items-center gap-2 pt-1"
              >
                <Phone className="w-3.5 h-3.5 text-[#C49A68]" />
                <span>Call Concierge: {siteConfig.contact.phone}</span>
              </a>
            </div>

            {/* Canada Office */}
            <div className="space-y-2 pt-2 border-b border-[#DEDCD5] pb-4">
              <div className="text-xs font-bold uppercase tracking-widest text-[#C49A68] flex items-center gap-1.5">
                <span>🇨🇦 Canada Studio</span>
              </div>
              <p className="text-xs text-[#151A18] font-medium">{siteConfig.contact.canadaOffice}</p>
              <a
                href={`tel:${siteConfig.contact.phoneClean}`}
                className="text-xs font-bold text-[#18352A] hover:text-[#C49A68] flex items-center gap-2 pt-1"
              >
                <Phone className="w-3.5 h-3.5 text-[#C49A68]" />
                <span>Call Canada Desk: {siteConfig.contact.phone}</span>
              </a>
            </div>

            {/* Hours & Email */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2 text-xs text-[#667069]">
                <Mail className="w-4 h-4 text-[#C49A68]" />
                <span>{siteConfig.contact.email}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#667069]">
                <Clock className="w-4 h-4 text-[#C49A68]" />
                <span>{siteConfig.contact.hoursWeekdays}</span>
              </div>
            </div>
          </div>

          {/* Map Adapter Visualization */}
          <div className="bg-[#18352A] text-white p-6 rounded-3xl border border-[#29483A] space-y-3">
            <h3 className="font-serif text-xl font-semibold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#C49A68]" />
              Active Field Operations
            </h3>
            <p className="text-xs text-[#E4D7C5]/80 leading-relaxed">
              We operate localized staging yards and field project management vehicles throughout Austin, Round Rock, Cedar Park, Toronto, Vancouver, and Calgary.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-3xl border border-[#DEDCD5] shadow-xl space-y-6">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-[#18352A] text-[#C49A68] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-3xl font-bold text-[#151A18]">Message Received</h3>
              <p className="text-xs text-[#667069] max-w-md mx-auto">
                Thank you, {formData.name}. A NORTH & ALDER project director will reach out via email or phone within 2 business hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="bg-[#18352A] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-3xl text-[#151A18] font-semibold border-b border-[#DEDCD5] pb-3">
                Send Direct Inquiry
              </h2>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#18352A]">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#18352A]">Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#18352A]">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="(512) 555-0199"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#18352A]">Primary Service Area</label>
                <select
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18]"
                >
                  <option value="Austin, TX">Austin, Texas Area</option>
                  <option value="Round Rock, TX">Round Rock, Texas</option>
                  <option value="Toronto, ON">Greater Toronto Area, Ontario</option>
                  <option value="Vancouver, BC">Metro Vancouver, British Columbia</option>
                  <option value="Calgary, AB">Calgary, Alberta</option>
                  <option value="Other">Other Region</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#18352A]">Project Details & Questions</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your home, desired timeline, or specific materials..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#18352A] hover:bg-[#29483A] text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <span>Submit Inquiry</span>
                <Send className="w-4 h-4 text-[#C49A68]" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
