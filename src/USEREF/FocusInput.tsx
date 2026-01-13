import { useRef, useEffect } from "react";
import styles from "./ref.module.css"

export default function FocusInput() {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus()
  }, []);

  return (
     <div className={styles.container}>
      <input
        ref={inputRef}
        className={styles.input}
        placeholder="Type here..."
      />
    </div>
  );
}
