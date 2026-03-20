## React Rendering Deep Dive Demo

This demo app supports the blog topic: **Deep Dive into React Rendering (Reconciliation, Fiber, Batching)**.

### Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

### What’s included

- **Batching Demo**: React 18 automatic batching + `flushSync`
- **Reconciliation Demo**: stable keys vs index keys and state identity
- **Transitions Demo**: `startTransition` for expensive updates
- **Memoization Demo**: `React.memo` + stable vs unstable function props

### Recommended

Install **React DevTools** and use the **Profiler** tab while interacting with the demos.

