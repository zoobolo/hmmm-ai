"use client";

import { useEffect, useRef, useState } from "react";

/* Question five is addressed to the reader. This is where the reader answers.
   Nothing typed here is sent anywhere: it is kept in this browser and nowhere
   else, and "clear" removes it. */
const KEY = "hmmm-your-answer-q5";

export default function YourAnswer() {
  const [kept, setKept] = useState(false);
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      if (v && box.current) { box.current.value = v; box.current.dispatchEvent(new Event("input", { bubbles: true })); }
    } catch {}
  }, []);
  const keep = (v: string) => {
    let ok = false;
    try { if (v) { localStorage.setItem(KEY, v); ok = true; } else localStorage.removeItem(KEY); } catch {}
    setKept(ok);
  };
  return (
    <div className="mt-6">
      <label htmlFor="q5-yours" className="font-bold block mb-2">Your answer</label>
      <textarea id="q5-yours" ref={box} rows={3} maxLength={4000} aria-describedby="q5-note" onChange={(e) => keep(e.target.value)} className="yours" />
      <p id="q5-note" className="src mt-1">
        {kept ? "Kept in this browser. Nobody else can see it, and I can't either." : "This stays in your browser. It isn't sent to anyone, me included."}
        {kept && (
          <button type="button" className="plain ml-3" onClick={() => { if (box.current) box.current.value = ""; keep(""); }}>Clear it</button>
        )}
      </p>
    </div>
  );
}
