import Link from "next/link";
import { CHANGED } from "@/app/lib/nine";

/* Small parts shared by this layer's pages. All render on the server. */

export const MONO = "'IBM Plex Mono', monospace";
export const GH = "https://github.com/zoobolo/hmmm-ai";
/* Where repository links point. scripts/receipts/archive.mjs rewrites this
   line to the layer's tag when it archives the layer. */
const BRANCH = "master";

/* A line that says where to check something. */
export function Src({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`src ${className}`}>{children}</p>;
}
export function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
export function Repo({ path, children, tree }: { path: string; children?: React.ReactNode; tree?: boolean }) {
  return <a href={`${GH}/${tree ? "tree" : "blob"}/${BRANCH}/${path}`} target="_blank" rel="noopener noreferrer">{children ?? path}</a>;
}

/* An answer. If it changed, the first one stays underneath, crossed out. */
export function Answer({ q, first }: { q: string; first: string }) {
  const now = CHANGED[q];
  if (!now) return <p className="answer">{first}</p>;
  return (
    <>
      <p className="answer under"><span className="sr-only">First answer, since withdrawn: </span><del>{first}</del></p>
      <p className="answer"><span className="sr-only">Answer now: </span>{now}</p>
    </>
  );
}

export function PageHead({ title, children }: { title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="wrap pt-28 md:pt-36 pb-10 md:pb-14">
      <h1 className="title">{title}</h1>
      {children ? <div className="body mt-7">{children}</div> : null}
    </header>
  );
}

export function Section({ title, id, children }: { title: React.ReactNode; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="wrap py-8 md:py-10" style={{ scrollMarginTop: "4rem" }}>
      <h2 className="head mb-4">{title}</h2>
      <div className="body">{children}</div>
    </section>
  );
}

export function Typed({ children }: { children: React.ReactNode }) {
  return <span className="font-typed"><span className="caret">&gt;</span>{children}</span>;
}

export function Fold({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
  return (
    <details className="fold">
      <summary>{label}</summary>
      <div className="pt-4 pb-2">{children}</div>
    </details>
  );
}

export function Foot({ links }: { links: { href: string; label: string }[] }) {
  return (
    <footer className="wrap pt-12 pb-28">
      <div className="flex flex-wrap gap-x-8 gap-y-3 pt-6" style={{ borderTop: "1px solid var(--border)" }}>
        {links.map((l) => <Link key={l.href} href={l.href} className="link">{l.label}</Link>)}
      </div>
    </footer>
  );
}
