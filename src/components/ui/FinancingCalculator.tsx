import React, { useState } from 'react';
import { Calculator, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface FinancingCalculatorProps {
  onNavigate?: (path: string) => void;
}

export const FinancingCalculator: React.FC<FinancingCalculatorProps> = ({ onNavigate }) => {
  const [projectCost, setProjectCost] = useState<number>(35000);
  const [termMonths, setTermMonths] = useState<number>(60);
  const [estimatedAPR] = useState<number>(7.99);

  // Estimated monthly payment formula: P * (r * (1 + r)^n) / ((1 + r)^n - 1)
  const calculateMonthlyPayment = () => {
    const monthlyRate = estimatedAPR / 100 / 12;
    const payment =
      (projectCost * (monthlyRate * Math.pow(1 + monthlyRate, termMonths))) /
      (Math.pow(1 + monthlyRate, termMonths) - 1);
    return isNaN(payment) ? 0 : Math.round(payment);
  };

  const monthlyPayment = calculateMonthlyPayment();

  return (
    <div className="bg-white rounded-2xl border border-[#DEDCD5] p-6 sm:p-8 shadow-xl max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-3 border-b border-[#DEDCD5] pb-4">
        <div className="p-2.5 rounded-lg bg-[#E4D7C5]/50 text-[#18352A]">
          <Calculator className="w-5 h-5 text-[#29483A]" />
        </div>
        <div>
          <h3 className="font-serif text-2xl text-[#151A18] font-semibold">
            Project Payment Estimator
          </h3>
          <p className="text-xs text-[#667069]">
            Build now with low monthly payments and flexible terms.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Cost Slider */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm font-sans font-medium text-[#151A18]">
            <span>Estimated Project Investment:</span>
            <span className="text-lg font-bold text-[#18352A] bg-[#F5F3EE] px-3 py-1 rounded border border-[#DEDCD5]">
              ${projectCost.toLocaleString()}
            </span>
          </div>
          <input
            type="range"
            min={10000}
            max={150000}
            step={2500}
            value={projectCost}
            onChange={(e) => setProjectCost(Number(e.target.value))}
            className="w-full h-2 bg-[#E4D7C5] rounded-lg appearance-none cursor-pointer accent-[#29483A]"
          />
          <div className="flex justify-between text-[11px] text-[#667069]">
            <span>$10,000</span>
            <span>$75,000</span>
            <span>$150,000+</span>
          </div>
        </div>

        {/* Term Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-[#667069]">
            Preferred Payment Term
          </label>
          <div className="grid grid-cols-4 gap-2">
            {[24, 36, 60, 120].map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setTermMonths(term)}
                className={`py-2.5 rounded-lg text-xs font-semibold font-sans transition-all border ${
                  termMonths === term
                    ? 'bg-[#18352A] text-white border-[#18352A] shadow-sm'
                    : 'bg-[#F5F3EE] text-[#151A18] border-[#DEDCD5] hover:bg-[#E4D7C5]/50'
                }`}
              >
                {term} Months ({term / 12} Yrs)
              </button>
            ))}
          </div>
        </div>

        {/* Calculation Result */}
        <div className="bg-[#18352A] text-[#F5F3EE] rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C49A68] font-bold block">
              Estimated Payment
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl sm:text-4xl font-serif font-bold text-white">
                ${monthlyPayment}
              </span>
              <span className="text-xs text-[#E4D7C5]">/ month*</span>
            </div>
            <p className="text-[11px] text-[#E4D7C5]/70 mt-1">
              Based on {termMonths} months at estimated {estimatedAPR}% APR. No prepayment penalties.
            </p>
          </div>

          {onNavigate && (
            <button
              onClick={() => onNavigate('/quote')}
              className="bg-[#C49A68] hover:bg-[#d6aa78] text-[#151A18] text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg flex items-center gap-2 transition-colors shrink-0 w-full sm:w-auto justify-center"
            >
              <span>Apply & Get Quote</span>
              <ArrowRight className="w-4 h-4 text-[#151A18]" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-[#667069]">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#29483A]" />
            <span>0% Interest Promo Options</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#29483A]" />
            <span>Soft Credit Check Initial Inquiry</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#29483A]" />
            <span>Funds Available in 24-48 Hours</span>
          </div>
        </div>

        <p className="text-[10px] text-[#667069]/80 border-t border-[#DEDCD5] pt-3 leading-tight">
          *Disclaimer: Calculator results are estimates for educational portfolio demonstration purposes only. Actual interest rates, loan amounts, and terms subject to formal lender underwriting and approval.
        </p>
      </div>
    </div>
  );
};
