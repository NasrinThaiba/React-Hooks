import { useState } from "react"
declare global {
  interface Window {
    lastFunc?: () => void
  }
}

type ChildProps = {
  onClick: () => void
}

function Child({ onClick }: ChildProps) {
console.log("Child rendered at:", new Date().toLocaleTimeString())
  return <button onClick={onClick}>Increment</button>
}

export default function WithoutMemo() {
  const [count, setCount] = useState(0)

 
  const total = Array(1_000_000)
    .fill(0)
    .reduce((sum) => sum + count, 0)

  const handleClick = () => {
    //setCount(count + 1)
    setCount(c => c + 1)
  }
  console.log("Parent rendered Without Memo")

  return (
    <>
      <p>Total: {total}</p>
      <Child onClick={handleClick} />
    </>
  )
}

