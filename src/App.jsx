import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decreaseByAmount, decrement, increaseByAmount, increment } from './redux/features/counterSlice'

const App = () => {
  const [num, setNum] = useState(10)

  const dispatch = useDispatch()
  const count = useSelector((state) => state.counter.value)
  return (
    <div>
      <h1>Counter App</h1> 
      <h2>{count}</h2> 
      <h2>Increment or Decrement by 1</h2> 
      <button
        onClick={()=>{
          dispatch(increment(num))
        }}
      >Increment</button> 
      <button
         onClick={()=>{
          dispatch(decrement(num))
         }}
      >Decrement</button> <br /> <br />

      <label>From how much you want to increase or decrease  </label>
      <input 
      type="number"
      value={num}
      onChange={(e)=>{
        setNum(e.target.value)
      }}
      /> <br />
      <button
         onClick={()=>{
          dispatch(increaseByAmount(Number(num)))
         }}
      >Increase By Amount</button>
      <button
        onClick={()=>{
          dispatch(decreaseByAmount(Number(num)))
        }}
      >Decrease By Amount</button> <br /> <br />
      
    </div>
  )
}

export default App