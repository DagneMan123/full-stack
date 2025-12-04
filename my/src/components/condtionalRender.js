import React, { Component } from 'react'

 class CondtionalRender extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
       issubscriber: true, 
      };
    }
  render() {
    //#1 if ..else
        /*
        if(this.state.issubscriber){
         return(
          <div>
           <h1>Subscribed</h1> 
          </div>
         );   
        }else{
         return(
          <div>
           <h1>Subscribe</h1> 
          </div>
         );   
        }*/
       //#2 Ternary oprator
       /*
       return this.state.issubscriber ? (
        <div> 
            <h1>Subscribed</h1>
            </div>
        ): (
         <div>
            <h1>Subscribe</h1>
            </div>
       );
       */
      //#3 logical ^^
      return(
        this.state.issubscriber ||(
        <div>
            <h1>subscribe</h1>
            </div>
            )
      );
    /*return (
      <div>
      <h1>Subscribed</h1>
      <h1>Subscribe</h1>
      </div>
    );*/
  }
}

export default CondtionalRender