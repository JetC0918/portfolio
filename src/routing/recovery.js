export const RECOVERY_KEY = 'portfolio-spa-redirect';
export const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

function isSafeRoutePart(value, prefix) {
    return value === '' || (typeof value === 'string' && value.startsWith(prefix) && !value.includes('\0'));
}

/** Read and remove any one-shot legacy recovery record before mounting. */
export function consumeRecoveryRecord(storage) {
    let source = storage;
    if (!source) {
        try {
            source = window.sessionStorage;
        } catch {
            return null;
        }
    }

    let raw;

    try {
        raw = source.getItem(RECOVERY_KEY);
        // Remove before any navigation so a refresh cannot replay the record.
        source.removeItem(RECOVERY_KEY);
    } catch {
        return null;
    }

    if (!raw) {
        return null;
    }

    let parsed;
    try {
        parsed = JSON.parse(raw);
    } catch {
        return null;
    }

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return null;
    }

    const { path, search = '', hash = '' } = parsed;
    if (
        typeof path !== 'string' ||
        !path.startsWith('/') ||
        path.startsWith('//') ||
        path.includes('\0') ||
        !isSafeRoutePart(search, '?') ||
        !isSafeRoutePart(hash, '#')
    ) {
        return null;
    }

    return { path, search, hash };
}

export function restoreRecoveryRoute() {
    const record = consumeRecoveryRecord();
    if (!record) {
        return false;
    }

    try {
        const destination = new URL(`${BASE_PATH}${record.path}${record.search}${record.hash}`, window.location.origin);
        const basePrefix = `${BASE_PATH}/`;
        if (destination.origin !== window.location.origin || !destination.pathname.startsWith(basePrefix)) {
            return false;
        }
        window.history.replaceState(null, '', `${destination.pathname}${destination.search}${destination.hash}`);
        return true;
    } catch {
        return false;
    }
}
