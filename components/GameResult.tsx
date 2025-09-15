import React, { useState, useEffect } from 'react';
import { WordAnalysis, WordDefinition, Difficulty } from '../types';
import SuggestionCard from './SuggestionCard';

interface GameResultProps {
  analysis: WordAnalysis;
  searchedWord: string;
  onWordClick: (word: string) => void;
}

const getDifficultyClass = (difficulty: Difficulty) => {
    switch (difficulty) {
        case Difficulty.Easy: return 'bg-green-500/20 text-green-300 border-green-500/30';
        case Difficulty.Medium: return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
        case Difficulty.Hard: return 'bg-red-500/20 text-red-300 border-red-500/30';
        default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
}

const PronounceableWordDisplay: React.FC<{ word: string }> = ({ word }) => {
    const [isSpeaking, setIsSpeaking] = useState(false);
    const synth = window.speechSynthesis;

    useEffect(() => {
        return () => {
            if (synth?.speaking) {
                synth.cancel();
            }
        };
    }, [word, synth]);

    const handlePronounce = () => {
        if (!synth || isSpeaking) return;

        synth.cancel(); // Clear queue
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        synth.speak(utterance);
    };

    return (
        <div className="flex items-center justify-center gap-4">
            <h2 className="text-5xl font-bold capitalize bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 to-teal-300">
                {word}
            </h2>
            <button
                onClick={handlePronounce}
                disabled={isSpeaking}
                className={`text-violet-300 hover:text-white transition-colors duration-200 disabled:opacity-50 ${isSpeaking ? 'animate-pulse-speech' : ''}`}
                aria-label={`Pronounce the word: ${word}`}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
            </button>
        </div>
    );
};


const WordList: React.FC<{ words: WordDefinition[], onWordClick: (word: string) => void }> = ({ words, onWordClick }) => (
    <div className="flex flex-wrap gap-2">
        {words.map(({ word, difficulty }, index) => (
            <button
                key={index}
                onClick={() => onWordClick(word)}
                className={`px-3 py-1 text-sm rounded-full border ${getDifficultyClass(difficulty)} transition-transform duration-200 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-accent`}
            >
                {word}
            </button>
        ))}
    </div>
);

const GameResult: React.FC<GameResultProps> = ({ analysis, searchedWord, onWordClick }) => {
    const { synonyms, antonyms, usageFrequency, exampleSentence, imageUrl } = analysis;

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="text-center">
                <PronounceableWordDisplay word={searchedWord} />
                <p className="text-violet-300 mt-2 text-lg">Usage Frequency: <span className="font-semibold">{usageFrequency}</span></p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {/* Image Section */}
                <div className="lg:col-span-2">
                    {imageUrl ? (
                        <img 
                            src={`data:image/png;base64,${imageUrl}`} 
                            alt={`Artistic representation of ${searchedWord}`}
                            className="w-full h-auto object-cover rounded-xl shadow-2xl shadow-black/50 border-2 border-white/10"
                        />
                    ) : (
                        <div className="w-full h-full bg-white/5 rounded-xl flex items-center justify-center text-gray-400 border-2 border-dashed border-white/10 min-h-[200px]">
                            Image not available
                        </div>
                    )}
                </div>

                {/* Details Section */}
                <div className="lg:col-span-3 space-y-6">
                    <SuggestionCard title="Example Sentence" icon={<span className="text-xl">📝</span>}>
                        <p className="text-lg italic text-gray-300">"{exampleSentence}"</p>
                    </SuggestionCard>
                    <SuggestionCard title="Synonyms" icon={<span className="text-xl">🔄</span>}>
                        {synonyms && synonyms.length > 0 ? <WordList words={synonyms} onWordClick={onWordClick} /> : <p className="text-gray-400">No synonyms found.</p>}
                    </SuggestionCard>
                     <SuggestionCard title="Antonyms" icon={<span className="text-xl">↔️</span>}>
                        {antonyms && antonyms.length > 0 ? <WordList words={antonyms} onWordClick={onWordClick} /> : <p className="text-gray-400">No antonyms found.</p>}
                    </SuggestionCard>
                </div>
            </div>
        </div>
    );
};

export default GameResult;