import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle2, User, Phone, Mail, MapPin, Sparkles, ArrowRight } from 'lucide-react';
import { BookingFormData } from '../../types';
import { submitConsultationBooking } from '../../lib/supabase';

const availableTimeSlots = [
  '09:00 AM - 10:30 AM',
  '11:30 AM - 01:00 PM',
  '02:00 PM - 03:30 PM',
  '04:30 PM - 06:00 PM',
];

export const BookingSystem: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedSuccess, setSubmittedSuccess] = useState<boolean>(false);
  const [bookingId, setBookingId] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const [formData, setFormData] = useState<BookingFormData>({
    consultationType: 'In-Home Site Visit',
    bookingDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    bookingTime: '11:30 AM - 01:00 PM',
    fullName: '',
    email: '',
    phone: '',
    address: '',
    serviceInterest: 'Kitchen Remodeling',
    notes: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.fullName || !formData.email || !formData.phone) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await submitConsultationBooking(formData);
      if (result.success) {
        setSubmittedSuccess(true);
        setBookingId(result.id);
        if (onComplete) onComplete();
      } else {
        setErrorMsg('Booking submission failed. Please try again.');
      }
    } catch (err) {
      setErrorMsg('Network error submitting booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedSuccess) {
    return (
      <div className="bg-white rounded-2xl border border-[#DEDCD5] p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-6 shadow-xl">
        <div className="w-16 h-16 bg-[#18352A] text-[#C49A68] rounded-full flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#F5F3EE] px-3 py-1 rounded border border-[#DEDCD5]">
          Consultation Scheduled — ID: {bookingId}
        </span>

        <h3 className="font-serif text-3xl text-[#151A18] font-bold">
          Consultation Confirmed!
        </h3>

        <p className="text-sm text-[#667069] leading-relaxed max-w-lg mx-auto">
          We look forward to meeting with you, <strong className="text-[#151A18]">{formData.fullName}</strong>. A calendar invitation and confirmation details have been sent to <strong className="text-[#151A18]">{formData.email}</strong>.
        </p>

        <div className="p-4 rounded-xl bg-[#F5F3EE] border border-[#DEDCD5] text-left text-xs space-y-2 text-[#151A18]">
          <div className="font-bold uppercase tracking-wider text-[#18352A] border-b border-[#DEDCD5] pb-1">
            Appointment Summary
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div><span className="text-[#667069]">Format:</span> {formData.consultationType}</div>
            <div><span className="text-[#667069]">Date:</span> {formData.bookingDate}</div>
            <div><span className="text-[#667069]">Time:</span> {formData.bookingTime}</div>
            <div><span className="text-[#667069]">Service:</span> {formData.serviceInterest}</div>
          </div>
        </div>

        <button
          onClick={() => {
            setSubmittedSuccess(false);
            setStep(1);
          }}
          className="bg-[#18352A] hover:bg-[#29483A] text-white text-xs uppercase tracking-wider font-bold px-6 py-3 rounded-lg transition-colors"
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[#DEDCD5] shadow-xl p-6 sm:p-10 max-w-3xl mx-auto space-y-8">
      <div className="text-center sm:text-left border-b border-[#DEDCD5] pb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] block">
          Schedule Free Consultation
        </span>
        <h2 className="font-serif text-3xl text-[#151A18] font-semibold mt-1">
          Book Your Architectural Design Session
        </h2>
        <p className="text-xs text-[#667069] mt-1">
          Select your preferred appointment format, date, and time. No obligation required.
        </p>
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-lg font-medium">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Format Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#18352A]">
            1. Consultation Format
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'In-Home Site Visit', desc: 'On-site evaluation of your residence' },
              { id: 'Virtual 3D Walkthrough', desc: 'Interactive video call with design team' },
              { id: 'Design Studio Session', desc: 'Meet in our showroom with stone/tile samples' },
            ].map((type) => {
              const selected = formData.consultationType === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, consultationType: type.id as any })}
                  className={`p-3 rounded-xl text-left border text-xs transition-all ${
                    selected
                      ? 'bg-[#18352A] text-white border-[#18352A] shadow-md'
                      : 'bg-[#F5F3EE] text-[#151A18] border-[#DEDCD5] hover:bg-[#E4D7C5]/30'
                  }`}
                >
                  <div className="font-bold mb-0.5">{type.id}</div>
                  <div className={`text-[11px] ${selected ? 'text-[#E4D7C5]' : 'text-[#667069]'}`}>
                    {type.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#18352A] mb-1">
              2. Select Preferred Date *
            </label>
            <input
              type="date"
              min={new Date().toISOString().split('T')[0]}
              value={formData.bookingDate}
              onChange={(e) => setFormData({ ...formData, bookingDate: e.target.value })}
              className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#18352A] mb-1">
              3. Select Available Time Window *
            </label>
            <select
              value={formData.bookingTime}
              onChange={(e) => setFormData({ ...formData, bookingTime: e.target.value })}
              className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18]"
            >
              {availableTimeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Customer Details */}
        <div className="space-y-4 pt-2 border-t border-[#DEDCD5]">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#18352A]">
            4. Your Contact & Location Information
          </label>

          <div>
            <label className="block text-xs text-[#667069] mb-1">Full Name *</label>
            <input
              type="text"
              placeholder="e.g. David Hayes"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-[#667069] mb-1">Email Address *</label>
              <input
                type="email"
                placeholder="david@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#667069] mb-1">Phone Number *</label>
              <input
                type="tel"
                placeholder="(416) 555-0188"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#667069] mb-1">Property Address or City</label>
            <input
              type="text"
              placeholder="120 Rosedale Valley Rd, Toronto ON"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18]"
            />
          </div>

          <div>
            <label className="block text-xs text-[#667069] mb-1">Primary Area of Interest</label>
            <select
              value={formData.serviceInterest}
              onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
              className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18]"
            >
              <option value="Kitchen Remodeling">Kitchen Remodeling</option>
              <option value="Bathroom Renovation">Bathroom Renovation</option>
              <option value="Outdoor Living">Outdoor Living & Kitchens</option>
              <option value="Decks & Patios">Decks & Patios</option>
              <option value="Landscaping">Landscaping</option>
              <option value="Basement Remodeling">Basement Remodeling</option>
              <option value="Exterior Renovation">Exterior Siding & Facade</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#18352A] hover:bg-[#29483A] text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <span>Scheduling Consultation...</span>
          ) : (
            <>
              <span>Confirm & Lock Consultation</span>
              <ArrowRight className="w-4 h-4 text-[#C49A68]" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};
