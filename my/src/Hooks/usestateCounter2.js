import React, { useState } from 'react'

function UsestateCounter2() {
    const initialvalue = 0;
    const [count, countupdater] = useState(initialvalue)
  return (
    <div>
        count: {count}
        <button onClick={() => countupdater(initialvalue)}>Reset</button>
         <button onClick={() => countupdater(count + 1)}>Increment</button>
          <button onClick={() => countupdater(count - 1)}>Decrement</button>
    </div>
  )
}

export default UsestateCounter2