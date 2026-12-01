import styleGuide from './resources/style-guide.json' with { type: 'json' };

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ...styleGuide.theme.colors,
      },
      spacing: {
        ...styleGuide.theme.spacing,
      },
      fontFamily: {
        sans: ['Geist', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        'headline-lg': ['Geist', 'system-ui', 'sans-serif'],
        'headline-md': ['Geist', 'system-ui', 'sans-serif'],
        'headline-sm': ['Geist', 'system-ui', 'sans-serif'],
        'body-lg': ['Geist', 'system-ui', 'sans-serif'],
        'body-md': ['Geist', 'system-ui', 'sans-serif'],
        'body-sm': ['Geist', 'system-ui', 'sans-serif'],
        'metric-lg': ['JetBrains Mono', 'monospace'],
        'metric-md': ['JetBrains Mono', 'monospace'],
        'label-sm': ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        ...styleGuide.theme.fontSize,
      },
    },
  },
  plugins: [],
};
