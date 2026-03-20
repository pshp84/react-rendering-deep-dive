import { useMemo, useState } from "react";
import { useRenderCount } from "../utils/useRenderCount";

type Item = { id: string; label: string };

function Row({ label }: { label: string }) {
  const renders = useRenderCount();
  const [value, setValue] = useState("");

  return (
    <li className="card" style={{ padding: 12 }}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <strong>{label}</strong>
        <span className="muted">Row renders: {renders}</span>
      </div>
      <div className="row" style={{ marginTop: 10 }}>
        <input
          value={value}
          placeholder="Type here, then insert at top..."
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
    </li>
  );
}

export function ReconciliationDemo() {
  const renders = useRenderCount();
  const initialItems = useMemo<Item[]>(
    () => [
      { id: "a", label: "Alpha" },
      { id: "b", label: "Beta" },
      { id: "c", label: "Gamma" }
    ],
    []
  );

  const [items, setItems] = useState<Item[]>(initialItems);
  const [useIndexKeys, setUseIndexKeys] = useState(false);

  return (
    <div>
      <div className="kpi">
        <div className="kpiBox">
          <div className="kpiLabel">Renders</div>
          <div className="kpiValue">{renders}</div>
        </div>
        <div className="kpiBox">
          <div className="kpiLabel">Key strategy</div>
          <div className="kpiValue">{useIndexKeys ? "index (bad)" : "id (good)"}</div>
        </div>
      </div>

      <div className="row" style={{ marginTop: 12 }}>
        <button
          onClick={() => {
            setItems((prev) => [{ id: crypto.randomUUID(), label: "New (inserted)" }, ...prev]);
          }}
        >
          Insert item at top
        </button>
        <button
          onClick={() => {
            setItems(initialItems);
          }}
        >
          Reset list
        </button>
        <button onClick={() => setUseIndexKeys((v) => !v)}>
          Toggle keys: {useIndexKeys ? "use id" : "use index"}
        </button>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <h2>Instructions</h2>
        <ol className="list">
          <li>Type different text into multiple rows.</li>
          <li>Click “Insert item at top”.</li>
          <li>
            Compare behavior with <strong>id keys</strong> vs{" "}
            <strong className="warn">index keys</strong>.
          </li>
        </ol>
        <p className="muted">
          With index keys, React matches rows by position, so state can “move” to the
          wrong row when items are inserted/reordered.
        </p>
      </div>

      <ul className="list" style={{ paddingLeft: 0, marginTop: 14, listStyle: "none" }}>
        {items.map((item, index) => (
          <Row key={useIndexKeys ? index : item.id} label={item.label} />
        ))}
      </ul>
    </div>
  );
}

