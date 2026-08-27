import { useEffect } from 'react';
import { useDesignStore } from '../store/useDesignStore';

export function useKeyboardShortcuts() {
  useEffect(() => {
    const handleKeyDown = (e) => {
      const { commandPaletteOpen, exportModalOpen, onboardingComplete } = useDesignStore.getState();
      
      // Don't trigger shortcuts when typing in inputs
      const target = e.target;
      const isTyping = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable;
      
      // Command palette
      if (e.key === '/' && !isTyping && !commandPaletteOpen && !exportModalOpen && onboardingComplete) {
        e.preventDefault();
        useDesignStore.getState().setCommandPaletteOpen(true);
        return;
      }
      
      if (e.key === 'Escape' && commandPaletteOpen) {
        useDesignStore.getState().setCommandPaletteOpen(false);
        return;
      }
      
      if (e.key === 'Escape' && exportModalOpen) {
        useDesignStore.getState().setExportModalOpen(false);
        return;
      }
      
      // Only handle shortcuts when not in an input
      if (isTyping) return;
      
      // Save
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        const { saveProject, currentProject, projects, setToast } = useDesignStore.getState();
        const name = currentProject ? projects.find(p => p.id === currentProject)?.name || 'Untitled' : 'Untitled Project';
        saveProject(name);
        setToast('Project saved');
        return;
      }
      
      // Undo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        useDesignStore.getState().undo();
        return;
      }
      
      // Redo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && e.shiftKey) {
        e.preventDefault();
        useDesignStore.getState().redo();
        return;
      }
      
      // Generate
      if (e.key === 'g' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        useDesignStore.getState().generateEverything();
        return;
      }
      
      // Randomize colors
      if (e.key === 'r' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        useDesignStore.getState().generateColors();
        return;
      }
      
      // Export
      if (e.key === 'e' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        useDesignStore.getState().setExportModalOpen(true);
        return;
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
}