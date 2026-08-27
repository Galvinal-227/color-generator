import React from 'react';
import { useDesignStore } from '../../store/useDesignStore';
import { Shuffle } from 'lucide-react';

export default function SpacingPanel() {
  const { spacing, updateSpacing, generateSpacing, setToast } = useDesignStore();
  
  const handleBaseChange = (e) => {
    const base = parseInt(e.target.value);
    updateSpacing({
      base,
      scale: [0, base, base * 2, base * 3, base * 4, base * 6, base * 8, base * 12, base * 16]
    });
  };
  
  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Spacing</h2>
        <button
          onClick={() => { generateSpacing(); setToast('Spacing randomized'); }}
          className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <Shuffle size={14} />
        </button>
      </div>
      
      <div>
        <label className="text-xs font-medium mb-1 block">Base Spacing: {spacing.base}px</label>
        <input
          type="range"
          min="2"
          max="8"
          step="1"
          value={spacing.base}
          onChange={handleBaseChange}
        />
      </div>
      
      <div className="space-y-2">
        <h3 className="text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">Scale</h3>
        {spacing.scale.map((value, index) => (
          <div key={index} className="flex items-center gap-3">
            <span className="text-xs w-16 text-gray-500 dark:text-gray-400">Space {index + 1}</span>
            <div className="flex-1 h-6 bg-gray-100 dark:bg-gray-800 rounded flex items-center">
              <div 
                className="h-full bg-gray-900 dark:bg-white rounded-l"
                style={{ width: `${Math.min(value * 8, 100)}%` }}
              />
            </div>
            <span className="text-xs w-10 text-right font-mono">{value}px</span>
          </div>
        ))}
      </div>
      
      <div>
        <h3 className="text-xs font-semibold uppercase text-gray-500 dark:text-gray-400 mb-2">Preview</h3>
        <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg space-y-2">
          <div style={{ padding: spacing.scale[2] }} className="bg-gray-100 dark:bg-gray-800 rounded">
            <div style={{ padding: spacing.scale[3] }} className="bg-gray-200 dark:bg-gray-700 rounded">
              <div style={{ padding: spacing.scale[4] }} className="bg-gray-300 dark:bg-gray-600 rounded">
                Nested spacing
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}