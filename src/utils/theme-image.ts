import type { ImageMetadata } from 'astro';

const imageModules = import.meta.glob<ImageMetadata>('../**/*.{png,jpg,jpeg,webp,gif,avif}', {
    import: 'default'
});

const THEME_SUFFIX = /-(dark|light)$/;

type Theme = 'dark' | 'light';
type ThemedImage = ImageMetadata & { fsPath?: string };

export type ThemeImages = {
    light?: ImageMetadata;
    dark?: ImageMetadata;
};

function normalize(filePath: string) {
    return filePath.replaceAll('\\', '/');
}

function themeFromPath(filePath: string): Theme | undefined {
    const filename = normalize(filePath).split('/').pop() ?? '';
    const dot = filename.lastIndexOf('.');
    const name = dot === -1 ? filename : filename.slice(0, dot);
    const match = name.match(THEME_SUFFIX);
    if (match?.[1] === 'dark' || match?.[1] === 'light') return match[1];
    return undefined;
}

function oppositeFilePath(filePath: string) {
    const slashPath = normalize(filePath);
    const slash = slashPath.lastIndexOf('/');
    const dir = slash >= 0 ? slashPath.slice(0, slash) : '';
    const filename = slash >= 0 ? slashPath.slice(slash + 1) : slashPath;
    const dot = filename.lastIndexOf('.');
    const name = dot === -1 ? filename : filename.slice(0, dot);
    const ext = dot === -1 ? '' : filename.slice(dot);
    const match = name.match(THEME_SUFFIX);
    if (!match || match.index === undefined) return undefined;

    const opposite: Theme = match[1] === 'dark' ? 'light' : 'dark';
    const nextName = `${name.slice(0, match.index)}-${opposite}`;
    return `${dir}/${nextName}${ext}`;
}

function moduleMatches(key: string, filePath: string) {
    const normalizedFile = normalize(filePath);
    const normalizedKey = normalize(key);
    if (normalizedKey === normalizedFile) return true;

    const suffix = normalizedKey.replace(/^(?:\.\.\/)+/, '').replace(/^\.\//, '');
    return normalizedFile.endsWith(`/${suffix}`);
}

export async function resolveThemeImages(image: ImageMetadata): Promise<ThemeImages> {
    const fsPath = (image as ThemedImage).fsPath;
    const theme = fsPath ? themeFromPath(fsPath) : undefined;
    const opposite = fsPath ? oppositeFilePath(fsPath) : undefined;

    if (!theme || !opposite) return {};

    const key = Object.keys(imageModules).find((candidate) => moduleMatches(candidate, opposite));
    if (!key) return {};

    const oppositeImage = await imageModules[key]();
    return {
        light: theme === 'light' ? image : oppositeImage,
        dark: theme === 'dark' ? image : oppositeImage
    };
}
