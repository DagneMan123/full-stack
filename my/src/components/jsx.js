import React from 'react'
const  Wellcome = () =>{
/*return (
<div>
    <h1>Wellocome to DG Tech</h1>
    </div> 
    );*/
//without jsx
return React.createElement(
    "div",
     null, 
     React.createElement("h1", null, "Wellcome to DG Tech") 
    );
}; 
export default Wellcome