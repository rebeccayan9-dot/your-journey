// Soft multi-color blurred glow used behind the "Your Journey" header.

export function BlurFilter({ id, x, y, w, h, sd }: { id: string; x: number; y: number; w: number; h: number; sd: number }) {
  return (
    <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height={h} id={id} width={w} x={x} y={y}>
      <feFlood floodOpacity="0" result="BackgroundImageFix" />
      <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
      <feGaussianBlur stdDeviation={sd} />
    </filter>
  );
}

// Soft gradient header
// Quiet mono: the Journey header sits on plain paper, so the colour glow is gone.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function MaskGroup(_props: { idPrefix?: string }) {
  return null;
}
