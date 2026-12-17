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

// Express middleware: rewrites media URLs in res.json() bodies
export const useNewMediaHost = (req, res, next) => {
    const json = res.json.bind(res);
    res.json = (body) => json(rewrite(JSON.parse(JSON.stringify(body))));
    next();
};
