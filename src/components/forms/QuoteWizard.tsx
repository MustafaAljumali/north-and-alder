import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle2, ShieldCheck, Sparkles, Building2, Calendar, DollarSign, MapPin, User, Mail, Phone, MessageSquare } from 'lucide-react';
import { QuoteFormData } from '../../types';
import { submitQuoteRequest } from '../../lib/supabase';

const projectTypesList = [
  { id: 'Kitchen Remodeling', title: 'Kitchen Remodeling', desc: 'Custom cabinetry, stone islands, open layouts' },
  { id: 'Bathroom Renovation', title: 'Bathroom Renovation', desc: 'Curbless rain showers, spa baths, heated tile' },
  { id: 'Outdoor Living', title: 'Outdoor Living', desc: 'Outdoor kitchens, fire pits, covered pavilions' },
  { id: 'Decks & Patios', title: 'Decks & Patios', desc: 'Trex composite decking, natural stone paver patios' },
  { id: 'Architectural Landscaping', title: 'Landscaping', desc: 'Retaining walls, plant design, smart irrigation' },
  { id: 'Basement Remodeling', title: 'Basement Remodeling', desc: 'Home theaters, wet bars, guest suites' },
  { id: 'Exterior Renovation', title: 'Exterior Renovation', desc: 'James Hardie siding, timber porticos, windows' },
  { id: 'Whole Home Transformation', title: 'Whole Home / Other', desc: 'Multi-room structural renovations & additions' },
];

const budgetRanges = [
  'Under $15,000',
  '$15,000 – $35,000',
  '$35,000 – $75,000',
  '$75,000 – $120,000',
  '$120,000+',
];

const timelines = [
  'As soon as possible',
  '1 – 3 Months',
  '3 – 6 Months',
  '6+ Months',
  'Planning & Budgeting Phase',
];

