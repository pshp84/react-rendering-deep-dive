import { flushSync } from "react-dom";
import { useState } from "react";
import { useRenderCount } from "../utils/useRenderCount";

export function BatchingDemo() {
  const renders = useRenderCount();
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [log, setLog] = useState<string[]>([]);

  const pushLog = (msg: string) => setLog((prev) => [msg, ...prev].slice(0, 8));

  return (
    <div>
      <div className="kpi">
        <div className="kpiBox">
          <div className="kpiLabel">Renders</div>
          <div className="kpiValue">{renders}</div>
        </div>
        <div className="kpiBox">
          <div className="kpiLabel">State</div>
          <div className="kpiValue">
            a={a}, b={b}
          </div>
        </div>
      </div>

      <div className="row" style={{ marginTop: 12 }}>
        <button
          onClick={() => {
            pushLog("Click: setA(+1), setB(+1) in same event");
            setA((x) => x + 1);
            setB((x) => x + 1);
          }}
        >
          Event updates (batched)
        </button>

        <button
          onClick={() => {
            pushLog("Async: setA(+1), setB(+1) inside setTimeout");
            setTimeout(() => {
              setA((x) => x + 1);
              setB((x) => x + 1);
              pushLog("Timeout fired: updates ran");
            }, 0);
          }}
        >
          Timeout updates (batched in React 18)
        </button>

        <button
          onClick={() => {
            pushLog("flushSync: force a commit, then update again");
            flushSync(() => {
              setA((x) => x + 1);
            });
            setB((x) => x + 1);
          }}
        >
          Force sync commit (flushSync)
        </button>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <h2>Notes</h2>
        <p className="muted">
          React 18 batches updates in more async places (timeouts, promises).{" "}
          <code>flushSync</code> is an escape hatch that forces React to flush updates
          immediately, which can increase renders and reduce responsiveness if overused.
        </p>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <h2>Recent actions</h2>
        <ul className="list">
          {log.length === 0 ? <li className="muted">No actions yet.</li> : null}
          {log.map((item, i) => (
            <li key={i} className="muted">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

