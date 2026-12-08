import { useState } from 'react'

function App() {
  const [counter, setCounter] = useState(15)
  const addValue = () => {
    setCounter ( counter + 1 )
  };
  const subValue = () => {
    setCounter ( counter - 1 )
  };
  return(
    <>
    <h1>chai chai tea</h1>
    <h2>counter:{counter}</h2>
    <button
    onClick={addValue}>Add val</button>
    <br />
    <button
    onClick={subValue}>Sub val</button>
    </>
  )
}

export default App
