import React, { useEffect, useState } from 'react'

function UseEffecthooks() {
    const [counter, updatecounter] = useState(0)
    useEffect(() =>{
        console.log(counter)
    }, [counter])
  return (
    <div>
        You Clicked {counter}  times {"  "}
        <button onClick={() => updatecounter(counter + 1)}>Increment</button>
    </div>
  )
}

export default UseEffecthooks