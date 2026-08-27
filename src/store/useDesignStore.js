import { create } from 'zustand';
import { produce } from 'immer';
import { generatePalette } from '../utils/colorUtils';
import { defaultDesignTokens } from '../constants/defaultTokens';

const STORAGE_KEY = 'gwd-design-system';

const loadState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Failed to load state', e);
  }
  return null;
};

const saveState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      colors: state.colors,
      typography: state.typography,
      spacing: state.spacing,
      radius: state.radius,
      shadows: state.shadows,
      projects: state.projects,
      currentProject: state.currentProject,
      theme: state.theme,
      onboardingComplete: state.onboardingComplete
    }));
  } catch (e) {
    console.error('Failed to save state', e);
  }
};

export const useDesignStore = create((set, get) => {
  const saved = loadState();

  const initialState = {
    colors: saved?.colors || defaultDesignTokens.colors,
    typography: saved?.typography || defaultDesignTokens.typography,
    spacing: saved?.spacing || defaultDesignTokens.spacing,
    radius: saved?.radius || defaultDesignTokens.radius,
    shadows: saved?.shadows || defaultDesignTokens.shadows,
    activePanel: 'colors',
    sidebarCollapsed: false,
    theme: saved?.theme || 'light',
    projects: saved?.projects || [],
    currentProject: saved?.currentProject || null,
    history: { past: [], future: [] },
    commandPaletteOpen: false,
    exportModalOpen: false,
    onboardingComplete: saved?.onboardingComplete || false,
    toast: null,
    isAuthenticated: false,
  };

  const commit = (newState) => {
    set(produce((state) => {
      Object.assign(state, newState);
      state.history.past.push(JSON.stringify({
        colors: state.colors,
        typography: state.typography,
        spacing: state.spacing,
        radius: state.radius,
        shadows: state.shadows
      }));
      if (state.history.past.length > 50) state.history.past.shift();
      state.history.future = [];
    }));
    saveState(get());
  };

  return {
    ...initialState,

    setActivePanel: (panel) => set({ activePanel: panel }),
    toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
    setTheme: (theme) => {
      set({ theme });
      document.documentElement.classList.toggle('dark', theme === 'dark');
      saveState(get());
    },

    updateColors: (colors) => commit({ colors }),
    updateTypography: (typography) => commit({ typography }),
    updateSpacing: (spacing) => commit({ spacing }),
    updateRadius: (radius) => commit({ radius }),
    updateShadows: (shadows) => commit({ shadows }),
    updateToken: (category, key, value) => {
      const current = get()[category];
      commit({ [category]: { ...current, [key]: value } });
    },

    generateColors: () => {
      const baseColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
      const palette = generatePalette(baseColor, 'analogous');
      commit({ colors: palette });
    },

    generatePaletteFromColor: (baseColor, mode) => {
      const palette = generatePalette(baseColor, mode);
      commit({ colors: palette });
    },

    generateTypography: () => {
      const pairings = [
        { heading: 'Space Grotesk', body: 'Inter' },
        { heading: 'Playfair Display', body: 'Source Sans Pro' },
        { heading: 'Montserrat', body: 'Open Sans' },
        { heading: 'Poppins', body: 'DM Sans' },
        { heading: 'Oswald', body: 'Roboto' }
      ];
      const random = pairings[Math.floor(Math.random() * pairings.length)];
      const typography = {
        ...get().typography,
        headingFont: random.heading,
        bodyFont: random.body,
        baseSize: Math.floor(Math.random() * 4) + 15,
        scale: 1.2 + Math.random() * 0.3,
        lineHeight: 1.4 + Math.random() * 0.4,
        letterSpacing: Math.random() * 0.05
      };
      commit({ typography });
    },

    generateSpacing: () => {
      const base = Math.floor(Math.random() * 4) + 3;
      const spacing = {
        base,
        scale: [0, base, base * 2, base * 3, base * 4, base * 6, base * 8, base * 12, base * 16]
      };
      commit({ spacing });
    },

    generateRadius: () => {
      const options = [2, 4, 6, 8, 12, 16, 20, 24];
      const pick = () => options[Math.floor(Math.random() * options.length)];
      commit({
        radius: {
          none: 0,
          small: pick(),
          medium: pick(),
          large: pick(),
          full: 9999
        }
      });
    },

    generateShadows: () => {
      const intensities = ['soft', 'medium', 'strong'];
      const randomIntensity = (intensity) => {
        const base = intensity === 'soft' ? 4 : intensity === 'medium' ? 12 : 24;
        return `0 ${base}px ${base * 2}px rgba(0,0,0,0.${intensity === 'soft' ? '08' : intensity === 'medium' ? '12' : '18'})`;
      };
      commit({
        shadows: {
          none: 'none',
          soft: randomIntensity('soft'),
          medium: randomIntensity('medium'),
          strong: randomIntensity('strong')
        }
      });
    },

    generateEverything: () => {
      const baseColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
      const palette = generatePalette(baseColor, 'analogous');
      const pairings = [
        { heading: 'Space Grotesk', body: 'Inter' },
        { heading: 'Playfair Display', body: 'Source Sans Pro' },
        { heading: 'Montserrat', body: 'Open Sans' },
        { heading: 'Poppins', body: 'DM Sans' }
      ];
      const random = pairings[Math.floor(Math.random() * pairings.length)];
      const spacingBase = Math.floor(Math.random() * 4) + 3;
      commit({
        colors: palette,
        typography: {
          ...get().typography,
          headingFont: random.heading,
          bodyFont: random.body,
          baseSize: Math.floor(Math.random() * 4) + 15,
          scale: 1.2 + Math.random() * 0.3,
          lineHeight: 1.4 + Math.random() * 0.4,
          letterSpacing: Math.random() * 0.05
        },
        spacing: {
          base: spacingBase,
          scale: [0, spacingBase, spacingBase * 2, spacingBase * 3, spacingBase * 4, spacingBase * 6, spacingBase * 8, spacingBase * 12, spacingBase * 16]
        },
        radius: {
          none: 0,
          small: Math.floor(Math.random() * 4) + 2,
          medium: Math.floor(Math.random() * 6) + 4,
          large: Math.floor(Math.random() * 8) + 8,
          full: 9999
        },
        shadows: {
          none: 'none',
          soft: '0 4px 8px rgba(0,0,0,0.08)',
          medium: '0 12px 24px rgba(0,0,0,0.12)',
          strong: '0 24px 48px rgba(0,0,0,0.18)'
        }
      });
    },

    undo: () => {
      const { history } = get();
      if (history.past.length === 0) return;
      const previous = history.past[history.past.length - 1];
      const current = {
        colors: get().colors,
        typography: get().typography,
        spacing: get().spacing,
        radius: get().radius,
        shadows: get().shadows
      };
      set(produce((state) => {
        const prev = JSON.parse(previous);
        state.colors = prev.colors;
        state.typography = prev.typography;
        state.spacing = prev.spacing;
        state.radius = prev.radius;
        state.shadows = prev.shadows;
        state.history.past.pop();
        state.history.future.push(JSON.stringify(current));
      }));
      saveState(get());
    },

    redo: () => {
      const { history } = get();
      if (history.future.length === 0) return;
      const next = history.future[history.future.length - 1];
      const current = {
        colors: get().colors,
        typography: get().typography,
        spacing: get().spacing,
        radius: get().radius,
        shadows: get().shadows
      };
      set(produce((state) => {
        const nextState = JSON.parse(next);
        state.colors = nextState.colors;
        state.typography = nextState.typography;
        state.spacing = nextState.spacing;
        state.radius = nextState.radius;
        state.shadows = nextState.shadows;
        state.history.future.pop();
        state.history.past.push(JSON.stringify(current));
      }));
      saveState(get());
    },

    saveProject: (name) => {
      const project = {
        id: Date.now().toString(),
        name,
        tokens: {
          colors: get().colors,
          typography: get().typography,
          spacing: get().spacing,
          radius: get().radius,
          shadows: get().shadows
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      set(produce((state) => {
        state.projects.push(project);
        state.currentProject = project.id;
      }));
      saveState(get());
      return project;
    },

    loadProject: (id) => {
      const project = get().projects.find((p) => p.id === id);
      if (!project) return;
      set(produce((state) => {
        state.colors = project.tokens.colors;
        state.typography = project.tokens.typography;
        state.spacing = project.tokens.spacing;
        state.radius = project.tokens.radius;
        state.shadows = project.tokens.shadows;
        state.currentProject = id;
        state.history.past.push(JSON.stringify({
          colors: state.colors,
          typography: state.typography,
          spacing: state.spacing,
          radius: state.radius,
          shadows: state.shadows
        }));
        if (state.history.past.length > 50) state.history.past.shift();
        state.history.future = [];
      }));
      saveState(get());
    },

    duplicateProject: (id) => {
      const project = get().projects.find((p) => p.id === id);
      if (!project) return;
      const newProject = {
        ...project,
        id: Date.now().toString(),
        name: project.name + ' (copy)',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      set(produce((state) => {
        state.projects.push(newProject);
      }));
      saveState(get());
    },

    renameProject: (id, name) => {
      set(produce((state) => {
        const project = state.projects.find((p) => p.id === id);
        if (project) {
          project.name = name;
          project.updatedAt = new Date().toISOString();
        }
      }));
      saveState(get());
    },

    deleteProject: (id) => {
      set(produce((state) => {
        state.projects = state.projects.filter((p) => p.id !== id);
        if (state.currentProject === id) state.currentProject = null;
      }));
      saveState(get());
    },

    resetToDefaults: () => {
      commit({
        colors: defaultDesignTokens.colors,
        typography: defaultDesignTokens.typography,
        spacing: defaultDesignTokens.spacing,
        radius: defaultDesignTokens.radius,
        shadows: defaultDesignTokens.shadows
      });
    },

    importTokens: (tokens) => {
      commit({
        colors: tokens.colors || get().colors,
        typography: tokens.typography || get().typography,
        spacing: tokens.spacing || get().spacing,
        radius: tokens.radius || get().radius,
        shadows: tokens.shadows || get().shadows
      });
    },

    setAuthenticated: (value) => set({ isAuthenticated: value }),
    loadFromCloud: async (user) => {
      // TODO: implement Firestore sync later
      return;
    },

    setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
    setExportModalOpen: (open) => set({ exportModalOpen: open }),
    setOnboardingComplete: (complete) => {
      set({ onboardingComplete: complete });
      saveState(get());
    },
    setToast: (toast) => set({ toast }),
    clearToast: () => set({ toast: null }),
  };
});