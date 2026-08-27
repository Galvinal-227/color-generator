import React from 'react';
import { useDesignStore } from '../../store/useDesignStore';
import { Shuffle } from 'lucide-react';

export default function ShadowPanel() {
  const { shadows, updateShadows, generateShadows, setToast } = useDesignStore();
  
  const handleChange = (key, value) => {
    updateShadows({ ...shadows, [key]: value });
  };
  
  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Shadows</h2>
        <button
          onClick={() => { generateShadows(); setToast('Shadows randomized'); }}
          className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <Shuffle size={14} />
        </button>
      </div>
      
      <div className="space-y-4">
        {Object.entries(shadows).filter(([key]) => key !== 'none').map(([key, value]) => (
          <div key={key}>
            <label className="text-xs font-medium mb-1 block capitalize">{key}</label>
            <input
              type="text"
              value={value}
              onChange={(e) => handleChange(key, e.target.value)}
              className="w-full px-2 py-1.5 text-xs border border-gray-200 dark:border-gray-700 rounded bg-transparent font-mono"
            />
          </div>
        ))}
      </div>
      
      <div>
        <h3 className="text-xs font-semibold uppercase text-gray-500 dark:text-gray-400 mb-3">Preview</h3>
        <div className="space-y-4">
          {Object.entries(shadows).filter(([key]) => key !== 'none').map(([key, value]) => (
            <div
              key={key}
              className="p-4 bg-white dark:bg-gray-800 rounded-lg"
              style={{ boxShadow: value }}
            >
              <span className="text-xs capitalize">{key}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}