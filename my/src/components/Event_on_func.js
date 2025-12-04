import React from 'react'

function Function() {
    function Handler(){
        //console.log("clicked");
     alert("clicked on Function");
    }
  return (
    <div>
        
     <button onClick={Handler}>Click Me</button>
    </div>
  );
}

export default Function