import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import WordInput from './components/WordInput';
import GameResult from './components/GameResult';
import Loader from './components/Loader';
import { analyzeWord } from './services/geminiService';
import { WordAnalysis } from './types';

const App: React.FC = () => {
  const [word, setWord] = useState('');
  const [submittedWord, setSubmittedWord] = useState('');
  const [analysis, setAnalysis] = useState<WordAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeNewWord = async (wordToAnalyze: string) => {
    const searchTerm = wordToAnalyze.trim();
    if (!searchTerm) return;
    
    if (searchTerm.split(' ').length > 1) {
        setError("Please enter a single word for analysis.");
        return;
    }

    setIsLoading(true);
    setAnalysis(null);
    setError(null);
    setWord(searchTerm); 
    setSubmittedWord(searchTerm);

    try {
        const result = await analyzeWord(searchTerm.toLowerCase());
        setAnalysis(result);
    } catch (err) {
        if (err instanceof Error) {
             if (err.message.includes("400") || err.message.includes("JSON")) {
                 setError(`Could not analyze "${searchTerm}". Please check the spelling or try a different word.`);
            } else {
                setError(err.message);
            }
        } else {
            setError('An unknown error occurred.');
        }
    } finally {
        setIsLoading(false);
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    analyzeNewWord(word);
  };

  const handleWordClick = (clickedWord: string) => {
    analyzeNewWord(clickedWord);
  };

  const renderContent = () => {
    if (isLoading) {
      return <Loader />;
    }
    if (error) {
      return <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>;
    }
    if (analysis) {
      return <GameResult analysis={analysis} searchedWord={submittedWord} onWordClick={handleWordClick} />;
    }
    return (
        <div className="text-center text-violet-300">
            <h2 className="text-2xl mb-4">Welcome to WordWise!</h2>
            <p className="max-w-2xl mx-auto">
                Enter a word to discover its synonyms, antonyms, usage frequency, and see an AI-generated artistic representation.
                Try words like "ephemeral", "sonder", or "luminescence" to see it in action.
            </p>
        </div>
    );
  };

  return (
    <div className="bg-gray-900 min-h-screen font-sans text-white" style={{background: 'radial-gradient(circle, rgba(31,28,68,1) 0%, rgba(19,17,40,1) 100%)'}}>
      <div className="container mx-auto px-4 py-8">
        <Header />
        <main className="mt-8">
          <WordInput
            word={word}
            setWord={setWord}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
          <div className="mt-12">
            {renderContent()}
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;