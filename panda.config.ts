import { defineConfig } from '@pandacss/dev';

export default defineConfig({
    preflight: true,

    include: ['./src/**/*.{ts,tsx,js,jsx,astro}', './pages/**/*.{ts,tsx,js,jsx,astro}'],

    exclude: [],

    theme: {
        extend: {
            tokens: {
                colors: {
                    bg: { value: '#0a0a0a' },
                    fg: {
                        DEFAULT: { value: '#f0ebe0' },
                        muted: { value: 'rgba(240, 235, 224, 0.6)' },
                    },
                    nav: {
                        surface: { value: '#121110' },
                        surfaceTop: { value: '#1e1c1a' },
                        border: { value: 'rgba(139, 115, 85, 0.35)' },
                        linkHover: { value: '#f5e6c8' },
                        linkHoverBg: { value: 'rgba(201, 165, 92, 0.12)' },
                        focus: { value: 'rgba(201, 165, 92, 0.5)' },
                    },
                    hero: {
                        bgEnd: { value: '#141210' },
                        glow: { value: 'rgba(201, 165, 92, 0.08)' },
                    },
                },
                fonts: {
                    body: { value: 'var(--font-jersey-15), system-ui, sans-serif' },
                },
                fontSizes: {
                    display: { value: '5rem' },
                },
                fontWeights: {
                    normal: { value: '400' },
                },
            },
            textStyles: {
                body: {
                    value: {
                        fontFamily: 'body',
                        fontWeight: 'normal',
                    },
                },
                heading: {
                    value: {
                        fontFamily: 'body',
                        fontWeight: 'normal',
                    },
                },
                display: {
                    value: {
                        fontFamily: 'body',
                        fontWeight: 'normal',
                        fontSize: 'display',
                    },
                },
            },
        },
    },

    globalCss: {
        body: {
            textStyle: 'body',
            bg: 'bg',
            color: 'fg',
        },
        'h1, h2, h3, h4, h5, h6': {
            textStyle: 'heading',
        },
        h1: {
            textStyle: 'display',
        },
    },

    outdir: 'styled-system',
});
