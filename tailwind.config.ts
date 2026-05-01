import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Matrix theme
        matrix: {
          bg: '#000000',
          primary: '#ffffff',
          secondary: '#aaaaaa',
          accent: '#222222',
          text: '#ffffff',
          dim: '#111111',
        },
        // Hacker theme
        hacker: {
          bg: '#000000',
          primary: '#ffffff',
          secondary: '#aaaaaa',
          accent: '#222222',
          text: '#ffffff',
          dim: '#111111',
        },
        // Glyph theme
        glyph: {
          bg: '#000000',
          primary: '#ffffff',
          secondary: '#aaaaaa',
          accent: '#222222',
          text: '#ffffff',
          dim: '#111111',
        },
        // Minimal theme
        minimal: {
          bg: '#000000',
          primary: '#ffffff',
          secondary: '#aaaaaa',
          accent: '#222222',
          text: '#ffffff',
          dim: '#111111',
        },
      },
      fontFamily: {
        mono: ['"JetBrainsMono Nerd Font"', '"JetBrains Mono"', 'monospace'],
        terminal: ['"JetBrainsMono Nerd Font"', '"JetBrains Mono"', 'monospace'],
        glitch: ['"JetBrainsMono Nerd Font"', '"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'matrix-rain': 'matrix-rain 20s linear infinite',
        'glitch': 'glitch 1s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'typing': 'typing 3.5s steps(40, end)',
        'blink': 'blink 1s step-end infinite',
        'scanline': 'scanline 8s linear infinite',
        'flicker': 'flicker 0.15s infinite',
      },
      keyframes: {
        'matrix-rain': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'glitch': {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 5px currentColor' },
          '50%': { boxShadow: '0 0 20px currentColor, 0 0 30px currentColor' },
        },
        'typing': {
          'from': { width: '0' },
          'to': { width: '100%' },
        },
        'blink': {
          '0%, 100%': { borderColor: 'transparent' },
          '50%': { borderColor: 'currentColor' },
        },
        'scanline': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'flicker': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}

export default config
