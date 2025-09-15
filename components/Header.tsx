import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center p-6 text-white">
      <h1 className="font-display text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-500 to-teal-400 mb-2">
        WordWise
      </h1>
      <p className="text-violet-200 text-lg">Your AI-Powered Word Explorer</p>
    </header>
  );
};

export default Header;