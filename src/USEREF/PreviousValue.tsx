import { useState, useEffect, useRef } from "react";
import styles from "./ref.module.css"

export default function PreviousValue() {

  const [count, setCount] = useState(0);
  const prevCount = useRef<number | null>(null);

  useEffect(() => {
    prevCount.current = count;
  }, [count]);

  return (
       <div className={styles.container}>
      <p className={styles.text}>
        Current: <span className={styles.highlight}>{count}</span>
      </p>
      <p className={styles.text}>
        Previous: <span className={styles.highlight}>{prevCount.current}</span>
      </p>

      <div className={styles.buttons}>
        <button
          className={styles.button}
          onClick={() => setCount(count + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
