import { useState, useMemo} from "react";

export default function Cart() {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(1);

const squaredNumber = useMemo(() => {
    console.log("Calculating square...");
    return number * number;
  }, [number]); 

//   let squaredNumber = 0;
//   const square = (num : number) =>{
//     console.log("Calculating")
//     return num * num
//  } 


  return (
    <div style={{ padding: "20px" }}>
      <h1>useMemo Demo</h1>
      
      <p>Number: {number}</p>
      <p>Squared: {squaredNumber}</p>

      <button onClick={() => setNumber(number + 1)}> Increment Number </button>

     <button onClick={() =>{ 
            console.log("Setting Value ....")
            setNumber(number)}}> Same Counter </button>

      <p>Counter: {count}</p>

      <button onClick={() => setCount(count + 1)}> Increment Counter </button>

      <button onClick={() =>{ 
            console.log("Setting Value ....")
            setCount(count)}}> Same Counter </button>
    </div>
  );
}

