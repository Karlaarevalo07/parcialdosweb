import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: 20 }}>
      <h1>SPA con React + Vite</h1>
      <div>
        <button onClick={() => setCount((c) => c + 1)}>
          count is {count}
        </button>
      </div>
      <p>Este es el App.tsx ya corregido y limpio 🚀</p>
    </div>
  );
}

export default App;
