import { readFileSync } from 'node:fs';
import type { Element } from 'hast';
import Slugger from 'github-slugger';
import { defineHastPlugin, htmlToHast, type HastNode } from 'satteri';

const parsed = htmlToHast(readFileSync(new URL('../assets/svg/hash.svg', import.meta.url), 'utf8').trim(), {
    fragment: true,
    space: 'svg'
});

function isElement(node: HastNode): node is Element {
    return node.type === 'element';
}

const hashIcon = parsed.type === 'root' ? parsed.children.find(isElement) : undefined;

if (!hashIcon) {
    throw new Error('hash.svg did not parse to an svg element');
}

const hashTemplate: Element = hashIcon;

function icon(): Element {
    const node = structuredClone(hashTemplate);
    const properties: Element['properties'] & Record<string, unknown> = {
        ...node.properties,
        ariaHidden: 'true',
        focusable: 'false'
    };
    delete properties[':xmlns'];
    node.properties = properties;
    return node;
}

export const headingAnchors = () => {
    const slugger = new Slugger();

    return defineHastPlugin({
        name: 'heading-anchors',
        element: {
            filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
            visit(node, ctx) {
                const rawId = node.properties.id;
                const existingId = typeof rawId === 'string' && rawId ? rawId : undefined;
                const slug = existingId ?? slugger.slug(ctx.textContent(node));
                if (!slug) return;

                if (!existingId) {
                    ctx.setProperty(node, 'id', slug);
                }

                ctx.appendChild(node, {
                    type: 'element',
                    tagName: 'a',
                    properties: {
                        href: `#${slug}`,
                        className: ['heading-anchor'],
                        ariaLabel: 'Link to this section'
                    },
                    children: [icon()]
                });
            }
        }
    });
};
