"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import DiaboloStage from "./DiaboloStage";
import { COLORWAYS, rollColorway, type Colorway } from "./colorways";

const STORAGE_KEY = "diabolo-collection";

function loadCollection(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const ids = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(ids) ? ids.filter((id) => COLORWAYS.some((c) => c.id === id)) : [];
  } catch {
    return [];
  }
}

function saveCollection(ids: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Storage can be unavailable (private mode, blocked). The game still works.
  }
}

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const fn = () => setReduce(mq.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);
  return reduce;
}

export default function DiaboloGame() {
  const tossRef = useRef<(() => void) | null>(null);
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [found, setFound] = useState<string[]>([]);
  const [current, setCurrent] = useState<Colorway | null>(null);
  const [isNew, setIsNew] = useState(false);
  const foundRef = useRef<string[]>([]);

  useEffect(() => {
    foundRef.current = loadCollection();
    setFound(foundRef.current);
    setReady(true);
  }, []);

  const nextColorway = useCallback(() => {
    const c = rollColorway();
    const fresh = !foundRef.current.includes(c.id);
    if (fresh) {
      foundRef.current = [...foundRef.current, c.id];
      saveCollection(foundRef.current);
      setFound(foundRef.current);
    }
    setCurrent(c);
    setIsNew(fresh);
    return c;
  }, []);

  const complete = found.length === COLORWAYS.length;

  return (
    <div className="game">
      <div className="stage">{ready && <DiaboloStage nextColorway={nextColorway} tossRef={tossRef} reduceMotion={reduce} />}</div>
      <div className="game-bar">
        <p className="game-status" aria-live="polite">
          {current ? (
            <>
              {isNew && <span className="game-new">New. </span>}
              {current.name}, {current.tier.toLowerCase()} ({current.weight}%)
            </>
          ) : (
            " "
          )}
        </p>
        <ul className="dots" aria-label={`Collected ${found.length} of ${COLORWAYS.length} colors`}>
          {COLORWAYS.map((c) => {
            const has = found.includes(c.id);
            return (
              <li
                key={c.id}
                className={has ? "dot on" : "dot"}
                style={has ? { background: c.cup[Math.floor(c.cup.length / 2)], borderColor: c.rim } : undefined}
                title={has ? `${c.name}, ${c.tier.toLowerCase()}` : "Not found yet"}
              />
            );
          })}
        </ul>
        <p className="game-count">
          {complete ? "You found all nine. Impressive." : `${found.length} of ${COLORWAYS.length} found`}
        </p>
        {!reduce && (
          <button type="button" className="toss" onClick={() => tossRef.current?.()}>
            Toss
          </button>
        )}
      </div>
    </div>
  );
}
