const IS_LOCAL_DEVELOPMENT = [
    "localhost",
    "127.0.0.1"
].includes(window.location.hostname);

const SITE_CONFIG = {
    mediaBaseUrl: IS_LOCAL_DEVELOPMENT
        ? `${window.location.origin}/media`
        : "https://media.denniswittig.com"
};

function resolveMediaUrl(path) {
    if (!path) {
        return "";
    }

    if (/^https?:\/\//i.test(path)) {
        return path;
    }

    const relativePath = path
        .replace(/^\/?media\//, "")
        .replace(/^\/+/, "");

    return `${SITE_CONFIG.mediaBaseUrl}/${relativePath}`;
}