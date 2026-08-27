import React, { useState } from 'react';
import { Shuffle } from 'lucide-react';
import { useDesignStore } from '../../store/useDesignStore';
import { fontPairings, availableFonts } from '../../data/fontPairings';

export default function TypographyPanel() {
  const { typography, updateTypography, generateTypography, setToast } = useDesignStore();
  const [showAllFonts, setShowAllFonts] = useState(false);
  
  const handlePairingSelect = (pairing) => {
    updateTypography({
      ...typography,
      headingFont: pairing.heading,
      bodyFont: pairing.body
    });
    setToast(`Applied ${pairing.name} pairing`);
  };
  
  const handleRandomize = () => {
    generateTypography();
    setToast('Typography randomized');
  };
  
  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Typography</h2>
        <button
          onClick={handleRandomize}
          className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
          title="Randomize typography"
        >
          <Shuffle size={14} />
        </button>
      </div>
      
      {/* Font Pairing */}
      <div>
        <h3 className="text-xs font-semibold mb-2 uppercase text-gray-500 dark:text-gray-400">Font Pairing</h3>
        <div className="grid grid-cols-2 gap-2">
          {fontPairings.map(pairing => (
            <button
              key={pairing.id}
              onClick={() => handlePairingSelect(pairing)}
              className={`p-2 rounded-lg border text-left transition-colors ${
                typography.headingFont === pairing.heading && typography.bodyFont === pairing.body
                  ? 'border-gray-900 dark:border-white bg-gray-50 dark:bg-gray-800'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-400'
              }`}
            >
              <div className="text-xs font-bold" style={{ fontFamily: pairing.heading }}>{pairing.name}</div>
              <div className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">
                {pairing.heading} / {pairing.body}
              </div>
            </button>
          ))}
        </div>
      </div>
      
      {/* Font Selection */}
      <div className="space-y-3">
        <div>
          <label className="text-xs font-medium mb-1 block">Heading Font</label>
          <select
            value={typography.headingFont}
            onChange={(e) => updateTypography({ ...typography, headingFont: e.target.value })}
            className="w-full px-2 py-2 text-xs border border-gray-200 dark:border-gray-700 rounded bg-transparent"
          >
            {availableFonts.map(font => (
              <option key={font} value={font} style={{ fontFamily: font }}>{font}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs font-medium mb-1 block">Body Font</label>
          <select
            value={typography.bodyFont}
            onChange={(e) => updateTypography({ ...typography, bodyFont: e.target.value })}
            className="w-full px-2 py-2 text-xs border border-gray-200 dark:border-gray-700 rounded bg-transparent"
          >
            {availableFonts.map(font => (
              <option key={font} value={font} style={{ fontFamily: font }}>{font}</option>
            ))}
          </select>
        </div>
      </div>
      
      {/* Size Controls */}
      <div className="space-y-4">
        <div>
          <label className="text-xs font-medium mb-1 block">Base Font Size: {typography.baseSize}px</label>
          <input
            type="range"
            min="12"
            max="20"
            step="1"
            value={typography.baseSize}
            onChange={(e) => updateTypography({ ...typography, baseSize: parseInt(e.target.value) })}
          />
        </div>
        <div>
          <label className="text-xs font-medium mb-1 block">Scale: {typography.scale.toFixed(2)}</label>
          <input
            type="range"
            min="1.1"
            max="1.5"
            step="0.05"
            value={typography.scale}
            onChange={(e) => updateTypography({ ...typography, scale: parseFloat(e.target.value) })}
          />
        </div>
        <div>
          <label className="text-xs font-medium mb-1 block">Line Height: {typography.lineHeight.toFixed(2)}</label>
          <input
            type="range"
            min="1.2"
            max="2.0"
            step="0.1"
            value={typography.lineHeight}
            onChange={(e) => updateTypography({ ...typography, lineHeight: parseFloat(e.target.value) })}
          />
        </div>
        <div>
          <label className="text-xs font-medium mb-1 block">Letter Spacing: {typography.letterSpacing.toFixed(3)}em</label>
          <input
            type="range"
            min="0"
            max="0.1"
            step="0.005"
            value={typography.letterSpacing}
            onChange={(e) => updateTypography({ ...typography, letterSpacing: parseFloat(e.target.value) })}
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-xs font-medium mb-1 block">Heading Weight: {typography.weights.heading}</label>
            <select
              value={typography.weights.heading}
              onChange={(e) => updateTypography({ ...typography, weights: { ...typography.weights, heading: parseInt(e.target.value) } })}
              className="w-full px-2 py-1.5 text-xs border border-gray-200 dark:border-gray-700 rounded bg-transparent"
            >
              {[400, 500, 600, 700, 800, 900].map(w => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium mb-1 block">Body Weight: {typography.weights.body}</label>
            <select
              value={typography.weights.body}
              onChange={(e) => updateTypography({ ...typography, weights: { ...typography.weights, body: parseInt(e.target.value) } })}
              className="w-full px-2 py-1.5 text-xs border border-gray-200 dark:border-gray-700 rounded bg-transparent"
            >
              {[300, 400, 500, 600, 700].map(w => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>
        </div>
      </div>
      
      {/* Preview */}
      <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-700">
        <div style={{ fontFamily: typography.headingFont, fontWeight: typography.weights.heading }} className="text-2xl mb-2">
          Heading Preview
        </div>
        <div style={{ fontFamily: typography.bodyFont, fontWeight: typography.weights.body }} className="text-sm opacity-80">
          Body text preview. The quick brown fox jumps over the lazy dog. This shows how your body copy will look with the selected fonts and settings.
        </div>
      </div>
    </div>
  );
}