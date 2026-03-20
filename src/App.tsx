import { useMemo, useState } from "react";
import { useRenderCount } from "./utils/useRenderCount";
import { BatchingDemo } from "./demos/BatchingDemo";
import { ReconciliationDemo } from "./demos/ReconciliationDemo";
import { TransitionsDemo } from "./demos/TransitionsDemo";
import { MemoizationDemo } from "./demos/MemoizationDemo";

type DemoId = "batching" | "reconciliation" | "transitions" | "memo";

const DEMOS: Array<{ id: DemoId; label: string; description: string }> = [
  {
    id: "batching",
    label: "Batching Demo",
    description: "See React 18 automatic batching and forced sync commits."
  },
  {
    id: "reconciliation",
    label: "Reconciliation Demo",
    description: "See why stable keys preserve identity and state."
  },
  {
    id: "transitions",
    label: "Transitions Demo",
    description: "See how startTransition keeps typing responsive for heavy work."
  },
  {
    id: "memo",
    label: "Memoization Demo",
    description: "See how memo + stable props reduce child re-renders."
  }
];

export default function App() {
  const [active, setActive] = useState<DemoId>("batching");
  const appRenders = useRenderCount();

  const activeMeta = useMemo(() => DEMOS.find((d) => d.id === active)!, [active]);

  return (
    <div className="container">
      <h1 className="title">Deep Dive: React Rendering</h1>
      <p className="subtitle">
        Reconciliation, Fiber concepts, and batching—made visible with small experiments.
      </p>

      <div className="card">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div className="muted">
            App renders (dev Strict Mode may double-render):{" "}
            <strong style={{ color: "#e5e7eb" }}>{appRenders}</strong>
          </div>
          <div className="muted">
            Tip: open React DevTools → <strong style={{ color: "#e5e7eb" }}>Profiler</strong>
          </div>
        </div>
      </div>

      <nav className="nav" aria-label="Demos">
        {DEMOS.map((demo) => (
          <a
            key={demo.id}
            className={`pill ${demo.id === active ? "pillActive" : ""}`}
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setActive(demo.id);
            }}
          >
            <strong>{demo.label}</strong>
          </a>
        ))}
      </nav>

      <div className="grid">
        <div className="card">
          <h2>{activeMeta.label}</h2>
          <p className="muted">{activeMeta.description}</p>

          {active === "batching" ? <BatchingDemo /> : null}
          {active === "reconciliation" ? <ReconciliationDemo /> : null}
          {active === "transitions" ? <TransitionsDemo /> : null}
          {active === "memo" ? <MemoizationDemo /> : null}
        </div>

        <div className="card">
          <h2>What to observe</h2>
          {active === "batching" ? (
            <ul className="list">
              <li>
                Multiple <code>setState</code> calls often produce{" "}
                <strong className="good">one render</strong> (React 18 batching).
              </li>
              <li>
                <code>flushSync</code> forces a commit immediately (can increase renders).
              </li>
            </ul>
          ) : null}
          {active === "reconciliation" ? (
            <ul className="list">
              <li>
                With stable keys, state stays with the right row after insert/reorder.
              </li>
              <li className="warn">
                With index keys, state can “move” to another row (identity breaks).
              </li>
            </ul>
          ) : null}
          {active === "transitions" ? (
            <ul className="list">
              <li>
                Normal updates can block typing when the render is expensive.
              </li>
              <li>
                <code>startTransition</code> makes expensive updates lower priority.
              </li>
            </ul>
          ) : null}
          {active === "memo" ? (
            <ul className="list">
              <li>
                A memoized child still re-renders if props change identity (e.g., new
                function each render).
              </li>
              <li>
                <code>useCallback</code> + <code>React.memo</code> can reduce unnecessary
                work.
              </li>
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  );
}

