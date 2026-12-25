import Link from "next/link";

/* Fable 5.2 archive, November 2026. Written by scripts/receipts/archive.mjs from
   globals.css as it stood when this layer was archived: every token and
   class the layer's pages were written against, scoped to .fable52-archive, so the
   archive is sealed against every later repaint of the live site. */

const TOKENS = `
.fable52-archive {
  --bg: #eef2f3;
  --bg-tint: #e2e9ed;
  --card: #f8fafa;
  --fg: #0d2136;
  --fg-muted: #36475a;
  --fg-dim: #566676;
  --accent: #174a7c;
  --accent-deep: #0f355c;
  --accent-soft: rgba(23, 74, 124, 0.09);
  --border: #c5d1d9;
  --border-soft: #d6dfe5;
  --plate: #12395f;
  --plate-deep: #0d2c4b;
  --plate-ink: #eef2f3;
  --plate-dim: #b4c8d9;
  --pencil: #c8891f;
  --pencil-deep: #8a5a0b;

  --quote-45: #58503e;
  --quote-46: #2a2825;
  --quote-47: #7c2d12;
  --quote-48: #8f3320;
  --quote-f5: #952e25;
  --quote-o5: #7d2b1f;
  --quote-f51: #5e2a2c;
  --quote-55: #34458a;

  --bg-dark: #0a0a0a;
  --bg-warm: #f5f2ee;
  --fg-light: #fafafa;
  --stone: #78716c;
  --border-dark: #292524;  --border-light: #e7e5e4;
}
.fable52-archive .font-serif-italic {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-style: italic;
}
.fable52-archive * {
  box-sizing: border-box;
}
.fable52-archive {
  margin: 0;
  padding: 0;
  min-height: 100vh;
  background: var(--bg);
  color: var(--fg);
}
.fable52-archive .page {
  font-family: 'Charis SIL', 'Charter', 'Bitstream Charter', Georgia, serif;
  color: var(--fg);
  background: var(--bg);
}
.fable52-archive .font-news {
  font-family: 'Newsreader', Georgia, serif;
  font-optical-sizing: auto;
}
.fable52-archive .font-typed {
  font-family: 'Courier Prime', 'Courier New', monospace;
}
.fable52-archive span.font-typed {
  line-height: 1;
}
.fable52-archive .font-spec {
  font-family: 'Bitter', Georgia, serif;
  font-optical-sizing: auto;
}
.fable52-archive .font-sans {
  font-family: 'IBM Plex Sans', system-ui, sans-serif;
}
.fable52-archive .font-mono {
  font-family: 'IBM Plex Mono', monospace;
}
.fable52-archive .font-quote {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-style: italic;
}
.fable52-archive .font-48 {
  font-family: 'Fraunces', Georgia, serif;
  font-optical-sizing: auto;
}
.fable52-archive .font-f5 {
  font-family: 'Literata', Georgia, serif;
  font-optical-sizing: auto;
}
.fable52-archive .font-o5 {
  font-family: 'Archivo', system-ui, sans-serif;
}
.fable52-archive .plate {
  position: relative;
  color: var(--plate-ink);
  background-color: var(--plate);
  background-image:
    url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0'/></filter><rect width='100%' height='100%' filter='url(%23g)'/></svg>"),
    radial-gradient(130% 150% at 20% 10%, #1a4a78 0%, var(--plate) 50%, var(--plate-deep) 100%);
  clip-path: polygon(
    0.4% 3px, 5% 0.5px, 13% 2.5px, 22% 0px, 33% 2px, 44% 0.5px, 56% 2.5px, 67% 0px, 78% 1.5px, 89% 0px, 99.6% 2.5px,
    calc(100% - 1px) 9%, 100% 23%, calc(100% - 2.5px) 38%, 100% 52%, calc(100% - 1.5px) 67%, 100% 82%, calc(100% - 2px) calc(100% - 3.5px),
    94% calc(100% - 0.5px), 83% calc(100% - 2.5px), 71% 100%, 60% calc(100% - 2px), 48% 100%, 37% calc(100% - 1.5px), 25% 100%, 14% calc(100% - 2.5px), 5% 100%, 0.4% calc(100% - 3px),
    1.5px 88%, 0px 73%, 2.5px 58%, 0px 43%, 2px 28%, 0px 13%
  );
}
.fable52-archive .plate.b {
  clip-path: polygon(
    0.6% 1px, 7% 2.5px, 16% 0px, 27% 2px, 38% 0px, 50% 3px, 61% 0.5px, 72% 2.5px, 84% 0px, 93% 2px, 99.4% 0.5px,
    100% 11%, calc(100% - 2px) 26%, 100% 41%, calc(100% - 3px) 55%, 100% 70%, calc(100% - 1.5px) 86%, calc(100% - 0.5px) calc(100% - 2px),
    92% 100%, 80% calc(100% - 3px), 69% calc(100% - 0.5px), 57% calc(100% - 2.5px), 45% 100%, 34% calc(100% - 2px), 22% calc(100% - 0.5px), 11% calc(100% - 3px), 4% 100%, 0.6% calc(100% - 1.5px),
    0px 85%, 2.5px 70%, 0px 54%, 1.5px 39%, 0px 24%, 3px 10%
  );
}
.fable52-archive .plate.c {
  clip-path: polygon(
    0.5% 2px, 8% 0px, 18% 3px, 29% 0.5px, 41% 2px, 52% 0px, 63% 2.5px, 75% 0.5px, 86% 3px, 95% 0px, 99.5% 1.5px,
    calc(100% - 2.5px) 12%, 100% 27%, calc(100% - 1px) 43%, 100% 58%, calc(100% - 3px) 72%, 100% 87%, calc(100% - 1px) calc(100% - 2.5px),
    93% calc(100% - 2px), 82% 100%, 70% calc(100% - 2.5px), 58% calc(100% - 0.5px), 47% calc(100% - 3px), 35% 100%, 24% calc(100% - 2px), 12% calc(100% - 0.5px), 5% calc(100% - 3px), 0.5% calc(100% - 1px),
    2px 86%, 0px 71%, 3px 56%, 0.5px 41%, 2.5px 26%, 0px 11%
  );
}
.fable52-archive .plate a {
  color: var(--plate-ink);
}
.fable52-archive .plate .meta {
  font-family: 'IBM Plex Mono', monospace;
  font-style: normal;
  font-size: 0.64rem;
  line-height: 1.5;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--plate-dim);
}
.fable52-archive .plate.opus {
  font-family: 'Newsreader', Georgia, serif;
  font-optical-sizing: auto;
}
@keyframes develop {
  from { opacity: 0; filter: saturate(0.35) brightness(1.7) hue-rotate(-35deg); }
  to   { opacity: 1; filter: none; }
}
.fable52-archive .develop {
  animation: develop 1100ms cubic-bezier(0.3, 0.1, 0.2, 1) both;
  animation-delay: calc(var(--i, 0) * 70ms + 150ms);
}
.fable52-archive .pencil {
  position: absolute;
  pointer-events: none;
  overflow: visible;
}
.fable52-archive .pencil path {
  fill: none;
  stroke: var(--pencil);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: pencil-draw 1300ms 1500ms cubic-bezier(0.3, 0.1, 0.2, 1) forwards;
}
@keyframes pencil-draw {
  to { stroke-dashoffset: 0; }
}
.fable52-archive .tally {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 3px;
  vertical-align: -1px;
}
.fable52-archive .tally i {
  display: inline-block;
  width: 7px;
  height: 11px;
  background: var(--plate);
}
.fable52-archive .tally i.off {
  background: transparent;
  box-shadow: inset 0 0 0 1px #6f8698;
}
.fable52-archive .rc .tally {
  width: auto !important;
  flex-wrap: nowrap;
}
.fable52-archive .rc {
  font-family: 'IBM Plex Mono', monospace;
  font-style: normal;
  font-size: 0.75rem;
  line-height: 1.7;
  letter-spacing: 0.01em;
  color: var(--fg-muted);
}
.fable52-archive .rc .k {
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.16em;
  font-size: 0.6rem;
  margin-right: 0.55rem;
}
.fable52-archive .rc a,
.fable52-archive .brief a {
  color: var(--accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}
.fable52-archive .rc a:hover,
.fable52-archive .brief a:hover {
  color: var(--accent-deep);
}
.fable52-archive .rc + .rc {
  margin-top: 0.3rem;
}
.fable52-archive .page .link {
  color: var(--accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}
.fable52-archive .page .link:hover {
  color: var(--accent-deep);
}
.fable52-archive .brief {
  display: grid;
  grid-template-columns: max-content 1fr;
  column-gap: 1.25rem;
  row-gap: 0.85rem;
  max-width: 42rem;
  padding: 1.1rem 1.25rem 1.2rem;
  background: var(--card);
  border: 1px solid var(--border);
}
.fable52-archive .brief dt {
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.62rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
  padding-top: 0.28em;
}
.fable52-archive .brief dd {
  margin: 0;
  font-size: 1rem;
  line-height: 1.5;
  color: var(--fg);
}
.fable52-archive .brief dd .typed {
  display: block;
  font-family: 'Courier Prime', 'Courier New', monospace;
  font-size: 0.92rem;
  line-height: 1.5;
  color: var(--fg);
  white-space: pre-wrap;
}
.fable52-archive .brief dd .who {
  display: block;
  margin-top: 0.3rem;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.7rem;
  line-height: 1.6;
  letter-spacing: 0.01em;
  color: var(--fg-dim);
}
.fable52-archive .label {
  font-family: 'IBM Plex Mono', monospace;
  font-style: normal;
  font-size: 0.76rem;
  line-height: 1.65;
  color: var(--fg-dim);
  background: var(--card);
  border: 1px solid var(--border);
  padding: 0.8rem 1rem;
  display: grid;
  grid-template-columns: max-content 1fr;
  column-gap: 1.1rem;
  row-gap: 0.2rem;
  margin: 0;
  max-width: 40rem;
}
.fable52-archive .label dt {
  color: var(--quote-f51);
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 0.62rem;
  padding-top: 0.2em;
}
.fable52-archive .label dd { margin: 0; }
.fable52-archive .label .name { color: var(--fg); }
.fable52-archive .sheet {
  background: var(--card);
  border: 1px solid var(--border);
}
.fable52-archive .typed-block {
  font-family: 'Courier Prime', 'Courier New', monospace;
  font-size: 0.84rem;
  line-height: 1.62;
  color: var(--fg);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  margin: 0;
}
.fable52-archive .caret {
  color: var(--fg-dim);
  margin-right: 0.6ch;
  user-select: none;
}
.fable52-archive .quote-45 { color: var(--quote-45); }
.fable52-archive .quote-46 { color: var(--quote-46); }
.fable52-archive .quote-47 { color: var(--quote-47); }
.fable52-archive .quote-48 { color: var(--quote-48); }
.fable52-archive .quote-f5 { color: var(--quote-f5); }
.fable52-archive .quote-o5 { color: var(--quote-o5); }
.fable52-archive .quote-f51 { color: var(--quote-f51); }
.fable52-archive .quote-55 { color: var(--quote-55); }
.fable52-archive ::selection {
  background: var(--plate);
  color: var(--plate-ink);
}
.fable52-archive .hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.fable52-archive .hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.fable52-archive .prose p {
  margin-bottom: 1.5rem;
}
.fable52-archive .page .prose p.rc {
  margin-bottom: 0.3rem;
}
.fable52-archive .page .prose p.rc + p:not(.rc) {
  margin-top: 1.5rem;
}
.fable52-archive .prose strong {
  font-weight: 700;
  color: var(--fg);
}
.fable52-archive .prose em {
  font-style: italic;
}
.fable52-archive details.fold > summary {
  cursor: pointer;
  list-style: none;
}
.fable52-archive details.fold > summary::-webkit-details-marker {
  display: none;
}
.fable52-archive details.fold > summary .open-label::before {
  content: "open";
}
.fable52-archive details.fold[open] > summary .open-label::before {
  content: "close";
}
.fable52-archive a:focus-visible,
.fable52-archive button:focus-visible,
.fable52-archive summary:focus-visible,
.fable52-archive .scroll-box:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.fable52-archive .plate a:focus-visible,
.fable52-archive .plate summary:focus-visible,
.fable52-archive .plate button:focus-visible {
  outline-color: var(--pencil);
  outline-offset: -3px;
}
.fable52-archive a {
  text-decoration: none;
}
@keyframes arrive {
  from { opacity: 0; }
  to   { opacity: 1; }
}
.fable52-archive .arrive {
  animation: arrive 700ms ease-out both;
}
@media (prefers-reduced-motion: reduce) {
  .fable52-archive .arrive,
  .fable52-archive .develop { animation: none; }
  .fable52-archive .pencil path { animation: none; stroke-dashoffset: 0; }
}
`;

export default function ArchiveLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="fable52-archive" style={{ minHeight: "100vh" }}>
      <style dangerouslySetInnerHTML={{ __html: TOKENS }} />
      {/* Archive banner */}
      <div
        style={{
          background: "#1a1a1a",
          color: "#999",
          padding: "8px 24px",
          fontSize: "13px",
          fontFamily: "'IBM Plex Mono', monospace",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span>Archive: Fable 5.2 — November 2026</span>
        <Link href="/" style={{ color: "#ccc", textDecoration: "none" }}>
          View current site &rarr;
        </Link>
      </div>
      {children}
    </div>
  );
}
