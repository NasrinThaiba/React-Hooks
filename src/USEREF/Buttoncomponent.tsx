import { useRef, useEffect } from "react";
import styles from "./ref.module.css"

export default function ButtonComponent() {
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    buttonRef.current?.focus();

    if (buttonRef.current) {
      buttonRef.current.textContent = "Hey, I'm different!";
      const timeout = setTimeout(() => {
        buttonRef.current!.textContent = "Click Me!";
      }, 2000);


      return () => clearTimeout(timeout);
    }
  }, []);

  return (
  <div className={styles.container}>
      <h2 className={styles.title}>Focus Button Demo</h2>
      <button className={styles.button} ref={buttonRef}>
        Click Me!
      </button>
    </div>
  );
}
