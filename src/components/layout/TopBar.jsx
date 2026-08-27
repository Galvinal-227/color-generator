import React, { useState } from 'react';
import { 
  FaSave, FaDownload, FaUndo, FaRedo, FaSun, FaMoon,
  FaChevronDown, FaPlus, FaFolderOpen, FaUpload, FaRandom,
  FaSearch, FaUser, FaSignOutAlt, FaSignInAlt
} from 'react-icons/fa';
import { useDesignStore } from '../../store/useDesignStore';
import { useAuth } from '../../context/AuthContext';
import { downloadFile, generateCSS, generateJSON, generateTailwindConfig, generateSCSS } from '../../utils/exportUtils';

export default function TopBar() {
  const { 
    theme, setTheme, undo, redo, history, 
    saveProject, currentProject, projects, loadProject,
    setCommandPaletteOpen, setExportModalOpen, setToast,
    generateEverything, importTokens
  } = useDesignStore();
  const { user, logout, openAuthPage } = useAuth();

  const [projectMenuOpen, setProjectMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const currentProjectName = currentProject 
    ? projects.find(p => p.id === currentProject)?.name || 'Untitled'
    : 'Untitled Project';

  const handleSave = () => {
    const name = currentProject 
      ? projects.find(p => p.id === currentProject)?.name || 'Untitled'
      : 'Untitled Project';
    saveProject(name);
    setToast('Project saved');
  };

  const handleExportCSS = () => {
    const tokens = useDesignStore.getState();
    const css = generateCSS(tokens);
    downloadFile(css, 'design-tokens.css', 'text/css');
    setToast('CSS downloaded');
  };

  const handleExportJSON = () => {
    const tokens = useDesignStore.getState();
    const json = generateJSON({ colors: tokens.colors, typography: tokens.typography, spacing: tokens.spacing, radius: tokens.radius, shadows: tokens.shadows });
    downloadFile(json, 'design-tokens.json', 'application/json');
    setToast('JSON downloaded');
  };

  const handleExportTailwind = () => {
    const tokens = useDesignStore.getState();
    const config = generateTailwindConfig(tokens);
    downloadFile(config, 'tailwind.config.js', 'text/javascript');
    setToast('Tailwind config downloaded');
  };

  const handleExportSCSS = () => {
    const tokens = useDesignStore.getState();
    const scss = generateSCSS(tokens);
    downloadFile(scss, 'design-tokens.scss', 'text/scss');
    setToast('SCSS downloaded');
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const tokens = JSON.parse(event.target.result);
        importTokens(tokens);
        setToast('Design system imported');
      } catch (err) {
        setToast('Invalid JSON file');
      }
    };
    reader.readAsText(file);
  };

  const handleLogout = async () => {
    await logout();
    setUserMenuOpen(false);
  };

  const handleGenerate = () => {
    if (!user) {
      openAuthPage('login');
      setToast('Please login to generate');
      return;
    }
    generateEverything();
  };

  return (
    <div className="h-12 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-3 shrink-0">
      <div className="flex items-center gap-2">
        <span className="font-bold text-sm tracking-tight">GWD</span>
        <span className="text-xs text-gray-500 dark:text-gray-400">Design System Generator</span>
      </div>

      <div className="flex items-center gap-2">
        {/* Project selector */}
        <div className="relative">
          <button
            onClick={() => setProjectMenuOpen(!projectMenuOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <FaFolderOpen size={14} />
            <span className="max-w-[120px] truncate">{currentProjectName}</span>
            <FaChevronDown size={14} />
          </button>

          {projectMenuOpen && (
            <div className="absolute top-full left-0 mt-1 w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 py-1">
              <div className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Projects</div>
              {projects.length === 0 && (
                <div className="px-3 py-2 text-xs text-gray-400 dark:text-gray-500">No projects yet</div>
              )}
              {projects.map(project => (
                <button
                  key={project.id}
                  onClick={() => { loadProject(project.id); setProjectMenuOpen(false); }}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-between ${
                    currentProject === project.id ? 'bg-gray-50 dark:bg-gray-750' : ''
                  }`}
                >
                  <span className="truncate">{project.name}</span>
                  {currentProject === project.id && <span className="text-xs text-blue-500">●</span>}
                </button>
              ))}
              <div className="border-t border-gray-200 dark:border-gray-700 mt-1 pt-1">
                <button
                  onClick={() => { saveProject('New Project'); setProjectMenuOpen(false); }}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 text-blue-500"
                >
                  <FaPlus size={14} /> New Project
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Undo/Redo */}
        <button 
          onClick={undo} 
          disabled={history.past.length === 0}
          className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          title="Undo (Ctrl+Z)"
        >
          <FaUndo size={16} />
        </button>
        <button 
          onClick={redo} 
          disabled={history.future.length === 0}
          className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          title="Redo (Ctrl+Shift+Z)"
        >
          <FaRedo size={16} />
        </button>

        <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-1" />

        {/* Generate */}
        <button 
          onClick={handleGenerate}
          className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-1"
          title="Generate Everything (G)"
        >
          <FaRandom size={16} />
          <span className="text-xs">Generate</span>
        </button>

        {/* Save */}
        <button 
          onClick={handleSave}
          className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-1"
          title="Save (Ctrl+S)"
        >
          <FaSave size={16} />
          <span className="text-xs">Save</span>
        </button>

        {/* Export */}
        <button 
          onClick={() => setExportModalOpen(true)}
          className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-1"
          title="Export"
        >
          <FaDownload size={16} />
          <span className="text-xs">Export</span>
        </button>

        {/* Import */}
        <label className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer" title="Import JSON">
          <FaUpload size={16} />
          <input type="file" accept=".json" className="hidden" onChange={handleImport} />
        </label>

        {/* Theme toggle */}
        <button 
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title="Toggle theme"
        >
          {theme === 'light' ? <FaMoon size={16} /> : <FaSun size={16} />}
        </button>

        {/* Command palette */}
        <button 
          onClick={() => setCommandPaletteOpen(true)}
          className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-1"
          title="Command Palette (/)"
        >
          <FaSearch size={16} />
          <kbd className="text-[10px] px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded border border-gray-300 dark:border-gray-600">/</kbd>
        </button>

        {/* User / Login */}
        {user ? (
          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center gap-1.5 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || 'User'} className="w-6 h-6 rounded-full" />
              ) : (
                <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  <FaUser size={14} />
                </div>
              )}
            </button>
            {userMenuOpen && (
              <div className="absolute top-full right-0 mt-1 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 py-1">
                <div className="px-3 py-2 text-xs text-gray-500 dark:text-gray-400 truncate">
                  {user.displayName || user.email}
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                >
                  <FaSignOutAlt size={14} /> Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => openAuthPage('login')}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:opacity-90"
          >
            <FaSignInAlt size={14} /> Sign In
          </button>
        )}
      </div>
    </div>
  );
}