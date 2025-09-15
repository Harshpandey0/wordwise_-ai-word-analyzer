import React from 'react';

interface SuggestionCardProps {
  title: string;
  icon: JSX.Element;
  children: React.ReactNode;
}

const SuggestionCard: React.FC<SuggestionCardProps> = ({ title, icon, children }) => {
  return (
    <div className="bg-white/5 p-6 rounded-xl border border-white/10 backdrop-blur-lg">
      <h3 className="text-xl font-semibold text-fuchsia-300 mb-4 flex items-center">
        <span className="mr-3">{icon}</span>
        {title}
      </h3>
      <div className="text-gray-300 space-y-2">
        {children}
      </div>
    </div>
  );
};

export default SuggestionCard;