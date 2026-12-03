// Theme registry. To add a theme: copy a theme file, give it a new id,
// import it here, and add the id to the "theme" enum in both schema files.

import editorial from './editorial.mjs';
import pastel from './pastel.mjs';
import blueprint from './blueprint.mjs';
import noir from './noir.mjs';
import sticker from './sticker.mjs';

export const THEMES = Object.fromEntries([editorial, pastel, blueprint, noir, sticker].map((t) => [t.id, t]));
export const THEME_IDS = Object.keys(THEMES);
export const DEFAULT_THEME = 'editorial';
