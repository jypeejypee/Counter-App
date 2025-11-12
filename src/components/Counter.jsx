import { useState } from "react";
import styles from "./Counter.module.css";

export default function Counter({ start = 0 }) {
  const [count, setCount] = useState(start);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(start);

  return (
    <div className={styles.counter}>
      <h2 className={styles.counterValue}>{count}</h2>
      <div className={styles.counterButtons}>
        <button className={styles.btn} onClick={increment}>+</button>
        <button className={styles.btn} onClick={decrement}>−</button>
        <button className={`${styles.btn} ${styles.reset}`} onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
