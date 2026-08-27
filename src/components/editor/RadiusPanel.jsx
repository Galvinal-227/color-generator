import React from 'react';
import { useDesignStore } from '../../store/useDesignStore';
import { Shuffle } from 'lucide-react';

export default function RadiusPanel() {
  const { radius, updateRadius, generateRadius, setToast } = useDesignStore();
  
  const handleChange = (key, value) => {
    updateRadius({ ...radius, [key]: parseInt(value) });
  };
  
  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Radius</h2>
        <button
          onClick={() => { generateRadius(); setToast('Radius randomized'); }}
          className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <Shuffle size={14} />
        </button>
      </div>
      
      <div className="space-y-4">
        {Object.entries(radius).filter(([key]) => key !== 'full').map(([key, value]) => (
          <div key={key}>
            <label className="text-xs font-medium mb-1 block capitalize">
              {key}: {value}px
            </label>
            <input
              type="range"
              min="0"
              max="32"
              step="1"
              value={value}
              onChange={(e) => handleChange(key, e.target.value)}
            />
          </div>
        ))}
      </div>
      
      <div>
        <h3 className="text-xs font-semibold uppercase text-gray-500 dark:text-gray-400 mb-3">Preview</h3>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(radius).map(([key, value]) => (
            <div key={key} className="text-center">
              <div
                className="w-20 h-20 mx-auto border-2 border-gray-900 dark:border-white bg-gray-100 dark:bg-gray-800"
                style={{ borderRadius: value }}
              />
              <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-1 block capitalize">
                {key} ({value}px)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}