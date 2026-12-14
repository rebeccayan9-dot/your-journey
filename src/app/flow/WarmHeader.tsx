// Warm gold radial glow used at the top of Moments / memory screens.
export const headerGlow = `url("data:image/svg+xml;utf8,<svg viewBox='0 0 440 220' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(0 -23.386 -46.773 0 308 44)'><stop stop-color='rgba(253,232,200,1)' offset='0'/><stop stop-color='rgba(245,216,168,1)' offset='0.3'/><stop stop-color='rgba(232,200,152,1)' offset='0.65'/><stop stop-color='rgba(216,184,136,1)' offset='1'/></radialGradient></defs></svg>")`;

// Quiet mono: headers sit on plain paper. Kept as a component so screens that
// used the old glow keep their layout.
export function WarmHeader() {
  return null;
}
