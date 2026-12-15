/**
 * Shared color swatch mapping for stone color names across filters, cards, and details.
 */
const STONE_COLOR_SWATCHES = {
  white: { background: '#ffffff', border: 'rgba(0, 0, 0, 0.24)' },
  black: { background: '#171717', border: 'rgba(255, 255, 255, 0.22)' },
  grey: { background: '#85888d', border: 'rgba(0, 0, 0, 0.16)' },
  gray: { background: '#85888d', border: 'rgba(0, 0, 0, 0.16)' },
  silver: { background: '#b8bcc2', border: 'rgba(0, 0, 0, 0.18)' },
  gold: { background: '#d4af37', border: 'rgba(0, 0, 0, 0.18)' },
  golden: { background: '#d4af37', border: 'rgba(0, 0, 0, 0.18)' },
  brown: { background: '#7c4b2b', border: 'rgba(0, 0, 0, 0.18)' },
  chocolate: { background: '#5b3620', border: 'rgba(0, 0, 0, 0.18)' },
  noce: { background: '#8a6240', border: 'rgba(0, 0, 0, 0.18)' },
  beige: { background: '#e7dcc5', border: 'rgba(0, 0, 0, 0.2)' },
  ivory: { background: '#f5efd8', border: 'rgba(0, 0, 0, 0.22)' },
  cream: { background: '#f9f2d6', border: 'rgba(0, 0, 0, 0.22)' },
  green: { background: '#2e7d4f', border: 'rgba(0, 0, 0, 0.16)' },
  blue: { background: '#2f5fa8', border: 'rgba(0, 0, 0, 0.16)' },
  aqua: { background: '#3a9ca8', border: 'rgba(0, 0, 0, 0.16)' },
  red: { background: '#b82929', border: 'rgba(0, 0, 0, 0.16)' },
  pink: { background: '#e892a8', border: 'rgba(0, 0, 0, 0.16)' },
  rose: { background: '#e2889f', border: 'rgba(0, 0, 0, 0.16)' },
  yellow: { background: '#e7c12a', border: 'rgba(0, 0, 0, 0.2)' },
  orange: { background: '#e07b2a', border: 'rgba(0, 0, 0, 0.16)' },
  purple: { background: '#7b4b94', border: 'rgba(0, 0, 0, 0.16)' },
  multicolor: {
    background: 'conic-gradient(from 45deg, #c83e37, #d4af37, #2e8b57, #2f5fa8, #8e44ad, #c83e37)',
    border: 'rgba(0, 0, 0, 0.18)',
  },
  mixed: {
    background: 'conic-gradient(from 45deg, #c83e37, #d4af37, #2e8b57, #2f5fa8, #8e44ad, #c83e37)',
    border: 'rgba(0, 0, 0, 0.18)',
  },
  rainbow: {
    background: 'conic-gradient(from 45deg, #c83e37, #d4af37, #2e8b57, #2f5fa8, #8e44ad, #c83e37)',
    border: 'rgba(0, 0, 0, 0.18)',
  },
};

const COLOR_KEYWORDS = Object.keys(STONE_COLOR_SWATCHES);

/**
 * Resolves a color string (exact or compound, e.g. "Jet Black", "Silver Grey")
 * into its circle swatch background & border, or null if not a recognized color.
 */
export function getStoneColorSwatch(colorName) {
  if (!colorName || typeof colorName !== 'string') return null;
  const normalized = colorName.trim().toLowerCase();
  if (!normalized) return null;

  if (STONE_COLOR_SWATCHES[normalized]) {
    return STONE_COLOR_SWATCHES[normalized];
  }

  for (const key of COLOR_KEYWORDS) {
    if (normalized.includes(key)) {
      return STONE_COLOR_SWATCHES[key];
    }
  }

  return null;
}

export function isKnownStoneColor(colorName) {
  return Boolean(getStoneColorSwatch(colorName));
}