export const QuoteWizard: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedSuccess, setSubmittedSuccess] = useState<boolean>(false);
  const [confirmationId, setConfirmationId] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const [formData, setFormData] = useState<QuoteFormData>({
    serviceTypes: [],
    budgetRange: '$35,000 – $75,000',
    timeline: '1 – 3 Months',
    propertyType: 'Single Family Residence',
    city: '',
    stateOrProvince: '',
    postalCode: '',
    fullName: '',
    email: '',
    phone: '',
    preferredContact: 'phone',
    projectDetails: '',
  });

  const toggleServiceType = (serviceId: string) => {
    setFormData((prev) => {
      const exists = prev.serviceTypes.includes(serviceId);
      if (exists) {
        return { ...prev, serviceTypes: prev.serviceTypes.filter((s) => s !== serviceId) };
      } else {
        return { ...prev, serviceTypes: [...prev.serviceTypes, serviceId] };
      }
    });
  };

  const handleNext = () => {
    setErrorMsg('');
    if (step === 1 && formData.serviceTypes.length === 0) {
      setErrorMsg('Please select at least one project category.');
      return;
    }
    if (step === 4 && (!formData.city || !formData.stateOrProvince)) {
      setErrorMsg('Please enter your city and state or province.');
      return;
    }
    if (step === 5) {
      if (!formData.fullName.trim()) {
        setErrorMsg('Please enter your full name.');
        return;
      }
      if (!formData.email.includes('@')) {
        setErrorMsg('Please enter a valid email address.');
        return;
      }
      if (!formData.phone.trim()) {
        setErrorMsg('Please enter a phone number.');
        return;
      }
    }

    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setErrorMsg('');
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const result = await submitQuoteRequest(formData);
      if (result.success) {
        setSubmittedSuccess(true);
        setConfirmationId(result.id);
        if (onComplete) onComplete();
      } else {
        setErrorMsg('An error occurred submitting your request. Please try again.');
      }
    } catch (err) {
      setErrorMsg('Network error submitting request. Please try again.');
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
          Request Confirmed — ID: {confirmationId}
        </span>

        <h3 className="font-serif text-3xl text-[#151A18] font-bold">
          Thank You, {formData.fullName}!
        </h3>

        <p className="text-sm text-[#667069] leading-relaxed max-w-lg mx-auto">
          We have received your project details for <strong className="text-[#151A18]">{formData.serviceTypes.join(', ')}</strong> in <strong className="text-[#151A18]">{formData.city}, {formData.stateOrProvince}</strong>. A NORTH & ALDER senior project director will contact you via {formData.preferredContact} within 24 business hours.
        </p>

        <div className="p-4 rounded-xl bg-[#F5F3EE] border border-[#DEDCD5] text-left text-xs space-y-2 text-[#151A18]">
          <div className="font-bold uppercase tracking-wider text-[#18352A] border-b border-[#DEDCD5] pb-1">
            Summary of Submission
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div><span className="text-[#667069]">Budget:</span> {formData.budgetRange}</div>
            <div><span className="text-[#667069]">Timeline:</span> {formData.timeline}</div>
            <div><span className="text-[#667069]">Email:</span> {formData.email}</div>
            <div><span className="text-[#667069]">Phone:</span> {formData.phone}</div>
          </div>
        </div>

        <button
          onClick={() => {
            setSubmittedSuccess(false);
            setStep(1);
          }}
          className="bg-[#18352A] hover:bg-[#29483A] text-white text-xs uppercase tracking-wider font-bold px-6 py-3 rounded-lg transition-colors"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[#DEDCD5] shadow-xl p-6 sm:p-10 max-w-3xl mx-auto space-y-8">
      {/* Progress Header */}
      <div className="space-y-3">
        <div className="flex justify-between items-center text-xs font-sans">
          <span className="text-[#C49A68] font-bold uppercase tracking-wider">
            Step {step} of 6
          </span>
          <span className="text-[#667069]">
            {step === 1 && 'Project Selection'}
            {step === 2 && 'Investment Range'}
            {step === 3 && 'Desired Timeline'}
            {step === 4 && 'Property Location'}
            {step === 5 && 'Contact Information'}
            {step === 6 && 'Project Details & Confirm'}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#E4D7C5]/40 h-2 rounded-full overflow-hidden">
          <div
            className="bg-[#18352A] h-full transition-all duration-300 ease-out"
            style={{ width: `${(step / 6) * 100}%` }}
          />
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-lg font-medium">
          {errorMsg}
        </div>
      )}

      {/* Step 1: Project Selection */}
      {step === 1 && (
        <div className="space-y-6">
          <div className="text-center sm:text-left">
            <h2 className="font-serif text-3xl text-[#151A18] font-semibold">
              What would you like to improve?
            </h2>
            <p className="text-xs text-[#667069] mt-1">
              Select all categories that apply to your vision.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {projectTypesList.map((item) => {
              const selected = formData.serviceTypes.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleServiceType(item.id)}
                  className={`p-4 rounded-xl text-left border transition-all flex items-start justify-between ${
                    selected
                      ? 'bg-[#18352A] text-white border-[#18352A] shadow-md ring-2 ring-[#C49A68]/50'
                      : 'bg-[#F5F3EE] text-[#151A18] border-[#DEDCD5] hover:border-[#18352A]/50 hover:bg-[#E4D7C5]/30'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="font-bold text-sm font-sans">{item.title}</div>
                    <div className={`text-xs ${selected ? 'text-[#E4D7C5]' : 'text-[#667069]'}`}>
                      {item.desc}
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${selected ? 'border-[#C49A68] bg-[#C49A68] text-[#151A18]' : 'border-[#667069]'}`}>
                    {selected && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 2: Budget */}
      {step === 2 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-serif text-3xl text-[#151A18] font-semibold">
              What is your approximate budget?
            </h2>
            <p className="text-xs text-[#667069] mt-1">
              This helps us curate materials and design solutions that fit your financial goals.
            </p>
          </div>

          <div className="space-y-3">
            {budgetRanges.map((range) => {
              const selected = formData.budgetRange === range;
              return (
                <button
                  key={range}
                  type="button"
                  onClick={() => setFormData({ ...formData, budgetRange: range })}
                  className={`w-full p-4 rounded-xl text-left border transition-all flex items-center justify-between ${
                    selected
                      ? 'bg-[#18352A] text-white border-[#18352A] shadow-md'
                      : 'bg-[#F5F3EE] text-[#151A18] border-[#DEDCD5] hover:bg-[#E4D7C5]/30'
                  }`}
                >
                  <span className="font-bold text-sm">{range}</span>
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selected ? 'border-[#C49A68] bg-[#C49A68] text-[#151A18]' : 'border-[#667069]'}`}>
                    {selected && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 3: Timeline */}
      {step === 3 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-serif text-3xl text-[#151A18] font-semibold">
              When would you like to start?
            </h2>
            <p className="text-xs text-[#667069] mt-1">
              We manage lead times for permits, custom cabinetry, and stone fabrication.
            </p>
          </div>

          <div className="space-y-3">
            {timelines.map((t) => {
              const selected = formData.timeline === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFormData({ ...formData, timeline: t })}
                  className={`w-full p-4 rounded-xl text-left border transition-all flex items-center justify-between ${
                    selected
                      ? 'bg-[#18352A] text-white border-[#18352A] shadow-md'
                      : 'bg-[#F5F3EE] text-[#151A18] border-[#DEDCD5] hover:bg-[#E4D7C5]/30'
                  }`}
                >
                  <span className="font-bold text-sm">{t}</span>
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selected ? 'border-[#C49A68] bg-[#C49A68] text-[#151A18]' : 'border-[#667069]'}`}>
                    {selected && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 4: Location */}
      {step === 4 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-serif text-3xl text-[#151A18] font-semibold">
              Where is the property located?
            </h2>
            <p className="text-xs text-[#667069] mt-1">
              We serve homeowners across the United States and Canada.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-xs font-semibold text-[#151A18] mb-1">
                Property Type
              </label>
              <select
                value={formData.propertyType}
                onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18] focus:bg-white"
              >
                <option value="Single Family Residence">Single Family Residence</option>
                <option value="Townhome / Luxury Villa">Townhome / Luxury Villa</option>
                <option value="Heritage / Historic Residence">Heritage / Historic Residence</option>
                <option value="Estate Property">Estate Property</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#151A18] mb-1">
                City *
              </label>
              <input
                type="text"
                placeholder="e.g. Austin, Toronto, Vancouver"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#151A18] mb-1">
                State / Province *
              </label>
              <input
                type="text"
                placeholder="e.g. TX, ON, BC, AB"
                value={formData.stateOrProvince}
                onChange={(e) => setFormData({ ...formData, stateOrProvince: e.target.value })}
                className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#151A18] mb-1">
                Postal / ZIP Code
              </label>
              <input
                type="text"
                placeholder="e.g. 78701 or M5V 2T6"
                value={formData.postalCode}
                onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18] focus:bg-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Contact */}
      {step === 5 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-serif text-3xl text-[#151A18] font-semibold">
              Who should we deliver the estimate to?
            </h2>
            <p className="text-xs text-[#667069] mt-1">
              Your contact info is strictly confidential and never shared.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#151A18] mb-1">
                Full Name *
              </label>
              <input
                type="text"
                placeholder="e.g. Marcus Vance"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18] focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#151A18] mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  placeholder="marcus@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#151A18] mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  placeholder="(512) 555-0199"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full p-3 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#151A18] mb-1">
                Preferred Contact Method
              </label>
              <div className="flex space-x-4 text-xs font-sans">
                {['phone', 'email', 'text'].map((method) => (
                  <label key={method} className="flex items-center space-x-2 cursor-pointer capitalize">
                    <input
                      type="radio"
                      name="preferredContact"
                      checked={formData.preferredContact === method}
                      onChange={() => setFormData({ ...formData, preferredContact: method as any })}
                      className="accent-[#29483A]"
                    />
                    <span>{method}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 6: Details & Submit */}
      {step === 6 && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h2 className="font-serif text-3xl text-[#151A18] font-semibold">
              Project Description & Notes
            </h2>
            <p className="text-xs text-[#667069] mt-1">
              Tell us a little about your aesthetic preferences, current issues, or specific must-haves.
            </p>
          </div>

          <div>
            <textarea
              rows={4}
              placeholder="e.g. We want to remove the kitchen wall connecting to the dining room, add a waterfall quartz island, and build a cedar pergola with outdoor grill island in the backyard..."
              value={formData.projectDetails}
              onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
              className="w-full p-4 rounded-xl border border-[#DEDCD5] bg-[#F5F3EE] text-sm text-[#151A18] focus:bg-white"
            />
          </div>

          <div className="bg-[#F5F3EE] p-4 rounded-xl border border-[#DEDCD5] space-y-2 text-xs">
            <div className="font-bold uppercase tracking-wider text-[#18352A]">
              Review Request Summary
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[#667069]">
              <div><strong>Services:</strong> {formData.serviceTypes.join(', ')}</div>
              <div><strong>Budget:</strong> {formData.budgetRange}</div>
              <div><strong>Timeline:</strong> {formData.timeline}</div>
              <div><strong>Location:</strong> {formData.city}, {formData.stateOrProvince}</div>
              <div><strong>Contact:</strong> {formData.fullName} ({formData.phone})</div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#18352A] hover:bg-[#29483A] text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <span>Submitting Your Request...</span>
            ) : (
              <>
                <span>Submit Estimate Request</span>
                <ArrowRight className="w-4 h-4 text-[#C49A68]" />
              </>
            )}
          </button>
        </form>
      )}

      {/* Wizard Buttons */}
      <div className="flex justify-between items-center pt-4 border-t border-[#DEDCD5]">
        {step > 1 ? (
          <button
            type="button"
            onClick={handleBack}
            className="text-xs font-bold uppercase tracking-wider text-[#18352A] flex items-center gap-1 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
        ) : <div />}

        {step < 6 && (
          <button
            type="button"
            onClick={handleNext}
            className="bg-[#18352A] hover:bg-[#29483A] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-lg flex items-center gap-2 shadow-sm transition-all"
          >
            <span>Next Step</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C49A68]" />
          </button>
        )}
      </div>
    </div>
  );
};
