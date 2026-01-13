import React, { useCallback, useState, useMemo } from "react"

type ChildProps = {
  onClick: () => void
}

const Childd = React.memo(({ onClick }: ChildProps) => {
  console.log("Child rendered")
  return <button onClick={onClick}>Increment</button>
})

export default function WithMemo() {
  const [count, setCount] = useState(0)

  const total = useMemo(() => {
   return  Array(1_000_000)
    .fill(0)
    .reduce((sum) => sum + count, 0)
  }, [count])

  const handleClick = useCallback(() => {
    setCount(c => c + 1)
    //setCount(count + 1)
  }, []) 
 
  console.log("Parent rendered")

  return (
    <>
      <p>Total: {total}</p>
      <Childd onClick={handleClick} />
    </>
  )
}