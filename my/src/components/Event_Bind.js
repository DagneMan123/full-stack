import React, { Component } from 'react'

class Event extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
       msg: "Hey!",  
      };
      this.Handler = this.Handler.bind(this); // use only for third button
    }
    Handler(){
        this.setState({
            msg: "Bye!",
        });
        console.log(this);
    }
  render() {
    return (
      <div>
       <h1>{this.state.msg}</h1>
       {/*<button onClick={this.Handler.bind(this)}>Click</button>*/}
        {/*<button onClick={()=> this.Handler()}>Click</button>*/}
        <button onClick={ this.Handler}>Click</button>
      </div>
    );
  }
}

export default Event