import React, { Component } from 'react'

 class Class extends Component {
    Click_handler(){
        //console.log("Clicked!");
        alert("Clicked on class");
    }
  render() {
    return (
      <div>
         <button onClick={this.Click_handler}>Click</button>

      </div>
    );
  }
}

export default Class