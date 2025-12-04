import React, { Component } from 'react'

 class subscribe extends Component {
    constructor() {
      super()
    
      this.state = {
         channel: "DG Tech"
      };
    }
    changeMessage(){
        this.setState({
            channel: "Subscribed thanks!",
        });
    }
  render() {
    return (
      <div>
        <h1>this.state.channel</h1>
        <button onClick={() => this.changeMessage()}> subscribe</button>
   </div>
    )
  }
}

export default subscribe