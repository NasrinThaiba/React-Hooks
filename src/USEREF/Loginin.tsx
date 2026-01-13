import { useRef, useState } from "react"
import styles from "./Form.module.css"

export default function FormComponent() {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [error, setError] = useState(false)

  const handleSubmit = (e : React.FormEvent) => {
    e.preventDefault()
    if (!inputRef.current?.value.trim()) {
      setError(true)
    }
  }

  const handleChange = () => {
    if (inputRef.current?.value.trim()) {
      setError(false)
    }
  }

  return (
   <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        ref={inputRef}
        onChange={handleChange}
        className={styles.input}
      />

      <button type="submit" className={styles.button}>
        Submit
      </button>

      {error && <p className={styles.error}>Name field cannot be blank!</p>}
    </form>
  )
}