const NAME_TO_COLOR_RULES = [
  ['white', 'White'],
  ['bianco', 'White'],
  ['statuario', 'White'],
  ['calacatta', 'White'],
  ['carrara', 'White'],
  ['crystal', 'White'],
  ['antarctica', 'White'],
  ['antartica', 'White'],
  ['black', 'Black'],
  ['nero', 'Black'],
  ['obsidian', 'Black'],
  ['portoro', 'Black'],
  ['grey', 'Grey'],
  ['gray', 'Grey'],
  ['silver', 'Grey'],
  ['smokey', 'Grey'],
  ['smoky', 'Grey'],
  ['gold', 'Gold'],
  ['honey', 'Gold'],
  ['tiger', 'Gold'],
  ['yellow', 'Gold'],
  ['amber', 'Gold'],
  ['brown', 'Brown'],
  ['mocha', 'Brown'],
  ['toffee', 'Brown'],
  ['wooden', 'Brown'],
  ['cappuccino', 'Brown'],
  ['coca cola', 'Brown'],
  ['petrified wood', 'Brown'],
  ['tan', 'Brown'],
  ['beige', 'Beige'],
  ['velluto', 'Beige'],
  ['maple', 'Beige'],
  ['cream', 'Cream'],
  ['ivory', 'Cream'],
  ['pearl', 'Cream'],
  ['green', 'Green'],
  ['malachite', 'Green'],
  ['fluorite', 'Green'],
  ['amazonite', 'Green'],
  ['moss', 'Green'],
  ['abelone', 'Green'],
  ['blue', 'Blue'],
  ['lapis', 'Blue'],
  ['sodalite', 'Blue'],
  ['labradorite', 'Blue'],
  ['labrodorite', 'Blue'],
  ['apatite', 'Blue'],
  ['red', 'Red'],
  ['rosso', 'Red'],
  ['jasper', 'Red'],
  ['pink', 'Pink'],
  ['rose', 'Pink'],
  ['salmon', 'Pink'],
  ['orange', 'Red'],
  ['mix', 'Multicolor'],
  ['rainbow', 'Multicolor'],
  ['amethyst', 'Multicolor'],
  ['fossil', 'Brown'],
];

/**
 * Resolves a product's display color from explicit fields or infers it from its name.
 */
export function inferStoneColor(product) {
  if (!product) return 'Multicolor';
  const explicit = product.colorCategory || product.color;
  if (explicit && isKnownStoneColor(explicit)) {
    return explicit;
  }
  if (product.category && isKnownStoneColor(product.category)) {
    return product.category;
  }

  const lowerName = String(product.name || '').toLowerCase();
  for (const [keyword, color] of NAME_TO_COLOR_RULES) {
    if (lowerName.includes(keyword)) {
      return color;
    }
  }
  return 'Multicolor';
}

/**
 * Returns only the color options from `palette` (plus any valid known colors on
 * `products`) that actually appear in `products`.
 */
export function getAvailableColorOptions(
  products,
  palette = [],
  getColorValue = (product) => product?.category || product?.color
) {
  const presentNormalized = new Map();
  (products || []).forEach((product) => {
    const raw = String(getColorValue(product) || '').trim();
    if (!raw) return;
    const key = raw.toLowerCase();
    if (!presentNormalized.has(key)) {
      presentNormalized.set(key, raw);
    }
  });

  const result = [];
  const addedKeys = new Set();

  palette.forEach((item) => {
    const key = item.name.toLowerCase();
    if (presentNormalized.has(key)) {
      result.push(item);
      addedKeys.add(key);
    }
  });

  presentNormalized.forEach((rawLabel, key) => {
    if (!addedKeys.has(key)) {
      const swatch = getStoneColorSwatch(rawLabel);
      if (swatch) {
        result.push({ name: rawLabel, hex: swatch.background });
        addedKeys.add(key);
      }
    }
  });

  return result;
}
