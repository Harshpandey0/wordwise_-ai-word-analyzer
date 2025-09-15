import React from 'react';

interface WordInputProps {
  word: string;
  setWord: (word: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

const SearchIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
    </svg>
);


const WordInput: React.FC<WordInputProps> = ({ word, setWord, onSubmit, isLoading }) => {
  return (
    <form onSubmit={onSubmit} className="w-full max-w-lg mx-auto">
      <div className="flex items-center bg-white/10 border-2 border-brand-primary rounded-full shadow-lg overflow-hidden backdrop-blur-sm">
        <input
          type="text"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          placeholder="Enter any word..."
          className="w-full bg-transparent text-white placeholder-gray-400 text-lg px-6 py-4 focus:outline-none"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !word}
          className="bg-brand-secondary hover:bg-blue-500 disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-bold py-4 px-6 transition-colors duration-300 flex items-center space-x-2"
        >
            <SearchIcon />
            <span>Analyze</span>
        </button>
      </div>
    </form>
  );
};

export default WordInput;