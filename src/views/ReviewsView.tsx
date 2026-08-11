import React from 'react';
import { Star, ShieldCheck, CheckCircle2, Award } from 'lucide-react';
import { reviewsData, reviewStats } from '../data/reviews';

interface ReviewsViewProps {
  onNavigate: (path: string) => void;
}

export const ReviewsView: React.FC<ReviewsViewProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3.5 py-1.5 rounded-full border border-[#DEDCD5]">
          Verified Proof & Reputation
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#151A18] font-normal">
          Client Stories & Reviews
        </h1>
        <p className="text-base text-[#667069] leading-relaxed">
          Read unedited feedback from homeowners across Travis County TX, Greater Toronto ON, Metro Vancouver BC, and Calgary AB.
        </p>
      </div>

      {/* Ratings Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-[#18352A] text-white p-8 rounded-3xl border border-[#29483A] grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div>
          <div className="flex justify-center text-[#C49A68] mb-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#C49A68]" />
            ))}
          </div>
          <div className="font-serif text-3xl font-bold">{reviewStats.averageRating} / 5.0</div>
          <div className="text-xs text-[#E4D7C5]/70">Overall Rating</div>
        </div>

        <div>
          <div className="font-serif text-3xl font-bold text-[#C49A68]">{reviewStats.fiveStarPercentage}%</div>
          <div className="text-xs text-[#E4D7C5]/70">5-Star Feedback</div>
        </div>

        <div>
          <div className="font-serif text-3xl font-bold text-white">{reviewStats.onTimeCompletionRate}%</div>
          <div className="text-xs text-[#E4D7C5]/70">On-Time Completion</div>
        </div>

        <div>
          <div className="font-serif text-3xl font-bold text-[#C49A68]">100%</div>
          <div className="text-xs text-[#E4D7C5]/70">Fixed-Price Guarantee</div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reviewsData.map((rev) => (
          <div key={rev.id} className="bg-white p-8 rounded-3xl border border-[#DEDCD5] shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex text-[#C49A68]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C49A68]" />
                  ))}
                </div>
                <span className="text-[10px] uppercase font-bold text-[#667069] bg-[#F5F3EE] px-2.5 py-1 rounded">
                  {rev.date}
                </span>
              </div>

              <h3 className="font-serif text-xl font-semibold text-[#151A18]">{rev.title}</h3>
              <p className="text-xs text-[#667069] leading-relaxed italic">
                "{rev.comment}"
              </p>
            </div>

            <div className="pt-4 border-t border-[#DEDCD5] flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-[#151A18]">{rev.author}</div>
                <div className="text-[#C49A68] font-medium">{rev.location} • {rev.serviceCategory}</div>
              </div>
              {rev.projectSlug && (
                <button
                  onClick={() => onNavigate(`/projects/${rev.projectSlug}`)}
                  className="text-[10px] font-bold text-[#18352A] underline hover:text-[#C49A68]"
                >
                  View Case Study
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center space-y-4 pt-8">
        <h3 className="font-serif text-3xl text-[#151A18] font-bold">
          Ready to experience fixed-price renovation excellence?
        </h3>
        <button
          onClick={() => onNavigate('/quote')}
          className="bg-[#18352A] hover:bg-[#29483A] text-white text-xs font-bold uppercase tracking-wider px-8 py-3.5 rounded-xl transition-colors"
        >
          Request Free Quote
        </button>
      </div>
    </div>
  );
};
