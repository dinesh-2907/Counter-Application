import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };
  const reset = () => {
    setCount(0);
  };

  return (
    <div className="container">
      <div className="counter-card">
        <h1>Counter Application</h1>
        <div className="count">{count}</div>
        {count === 0 && <p className="message">Minimum limit reached</p>}
        <div className="buttons">
          <button className="btn increment" onClick={increment}> Increment</button>
          <button className="btn decrement" onClick={decrement}> Decrement</button>
          <button className="btn reset" onClick={reset}> Reset</button>
        </div>
      </div>
    </div>
  );
}

export default App;
