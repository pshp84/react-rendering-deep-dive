import { startTransition, useMemo, useState, useTransition } from "react";
import { useRenderCount } from "../utils/useRenderCount";

function buildData(count: number) {
  const out: string[] = [];
  for (let i = 0; i < count; i++) out.push(`Item ${i + 1}`);
  return out;
}

function expensiveFilter(list: string[], query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return list;

  // Artificial CPU burn to make the difference obvious.
  // (Do NOT do this in real apps.)
  let burn = 0;
  for (let i = 0; i < 6_000_000; i++) burn += i % 7;

  return list.filter((x) => x.toLowerCase().includes(q));
}

export function TransitionsDemo() {
  const renders = useRenderCount();
  const data = useMemo(() => buildData(2500), []);
  const [query, setQuery] = useState("");
  const [deferredQuery, setDeferredQuery] = useState("");
  const [isPending, start] = useTransition();

  const normalFiltered = useMemo(() => expensiveFilter(data, query), [data, query]);
  const transitionFiltered = useMemo(
    () => expensiveFilter(data, deferredQuery),
    [data, deferredQuery]
  );

  return (
    <div>
      <div className="kpi">
        <div className="kpiBox">
          <div className="kpiLabel">Renders</div>
          <div className="kpiValue">{renders}</div>
        </div>
        <div className="kpiBox">
          <div className="kpiLabel">Transition pending</div>
          <div className="kpiValue">{isPending ? "yes" : "no"}</div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <h2>Try typing fast</h2>
        <p className="muted">
          The “Normal” path ties the expensive filter directly to the input value. The
          “Transition” path updates a separate query inside <code>startTransition</code>,
          so typing stays more responsive under load.
        </p>
      </div>

      <div className="grid" style={{ marginTop: 14 }}>
        <div className="card">
          <h2>Normal update (can block)</h2>
          <input
            value={query}
            placeholder="Type to filter..."
            onChange={(e) => setQuery(e.target.value)}
          />
          <p className="muted" style={{ marginTop: 10 }}>
            Results: <strong>{normalFiltered.length}</strong>
          </p>
          <ul className="list">
            {normalFiltered.slice(0, 12).map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2>Transition update (lower priority)</h2>
          <input
            value={deferredQuery}
            placeholder="Type to filter..."
            onChange={(e) => {
              const next = e.target.value;
              start(() => {
                setDeferredQuery(next);
              });
            }}
          />
          <p className="muted" style={{ marginTop: 10 }}>
            Results: <strong>{transitionFiltered.length}</strong>{" "}
            {isPending ? <span className="muted">(updating…)</span> : null}
          </p>
          <ul className="list">
            {transitionFiltered.slice(0, 12).map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <h2>Note</h2>
        <p className="muted">
          Transitions are enabled by React’s concurrent features (built on Fiber’s
          scheduling model). They’re best for non-urgent updates like filtering,
          sorting, or rendering large lists where you want typing/clicks to stay
          responsive.
        </p>
      </div>
    </div>
  );
}

