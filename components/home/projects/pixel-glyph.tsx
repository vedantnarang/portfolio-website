const GLYPHS = {
  face: "M5 1h8v2h2v2h1v8h-2v2h-2v2H6v-2H4v-2H2V5h1V3h2z M5 6v3h2V6z M11 6v3h2V6z M6 11v2h6v-2z",
  phone: "M4 0h10v1h1v16h-1v1H4v-1H3V1h1z M5 2v12h8V2z M8 15v2h2v-2z",
  camera: "M6 2h6v2h5v2h1v9h-1v1H1v-1H0V6h1V4h5z M5 6v8h8V6z M7 8h4v4H7z",
  jersey: "M5 1h2v2h4V1h2v1h2v1h2v2h1v4h-4v8H4V9H0V5h1V3h2V2h2z M6 6h2v7H6z M10 6h2v7h-2z",
  model: "M8 0h2v3h5v2h2v9h-2v2H3v-2H1V5h2V3h5z M4 6v4h3V6z M11 6v4h3V6z M6 12v1h6v-1z",
  blocked: "M4 1h10v2h2v2h2v8h-2v2h-2v2H4v-2H2v-2H0V5h2V3h2z M8 4v6h2V4z M8 12v2h2v-2z",
  card: "M1 3h2V1h14v13h-2v3H1z M4 3v9h11V3z M6 5h7v2H6z M6 8h5v2H6z",
  wallet: "M0 4h2V2h13v3h2v2h1v6h-1v3H2v-1H0z M3 4v1h10V4z M10 8v4h6V8z M12 9h2v2h-2z",
  coin: "M6 0h6v1h2v2h2v2h1v8h-1v2h-2v2h-2v1H6v-1H4v-2H2v-2H1V5h1V3h2V1h2z M8 3v2H6v5h4v1H6v2h2v2h2v-2h2V8H8V7h4V5h-2V3z",
  done: "M0 9h2V7h2v2h2v2h2V9h2V7h2V5h2V3h2V1h2v6h-2v2h-2v2h-2v2h-2v2H8v2H6v-2H4v-2H2v-2H0z",
};

export type Glyph = keyof typeof GLYPHS;

export function PixelGlyph({
  name,
  x,
  y,
  scale = 3,
  className,
}: {
  name: Glyph;
  x: number;
  y: number;
  scale?: number;
  className?: string;
}): React.JSX.Element {
  return (
    <path
      className={className}
      fill="currentColor"
      fillRule="evenodd"
      transform={`translate(${x} ${y}) scale(${scale})`}
      d={GLYPHS[name]}
    />
  );
}
