import { defineConfig } from '@pandacss/dev';

export default defineConfig({
    preflight: true,

    include: ['./src/**/*.{ts,tsx,js,jsx,astro}', './pages/**/*.{ts,tsx,js,jsx,astro}'],

    exclude: [],

    theme: {
        extend: {
            tokens: {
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
