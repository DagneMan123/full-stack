import React from 'react'
import './style.css'

function style(props) {
    let className = props.heading ? 'heading' : ''
  return (
    <div>
        <h1 className={ '${className} large-font' }>styles for react components</h1>
    </div>
  )
}

export default style