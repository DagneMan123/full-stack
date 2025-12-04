import React from 'react'
import UseStatecounter from './Hooks/useStatecounter'
import UsestateCounter2 from './Hooks/usestateCounter2'
import UsestateObject from './Hooks/usestatewithObject'
import UseEffecthooks from './Hooks/useEffecthooks'
import Hey from './Hooks/DataFetching'

function app() {
  return (
    <div className="app">
     <UseStatecounter />
     <UsestateCounter2 />
     <UsestateObject />
     <UseEffecthooks />
     <Hey />
    </div>
  )
}

export default app