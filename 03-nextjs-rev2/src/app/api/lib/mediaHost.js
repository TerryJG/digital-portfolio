const OLD_MEDIA_HOST = 'https://tjg-portfolio-db.vercel.app/';
const NEW_MEDIA_HOST = 'https://media.invisionedmedia.com/';

const MOVED_FILES = {
    'world-in-union/images/winu-logo.webp': 'world-in-union/winu-logo.webp',
    'the-gift/images/gift-logo.webp': 'the-gift/gift-logo.webp',
    'serene-saver/images/sesv-cover.webp': 'serene-saver/sesv-logo.webp',
};

const toNewHost = (url) => {
    const path = url.slice(OLD_MEDIA_HOST.length);
    return NEW_MEDIA_HOST + (MOVED_FILES[decodeURIComponent(path)] ?? path);
};

const rewrite = (value) => {
    if (typeof value === 'string') {
        return value.startsWith(OLD_MEDIA_HOST) ? toNewHost(value) : value;
    }
    if (Array.isArray(value)) {
        return value.map(rewrite);
    }
    if (value && typeof value === 'object') {
        return Object.fromEntries(Object.entries(value).map(([key, v]) => [key, rewrite(v)]));
    }
    return value;
};

// Mongoose toJSON transform: rewrites media URLs in every API response (same approach as 01-html-vite/api/mediaHost.js)
export const useNewMediaHost = (doc, ret) => rewrite(JSON.parse(JSON.stringify(ret)));
