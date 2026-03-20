import { memo, useCallback, useMemo, useState } from "react";
import { useRenderCount } from "../utils/useRenderCount";

const ExpensiveChild = memo(function ExpensiveChild({
  label,
  onPing
}: {
  label: string;
  onPing: () => void;
}) {
  const renders = useRenderCount();

  // Fake “expensive” render work
  const cost = useMemo(() => {
    let acc = 0;
    for (let i = 0; i < 2_000_000; i++) acc += i % 13;
    return acc;
  }, []);

  return (
    <div className="card" style={{ marginTop: 12 }}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <strong>{label}</strong>
        <span className="muted">Child renders: {renders}</span>
      </div>
      <p className="muted">
        Expensive render cost (cached once): <strong>{cost}</strong>
      </p>
      <button onClick={onPing}>Ping parent</button>
    </div>
  );
});

export function MemoizationDemo() {
  const renders = useRenderCount();
  const [parentCount, setParentCount] = useState(0);
  const [stableHandler, setStableHandler] = useState(true);
  const [pings, setPings] = useState(0);

  const onPingStable = useCallback(() => setPings((x) => x + 1), []);
  const onPingUnstable = () => setPings((x) => x + 1);
  const onPing = stableHandler ? onPingStable : onPingUnstable;

  return (
    <div>
      <div className="kpi">
        <div className="kpiBox">
          <div className="kpiLabel">Renders</div>
          <div className="kpiValue">{renders}</div>
        </div>
        <div className="kpiBox">
          <div className="kpiLabel">Parent count / pings</div>
          <div className="kpiValue">
            {parentCount} / {pings}
          </div>
        </div>
      </div>

      <div className="row" style={{ marginTop: 12 }}>
        <button onClick={() => setParentCount((x) => x + 1)}>Re-render parent</button>
        <button onClick={() => setStableHandler((v) => !v)}>
          Toggle handler: {stableHandler ? "stable (useCallback)" : "unstable (new fn)"}
        </button>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <h2>Instructions</h2>
        <ol className="list">
          <li>Keep the handler in “stable” mode and click “Re-render parent”.</li>
          <li>Switch to “unstable” mode and click “Re-render parent” again.</li>
          <li>
            Observe when the memoized child re-renders (it re-renders when props change
            identity).
          </li>
        </ol>
        <p className="muted">
          <code>React.memo</code> prevents re-renders only if props are referentially equal.
          Passing a new function each render changes props, so the child re-renders.
        </p>
      </div>

      <ExpensiveChild label="Memoized child" onPing={onPing} />
    </div>
  );
}

