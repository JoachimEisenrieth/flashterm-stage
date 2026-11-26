import { config } from '../../demo-settings.js';

// Static public demos must load the locally bundled DOMPurify before the app.
// The existing intranet/reference rendering remains unchanged.
export function sanitizeHtml(markup) {
    if (config.dataSource !== 'snapshot') return markup;
    if (!globalThis.DOMPurify?.isSupported) {
        throw new Error('The demo HTML sanitizer is unavailable.');
    }
    return globalThis.DOMPurify.sanitize(markup, {
        USE_PROFILES: { html: true, svg: true },
        FORBID_TAGS: ['style', 'iframe', 'object', 'embed', 'form'],
        FORBID_ATTR: ['srcdoc']
    });
}
