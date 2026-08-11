import React from 'react';
import { teamData } from '../data/team';

interface TeamViewProps {
  onNavigate: (path: string) => void;
}

export const TeamView: React.FC<TeamViewProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68] bg-[#E4D7C5]/40 px-3.5 py-1.5 rounded-full border border-[#DEDCD5]">
          Architectural Leadership
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#151A18] font-normal">
          Meet The Leadership Team
        </h1>
        <p className="text-base text-[#667069] leading-relaxed">
          Master carpenters, interior architects, and senior project directors dedicated to fixed-price renovation excellence.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {teamData.map((member) => (
          <div key={member.id} className="bg-white rounded-3xl border border-[#DEDCD5] overflow-hidden p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center shadow-sm">
            <div className="sm:col-span-5 aspect-square rounded-2xl overflow-hidden border border-[#DEDCD5]">
              <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
            </div>
            <div className="sm:col-span-7 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C49A68]">
                {member.experience}
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#151A18]">{member.name}</h3>
              <p className="text-xs font-bold text-[#18352A]">{member.role}</p>
              <p className="text-xs text-[#667069] leading-relaxed">{member.bio}</p>
              <div className="pt-2 text-[11px] text-[#18352A] bg-[#F5F3EE] p-2 rounded-lg border border-[#DEDCD5]">
                <strong>Specialty:</strong> {member.specialty}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
