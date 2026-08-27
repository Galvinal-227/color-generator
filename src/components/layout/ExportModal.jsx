import React, { useState } from 'react';
import { useDesignStore } from '../../store/useDesignStore';
import { generateCSS, generateTailwindConfig, generateJSON, generateSCSS, downloadFile } from '../../utils/exportUtils';
import { Copy, Check, Download, X } from 'lucide-react';

export default function ExportModal() {
  const { setExportModalOpen, setToast } = useDesignStore();
  const tokens = useDesignStore();
  const [format, setFormat] = useState('css');
  const [copied, setCopied] = useState(false);
  
  const getContent = () => {
    switch (format) {
      case 'css': return generateCSS(tokens);
      case 'tailwind': return generateTailwindConfig(tokens);
      case 'json': return generateJSON({ colors: tokens.colors, typography: tokens.typography, spacing: tokens.spacing, radius: tokens.radius, shadows: tokens.shadows });
      case 'scss': return generateSCSS(tokens);
      default: return '';
    }
  };
  
  const content = getContent();
  
  const handleCopy = () => {
    navigator.clipboard.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  
  const handleDownload = () => {
    const filename = `design-tokens.${format === 'tailwind' ? 'js' : format}`;
    const mimeType = format === 'json' ? 'application/json' : 'text/plain';
    downloadFile(content, filename, mimeType);
    setToast(`${format.toUpperCase()} downloaded`);
  };
  
  const formats = [
    { id: 'css', label: 'CSS Variables' },
    { id: 'tailwind', label: 'Tailwind Config' },
    { id: 'json', label: 'JSON' },
    { id: 'scss', label: 'SCSS Variables' },
  ];
  
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50" onClick={() => setExportModalOpen(false)}>
      <div 
        className="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-sm font-semibold">Export Design System</h2>
          <button onClick={() => setExportModalOpen(false)} className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
            <X size={16} />
          </button>
        </div>
        
        <div className="p-4">
          <div className="flex gap-2 mb-4">
            {formats.map(f => (
              <button
                key={f.id}
                onClick={() => setFormat(f.id)}
                className={`px-3 py-1.5 text-xs rounded ${
                  format === f.id 
                    ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900' 
                    : 'bg-gray-100 dark:bg-gray-800'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          
          <div className="relative">
            <pre className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 text-xs font-mono overflow-auto max-h-96 whitespace-pre-wrap">
              {content}
            </pre>
            <div className="absolute top-2 right-2 flex gap-1">
              <button
                onClick={handleCopy}
                className="p-1.5 rounded bg-white dark:bg-gray-700 shadow-sm hover:bg-gray-100 dark:hover:bg-gray-600"
                title="Copy to clipboard"
              >
                {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
              </button>
              <button
                onClick={handleDownload}
                className="p-1.5 rounded bg-white dark:bg-gray-700 shadow-sm hover:bg-gray-100 dark:hover:bg-gray-600"
                title="Download file"
              >
                <Download size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}