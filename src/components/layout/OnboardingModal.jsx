import React from 'react';
import { useDesignStore } from '../../store/useDesignStore';
import { Sparkles, FileJson, Rocket } from 'lucide-react';

export default function OnboardingModal() {
  const { setOnboardingComplete, generateEverything, setCommandPaletteOpen, importTokens } = useDesignStore();
  
  const handleStartFromScratch = () => {
    setOnboardingComplete(true);
  };
  
  const handleGenerateRandom = () => {
    generateEverything();
    setOnboardingComplete(true);
  };
  
  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const tokens = JSON.parse(event.target.result);
        importTokens(tokens);
        setOnboardingComplete(true);
      } catch (err) {
        alert('Invalid JSON');
      }
    };
    reader.readAsText(file);
  };
  
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 p-8">
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gray-900 dark:bg-white flex items-center justify-center mx-auto mb-4">
            <Sparkles size={28} className="text-white dark:text-gray-900" />
          </div>
          <h1 className="text-xl font-bold mb-2">Welcome to GWD</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Build your design system visually. Create, customize, and export production-ready design tokens.
          </p>
        </div>
        
        <div className="space-y-3">
          <button
            onClick={handleStartFromScratch}
            className="w-full px-4 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg text-sm font-medium hover:opacity-90 flex items-center justify-center gap-2"
          >
            <Rocket size={16} /> Start from Scratch
          </button>
          <button
            onClick={handleGenerateRandom}
            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center justify-center gap-2"
          >
            <Sparkles size={16} /> Generate Random System
          </button>
          <label className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center justify-center gap-2 cursor-pointer">
            <FileJson size={16} /> Import JSON
            <input type="file" accept=".json" className="hidden" onChange={handleImport} />
          </label>
        </div>
        
        <p className="text-xs text-center text-gray-400 dark:text-gray-500 mt-6">
          Press <kbd className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded border border-gray-300 dark:border-gray-600">/</kbd> anytime to open command palette
        </p>
      </div>
    </div>
  );
}