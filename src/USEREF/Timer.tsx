import { useRef } from "react";
import styles from "./ref.module.css"

export default function Timer() {
  const timerRef = useRef<number | null>(null);

  const startTimer = () => {
    timerRef.current = window.setTimeout(() => {
      alert("Hello!");
    }, 2000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  };

  return (
    <div className={styles.container}>
      <p className={styles.text}>
        Timer using <span className={styles.highlight}>useRef</span>
      </p>

      <div className={styles.buttons}>
        <button className={styles.button} onClick={startTimer}>
          Start
        </button>
        <button
          className={`${styles.button} ${styles.secondary}`}
          onClick={stopTimer}
        >
          Stop
        </button>
      </div>
    </div>
  );
}
