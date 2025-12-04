import React, { Component } from 'react'

 class Form extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
        username: '',
        comments: '',
        Tutorials: ''
      }
    }
    usernamehandler = (event) =>{
     this.setState({
      username: event.target.value  
     })  
     
    }
    commentshandler = (event) =>{
        this.setState({
           comments: event.target.value   
        })
    }

     listhandlerhandler = (event) =>{
        this.setState({
           Tutorials: event.target.value   
        })
    }
    buttonhandler = (event) =>{
        alert('${this.state.username} ${this.state.comments} ${this.state.Tutorials}')
    }
  render() {
    return (
        <form onSubmit={this.submithandler}>
            <div>
              <label>Username:</label>  
              <input type='text' value={this.state.username} onChange={this.usernamehandler}/>
           </div> 
           <div>
            <label>comments</label>
            <textarea value={this.state.comments} onChange={this.commentshandler}></textarea>
           </div>
           <div>
            <label>Tutorials:</label>
            <select value={this.state.Tutorials} onChange={this.listhandler}>
                <option value ="Javascript">Javascript</option>
                <option value ="React">React</option>
                <option value ="Angular">Angular</option>
            </select>
           </div>
           <button type='submit'>submit</button>
        </form>
    )
  }
}

export default Form