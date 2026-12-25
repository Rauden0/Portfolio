import { resolve } from '$app/paths';

/** Base path of the site without a trailing slash. Requires `paths.relative: false`. */
export const base = resolve('/').replace(/\/$/, '');
