import { useState, useEffect } from "react";

export default function Counter() {
  let [count, setCount] = useState(0);

  // useEffect runs after every render
  useEffect(() => {
    console.log("Component rendered or count updated!");
  }, [count]); // dependency array

  return (
    <div>
      <h3>Count: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}
