// The whole storefront now uses one warm white-and-cream palette, so every
// category shares the same soft sand tones instead of a rainbow of gradients.
const creamTheme = {
  gradient: "from-cream-200 via-cream-300 to-cream-200",
  chip: "bg-cream-200 text-cocoa-700",
  soft: "bg-cream-100",
  text: "text-cocoa-700",
  ring: "hover:shadow-cream-300",
};

export function getCategoryTheme() {
  return creamTheme;
}

export default creamTheme;
