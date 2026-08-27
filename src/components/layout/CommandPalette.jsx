import React, { useState, useEffect, useRef } from 'react';
import { useDesignStore } from '../../store/useDesignStore';
import { 
  Palette, Type, Ruler, Circle, Layers, Box, Code2,
  Save, Download, Shuffle, Undo2, Redo2, Upload, RefreshCw,
  Search
} from 'lucide-react';

export default function CommandPalette() {
  const { setCommandPaletteOpen, setActivePanel, saveProject, setExportModalOpen, generateEverything, undo, redo, resetToDefaults } = useDesignStore();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  
  const commands = [
    { id: 'generate', label: 'Generate Everything', icon: Shuffle, action: () => { generateEverything(); setCommandPaletteOpen(false); } },
    { id: 'save', label: 'Save Project', icon: Save, action: () => { saveProject('Project'); setCommandPaletteOpen(false); } },
    { id: 'export', label: 'Export Design System', icon: Download, action: () => { setExportModalOpen(true); setCommandPaletteOpen(false); } },
    { id: 'colors', label: 'Open Colors Panel', icon: Palette, action: () => { setActivePanel('colors'); setCommandPaletteOpen(false); } },
    { id: 'typography', label: 'Open Typography Panel', icon: Type, action: () => { setActivePanel('typography'); setCommandPaletteOpen(false); } },
    { id: 'spacing', label: 'Open Spacing Panel', icon: Ruler, action: () => { setActivePanel('spacing'); setCommandPaletteOpen(false); } },
    { id: 'radius', label: 'Open Radius Panel', icon: Circle, action: () => { setActivePanel('radius'); setCommandPaletteOpen(false); } },
    { id: 'shadows', label: 'Open Shadows Panel', icon: Layers, action: () => { setActivePanel('shadows'); setCommandPaletteOpen(false); } },
    { id: 'components', label: 'Open Components Panel', icon: Box, action: () => { setActivePanel('components'); setCommandPaletteOpen(false); } },
    { id: 'tokens', label: 'Open Tokens Panel', icon: Code2, action: () => { setActivePanel('tokens'); setCommandPaletteOpen(false); } },
    { id: 'undo', label: 'Undo', icon: Undo2, action: () => { undo(); setCommandPaletteOpen(false); } },
    { id: 'redo', label: 'Redo', icon: Redo2, action: () => { redo(); setCommandPaletteOpen(false); } },
    { id: 'reset', label: 'Reset to Defaults', icon: RefreshCw, action: () => { resetToDefaults(); setCommandPaletteOpen(false); } },
  ];
  
  const filteredCommands = commands.filter(cmd => 
    cmd.label.toLowerCase().includes(query.toLowerCase())
  );
  
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);
  
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setCommandPaletteOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, filteredCommands.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter') {
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
      }
    }
  };
  
  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 bg-black/50" onClick={() => setCommandPaletteOpen(false)}>
      <div 
        className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <Search size={16} className="text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search commands..."
            className="flex-1 bg-transparent outline-none text-sm"
          />
          <kbd className="text-[10px] px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded border border-gray-300 dark:border-gray-600">ESC</kbd>
        </div>
        <div className="max-h-80 overflow-y-auto py-2">
          {filteredCommands.length === 0 && (
            <div className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">No commands found</div>
          )}
          {filteredCommands.map((cmd, index) => (
            <button
              key={cmd.id}
              onClick={cmd.action}
              onMouseEnter={() => setSelectedIndex(index)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                index === selectedIndex 
                  ? 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white' 
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              <cmd.icon size={16} />
              {cmd.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}