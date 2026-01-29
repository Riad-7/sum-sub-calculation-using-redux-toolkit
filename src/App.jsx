import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import {sum, sub} from './calculSlice'

function App() {
  const [num1, setNum1] = useState()
  const [num2, setNum2] = useState()

  const result = useSelector((state) => {
    return state.calcul.res
  })
  const dispatch = useDispatch();

  return (
    <>
      <input type="text" placeholder='num 1' onChange={(e) =>setNum1(e.target.value)} />
      <input type="text" placeholder='num 2' onChange={(e) => setNum2(e.target.value)}/>
      <button onClick={() => dispatch(sum({firstNum: num1, secondNum: num2}))}>sum</button>
      <button onClick={() => dispatch(sub({firstNum: num1, secondNum: num2}))}>sub</button>
      <p>{result}</p>
    </>
  )
}

export default App
