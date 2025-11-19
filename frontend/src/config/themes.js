/**
 * Theme Configuration System
 * Defines all available color palettes and their properties
 * Each theme includes primary, accent, and dark color scales
 */

export const THEME_PRESETS = {
  cyberpunk: {
    id: 'cyberpunk',
    name: 'Cyberpunk Neon',
    description: 'Electric blues and vibrant cyans with dark backgrounds',
    category: 'vibrant',
    colors: {
      primary: {
        50: '#eff6ff',
        100: '#dbeafe',
        200: '#bfdbfe',
        300: '#93c5fd',
        400: '#60a5fa',
        500: '#3b82f6',
        600: '#2563eb',
        700: '#1d4ed8',
        800: '#1e40af',
        900: '#1e3a8a',
        950: '#172554',
      },
      accent: {
        50: '#ecfeff',
        100: '#cffafe',
        200: '#a5f3fc',
        300: '#67e8f9',
        400: '#22d3ee',
        500: '#06b6d4',
        600: '#0891b2',
        700: '#0e7490',
        800: '#155e75',
        900: '#164e63',
        950: '#083344',
      },
      dark: {
        50: '#f8fafc',
        100: '#f1f5f9',
        200: '#e2e8f0',
        300: '#cbd5e1',
        400: '#94a3b8',
        500: '#64748b',
        600: '#475569',
        700: '#334155',
        800: '#1e293b',
        900: '#0f172a',
        950: '#020617',
      },
      gradient: {
        from: '#3b82f6',
        via: '#8b5cf6',
        to: '#06b6d4',
      },
    },
  },

  ocean: {
    id: 'ocean',
    name: 'Ocean Deep',
    description: 'Deep ocean blues with turquoise accents',
    category: 'professional',
    colors: {
      primary: {
        50: '#f0f9ff',
        100: '#e0f2fe',
        200: '#bae6fd',
        300: '#7dd3fc',
        400: '#38bdf8',
        500: '#0ea5e9',
        600: '#0284c7',
        700: '#0369a1',
        800: '#075985',
        900: '#0c4a6e',
        950: '#082f49',
      },
      accent: {
        50: '#ccfbf1',
        100: '#99f6e4',
        200: '#5eead4',
        300: '#2dd4bf',
        400: '#14b8a6',
        500: '#0d9488',
        600: '#0f766e',
        700: '#115e59',
        800: '#134e4a',
        900: '#0f3f3a',
        950: '#042f2e',
      },
      dark: {
        50: '#f8fafc',
        100: '#f1f5f9',
        200: '#e2e8f0',
        300: '#cbd5e1',
        400: '#94a3b8',
        500: '#64748b',
        600: '#475569',
        700: '#334155',
        800: '#1e293b',
        900: '#0f172a',
        950: '#020617',
      },
      gradient: {
        from: '#0ea5e9',
        via: '#06b6d4',
        to: '#14b8a6',
      },
    },
  },

  sunset: {
    id: 'sunset',
    name: 'Sunset Blaze',
    description: 'Warm oranges and purples like a beautiful sunset',
    category: 'creative',
    colors: {
      primary: {
        50: '#fff7ed',
        100: '#ffedd5',
        200: '#fed7aa',
        300: '#fdba74',
        400: '#fb923c',
        500: '#f97316',
        600: '#ea580c',
        700: '#c2410c',
        800: '#9a3412',
        900: '#7c2d12',
        950: '#6c2c0f',
      },
      accent: {
        50: '#fdf4ff',
        100: '#fae8ff',
        200: '#f5d0fe',
        300: '#f0abfc',
        400: '#e879f9',
        500: '#d946ef',
        600: '#c026d3',
        700: '#a21caf',
        800: '#86198f',
        900: '#701a75',
        950: '#581c5d',
      },
      dark: {
        50: '#f8fafc',
        100: '#f1f5f9',
        200: '#e2e8f0',
        300: '#cbd5e1',
        400: '#94a3b8',
        500: '#64748b',
        600: '#475569',
        700: '#334155',
        800: '#1e293b',
        900: '#0f172a',
        950: '#020617',
      },
      gradient: {
        from: '#f97316',
        via: '#fb923c',
        to: '#d946ef',
      },
    },
  },

  forest: {
    id: 'forest',
    name: 'Forest Emerald',
    description: 'Rich emerald greens with natural tones',
    category: 'nature',
    colors: {
      primary: {
        50: '#f0fdf4',
        100: '#dcfce7',
        200: '#bbf7d0',
        300: '#86efac',
        400: '#4ade80',
        500: '#22c55e',
        600: '#16a34a',
        700: '#15803d',
        800: '#166534',
        900: '#14532d',
        950: '#0a3318',
      },
      accent: {
        50: '#fefce8',
        100: '#fef9c3',
        200: '#fef08a',
        300: '#fde047',
        400: '#facc15',
        500: '#eab308',
        600: '#ca8a04',
        700: '#a16207',
        800: '#854d0e',
        900: '#713f12',
        950: '#5a3310',
      },
      dark: {
        50: '#f8fafc',
        100: '#f1f5f9',
        200: '#e2e8f0',
        300: '#cbd5e1',
        400: '#94a3b8',
        500: '#64748b',
        600: '#475569',
        700: '#334155',
        800: '#1e293b',
        900: '#0f172a',
        950: '#020617',
      },
      gradient: {
        from: '#22c55e',
        via: '#4ade80',
        to: '#eab308',
      },
    },
  },

  purple_dream: {
    id: 'purple_dream',
    name: 'Purple Dream',
    description: 'Elegant purples and magentas',
    category: 'creative',
    colors: {
      primary: {
        50: '#faf5ff',
        100: '#f3e8ff',
        200: '#e9d5ff',
        300: '#d8b4fe',
        400: '#c084fc',
        500: '#a855f7',
        600: '#9333ea',
        700: '#7e22ce',
        800: '#6b21a8',
        900: '#581c87',
        950: '#3b0764',
      },
      accent: {
        50: '#fdf4ff',
        100: '#fae8ff',
        200: '#f5d0fe',
        300: '#f0abfc',
        400: '#e879f9',
        500: '#d946ef',
        600: '#c026d3',
        700: '#a21caf',
        800: '#86198f',
        900: '#701a75',
        950: '#581c5d',
      },
      dark: {
        50: '#f8fafc',
        100: '#f1f5f9',
        200: '#e2e8f0',
        300: '#cbd5e1',
        400: '#94a3b8',
        500: '#64748b',
        600: '#475569',
        700: '#334155',
        800: '#1e293b',
        900: '#0f172a',
        950: '#020617',
      },
      gradient: {
        from: '#a855f7',
        via: '#c084fc',
        to: '#d946ef',
      },
    },
  },

  monochrome: {
    id: 'monochrome',
    name: 'Monochrome Pro',
    description: 'Sleek grays and whites - timeless',
    category: 'minimal',
    colors: {
      primary: {
        50: '#ffffff',
        100: '#fafafa',
        200: '#f5f5f5',
        300: '#e5e5e5',
        400: '#d4d4d4',
        500: '#a3a3a3',
        600: '#737373',
        700: '#525252',
        800: '#404040',
        900: '#262626',
        950: '#171717',
      },
      accent: {
        50: '#fafaf9',
        100: '#f5f5f4',
        200: '#e7e5e4',
        300: '#d6d3d1',
        400: '#a8a29e',
        500: '#78716c',
        600: '#57534e',
        700: '#44403c',
        800: '#292524',
        900: '#1c1917',
        950: '#0c0a09',
      },
      dark: {
        50: '#f8fafc',
        100: '#f1f5f9',
        200: '#e2e8f0',
        300: '#cbd5e1',
        400: '#94a3b8',
        500: '#64748b',
        600: '#475569',
        700: '#334155',
        800: '#1e293b',
        900: '#0f172a',
        950: '#020617',
      },
      gradient: {
        from: '#737373',
        via: '#a3a3a3',
        to: '#78716c',
      },
    },
  },

  crimson: {
    id: 'crimson',
    name: 'Crimson Fire',
    description: 'Bold reds and deep crimsons',
    category: 'vibrant',
    colors: {
      primary: {
        50: '#fef2f2',
        100: '#fee2e2',
        200: '#fecaca',
        300: '#fca5a5',
        400: '#f87171',
        500: '#ef4444',
        600: '#dc2626',
        700: '#b91c1c',
        800: '#991b1b',
        900: '#7f1d1d',
        950: '#6b1515',
      },
      accent: {
        50: '#fff1f2',
        100: '#ffe4e6',
        200: '#fecdd3',
        300: '#fda4af',
        400: '#fb7185',
        500: '#f43f5e',
        600: '#e11d48',
        700: '#be123c',
        800: '#9f1239',
        900: '#881337',
        950: '#701a2e',
      },
      dark: {
        50: '#f8fafc',
        100: '#f1f5f9',
        200: '#e2e8f0',
        300: '#cbd5e1',
        400: '#94a3b8',
        500: '#64748b',
        600: '#475569',
        700: '#334155',
        800: '#1e293b',
        900: '#0f172a',
        950: '#020617',
      },
      gradient: {
        from: '#ef4444',
        via: '#f87171',
        to: '#f43f5e',
      },
    },
  },

  arctic: {
    id: 'arctic',
    name: 'Arctic Ice',
    description: 'Cool blues and icy whites',
    category: 'minimal',
    colors: {
      primary: {
        50: '#f0f9ff',
        100: '#e0f2fe',
        200: '#bae6fd',
        300: '#7dd3fc',
        400: '#38bdf8',
        500: '#0ea5e9',
        600: '#0284c7',
        700: '#0369a1',
        800: '#075985',
        900: '#0c4a6e',
        950: '#082f49',
      },
      accent: {
        50: '#f0fdfa',
        100: '#ccfbf1',
        200: '#99f6e4',
        300: '#5eead4',
        400: '#2dd4bf',
        500: '#14b8a6',
        600: '#0d9488',
        700: '#0f766e',
        800: '#115e59',
        900: '#134e4a',
        950: '#042f2e',
      },
      dark: {
        50: '#fafafa',
        100: '#f4f4f5',
        200: '#e4e4e7',
        300: '#d4d4d8',
        400: '#a1a1aa',
        500: '#71717a',
        600: '#52525b',
        700: '#3f3f46',
        800: '#27272a',
        900: '#18181b',
        950: '#09090b',
      },
      gradient: {
        from: '#0ea5e9',
        via: '#38bdf8',
        to: '#14b8a6',
      },
    },
  },
};

