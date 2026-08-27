import React from 'react';
import { useDesignStore } from '../../store/useDesignStore';

export default function ComponentPanel() {
  const { colors, typography, radius, shadows } = useDesignStore();
  
  return (
    <div className="p-4 space-y-6">
      <h2 className="text-sm font-semibold">Components</h2>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        These components will be previewed in the workspace. Adjust tokens to see changes.
      </p>
      
      <div className="space-y-4">
        <div className="p-3 rounded-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-xs font-semibold mb-2">Button Variants</h3>
          <div className="space-y-2">
            <button className="w-full px-3 py-2 rounded text-sm font-medium text-white" style={{ backgroundColor: colors.primary, borderRadius: radius.medium }}>
              Primary Button
            </button>
            <button className="w-full px-3 py-2 rounded text-sm font-medium border" style={{ borderColor: colors.border, color: colors.text, borderRadius: radius.medium, backgroundColor: colors.surface }}>
              Secondary Button
            </button>
            <button className="w-full px-3 py-2 rounded text-sm font-medium" style={{ color: colors.primary, borderRadius: radius.medium }}>
              Ghost Button
            </button>
          </div>
        </div>
        
        <div className="p-3 rounded-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-xs font-semibold mb-2">Input</h3>
          <input 
            type="text" 
            placeholder="Enter your email" 
            className="w-full px-3 py-2 text-sm border rounded"
            style={{ 
              borderColor: colors.border, 
              backgroundColor: colors.surface,
              color: colors.text,
              borderRadius: radius.medium,
              fontFamily: typography.bodyFont
            }}
          />
        </div>
        
        <div className="p-3 rounded-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-xs font-semibold mb-2">Card</h3>
          <div 
            className="p-4 rounded-lg"
            style={{ 
              backgroundColor: colors.surface, 
              border: `1px solid ${colors.border}`,
              borderRadius: radius.large,
              boxShadow: shadows.soft
            }}
          >
            <div className="text-sm font-semibold" style={{ fontFamily: typography.headingFont }}>Card Title</div>
            <div className="text-xs mt-1" style={{ color: colors.mutedText, fontFamily: typography.bodyFont }}>
              This is a card description with some sample text to show how it looks.
            </div>
          </div>
        </div>
        
        <div className="p-3 rounded-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-xs font-semibold mb-2">Badge</h3>
          <div className="flex gap-2 flex-wrap">
            {['primary', 'success', 'warning', 'error'].map(key => (
              <span 
                key={key}
                className="px-2 py-0.5 text-xs font-medium rounded-full"
                style={{ 
                  backgroundColor: colors[key] || colors.primary,
                  color: '#fff',
                  borderRadius: radius.full
                }}
              >
                {key}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}