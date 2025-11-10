import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const Increase = () => {
    setCount(count + 1);
  };
  return (
    <div>
      <h1>Counter:{count}</h1>
      <button onClick={Increase}>Increase</button>
      <button
        onClick={() => {
          setCount(count - 1);
        }}
      >
        Decrease
      </button>
    </div>
  );
};

export default Counter;