/**
 * Get all available themes as an array
 */
export const getAllThemes = () => {
  return Object.values(THEME_PRESETS);
};

/**
 * Get a specific theme by ID
 */
export const getThemeById = (themeId) => {
  return THEME_PRESETS[themeId] || THEME_PRESETS.cyberpunk;
};

/**
 * Get themes by category
 */
export const getThemesByCategory = (category) => {
  return getAllThemes().filter((theme) => theme.category === category);
};

/**
 * Apply theme to CSS variables
 */
export const applyThemeToDOM = (theme) => {
  const root = document.documentElement;
  const colors = theme.colors;

  // Apply primary colors
  Object.entries(colors.primary).forEach(([key, value]) => {
    root.style.setProperty(`--color-primary-${key}`, value);
  });

  // Apply accent colors
  Object.entries(colors.accent).forEach(([key, value]) => {
    root.style.setProperty(`--color-accent-${key}`, value);
  });

  // Apply dark colors
  Object.entries(colors.dark).forEach(([key, value]) => {
    root.style.setProperty(`--color-dark-${key}`, value);
  });

  // Apply gradient colors
  root.style.setProperty('--gradient-from', colors.gradient.from);
  root.style.setProperty('--gradient-via', colors.gradient.via);
  root.style.setProperty('--gradient-to', colors.gradient.to);
};

/**
 * Generate Tailwind config from theme
 */
export const generateTailwindColors = (theme) => {
  return {
    primary: theme.colors.primary,
    accent: theme.colors.accent,
    dark: theme.colors.dark,
  };
};

export default THEME_PRESETS;
