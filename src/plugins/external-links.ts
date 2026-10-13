// src/plugins/external-links.ts
import { readFileSync } from 'node:fs';
import { defineHastPlugin } from 'satteri';

const BASE = 'https://bojanlukic.dev';
const INTERNAL_HOSTS = new Set(['bojanlukic.dev', 'www.bojanlukic.dev']);
const PROTOCOLS = new Set(['http:', 'https:']);

const icon = readFileSync(new URL('../assets/svg/external.svg', import.meta.url), 'utf8')
    .replace(/<\?xml[\s\S]*?\?>/, '')
    .trim();

// Starts with a scheme ("https:", "mailto:") or is protocol-relative ("//", "/\")
const MAYBE_ABSOLUTE = /^(?:[a-z][a-z\d+.-]*:|[\\/]{2})/i;

function isExternal(href: string): boolean {
    // Fast path: relative paths, "#anchor" and "?query" can never be external
    if (!MAYBE_ABSOLUTE.test(href.trim())) return false;

    let url: URL;
    try {
        url = new URL(href, BASE); // resolves "//host/x" against https
    } catch {
        return false;
    }

    if (!PROTOCOLS.has(url.protocol)) return false;

    // URL already lowercases the host and drops the port.
    // Strip the trailing dot ("bojanlukic.dev.") that DNS allows.
    const host = url.hostname.replace(/\.$/, '');
    return !INTERNAL_HOSTS.has(host);
}

function toTokens(value: unknown): string[] {
    if (Array.isArray(value)) return value.map(String);
    if (typeof value === 'string') return value.split(/\s+/);
    return [];
}

export const externalLinks = defineHastPlugin({
    name: 'external-links',
    element: {
        filter: ['a'],
        visit(node, ctx) {
            const href = node.properties.href;
            if (typeof href !== 'string' || !isExternal(href)) return;

            // Respect an explicit target, and merge into existing rel values
            if (!node.properties.target) {
                ctx.setProperty(node, 'target', '_blank');
            }
            const rel = new Set([...toTokens(node.properties.rel), 'noopener', 'noreferrer']);
            rel.delete('');
            ctx.setProperty(node, 'rel', [...rel].join(' '));

            ctx.appendChild(node, { type: 'raw', value: icon });
        }
    }
});
