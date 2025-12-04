import React from 'react'

function inline() {
    const heading = {
     color: 'orange',
     backgroundColor: 'block',
       fontSize: '60px'
    }
  return (
    <div>
          <h1 className="Regularcss">Regular style</h1>
        <h1 style={heading}>Inline styles for react components</h1>
    </div>
  )
}

export default inline