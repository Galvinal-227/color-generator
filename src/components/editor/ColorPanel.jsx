import React, { useState } from 'react';
import { FaPalette, FaExchangeAlt, FaEye } from 'react-icons/fa';
import { IoReload } from 'react-icons/io5';
import { useDesignStore } from '../../store/useDesignStore';
import { useAuth } from '../../context/AuthContext';
import { paletteModes } from '../../data/paletteModes';
import { checkContrast } from '../../utils/contrastUtils';

const colorKeys = [
  'primary', 'secondary', 'accent', 'background', 'surface',
  'text', 'mutedText', 'border', 'success', 'warning', 'error', 'info'
];

export default function ColorPanel() {
  const { colors, updateColors, generatePaletteFromColor, setToast } = useDesignStore();
  const { user, openAuthPage } = useAuth(); // <-- gunakan openAuthPage

  const [baseColor, setBaseColor] = useState(colors.primary);
  const [mode, setMode] = useState('analogous');
  const [contrastBg, setContrastBg] = useState(colors.background);
  const [contrastText, setContrastText] = useState(colors.text);

  const handleGeneratePalette = () => {
    if (!user) {
      openAuthPage('login');
      setToast('Silakan login untuk generate palette');
      return;
    }
    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    setBaseColor(randomColor);
    generatePaletteFromColor(randomColor, mode);
    setToast('Palette berhasil digenerate');
  };

  const contrastResult = checkContrast(contrastBg, contrastText);

  return (
    <div className="p-4 space-y-6">
      {/* Color Tokens Grid */}
      <div>
        <h2 className="text-sm font-semibold mb-3 flex items-center gap-2">
          <FaPalette size={14} /> Colors
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {colorKeys.map((key) => (
            <div key={key} className="flex items-center gap-2 p-2 rounded-lg border border-gray-200 dark:border-gray-700">
              <input
                type="color"
                value={colors[key]}
                onChange={(e) => updateColors({ ...colors, [key]: e.target.value })}
                className="w-6 h-6"
                title={key}
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                <div className="text-[10px] text-gray-500 dark:text-gray-400 uppercase">{colors[key]}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Generate Palette */}
      <div>
        <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
          <FaExchangeAlt size={14} /> Generate Palette
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={baseColor}
              onChange={(e) => setBaseColor(e.target.value)}
              className="w-8 h-8"
            />
            <input
              type="text"
              value={baseColor}
              onChange={(e) => setBaseColor(e.target.value)}
              className="flex-1 px-2 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded bg-transparent"
            />
          </div>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="w-full px-2 py-1.5 text-xs border border-gray-200 dark:border-gray-700 rounded bg-transparent"
          >
            {paletteModes.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} - {m.description}
              </option>
            ))}
          </select>
          <button
            onClick={handleGeneratePalette}
            className="w-full px-3 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg text-xs font-medium hover:opacity-90 flex items-center justify-center gap-2"
          >
            <IoReload size={14} /> Generate Palette
          </button>
        </div>
      </div>

      {/* Contrast Checker */}
      <div>
        <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
          <FaEye size={14} /> Contrast Checker
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div>
              <label className="text-[10px] text-gray-500 dark:text-gray-400 block">Text</label>
              <input
                type="color"
                value={contrastText}
                onChange={(e) => setContrastText(e.target.value)}
                className="w-8 h-8"
              />
            </div>
            <div>
              <label className="text-[10px] text-gray-500 dark:text-gray-400 block">Background</label>
              <input
                type="color"
                value={contrastBg}
                onChange={(e) => setContrastBg(e.target.value)}
                className="w-8 h-8"
              />
            </div>
            <div
              className="flex-1 p-2 rounded border border-gray-200 dark:border-gray-700"
              style={{ backgroundColor: contrastBg, color: contrastText }}
            >
              <span className="text-xs font-medium">Preview</span>
            </div>
          </div>
          <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
            <div className="text-lg font-bold">{contrastResult.ratio}:1</div>
            <div className="mt-2 space-y-1 text-xs">
              <div className={`flex items-center gap-1 ${contrastResult.aaNormal ? 'text-green-500' : 'text-red-500'}`}>
                {contrastResult.aaNormal ? '✓' : '✕'} WCAG AA Normal
              </div>
              <div className={`flex items-center gap-1 ${contrastResult.aaaLarge ? 'text-green-500' : 'text-red-500'}`}>
                {contrastResult.aaaLarge ? '✓' : '✕'} WCAG AAA Large
              </div>
              {contrastResult.suggestion && (
                <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-[10px] text-gray-500">Suggested: </span>
                  <span className="font-mono text-[10px]">{contrastResult.suggestion}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}