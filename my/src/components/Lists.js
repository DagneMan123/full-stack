import React from 'react'

function programminig() {
    const prog =['c++', 'java', 'React', 'Python', 'Python']
  return (
    <div>
        {/* <h1>{prog[0]}</h1>
         <h1>{prog[1]}</h1>
         <h1>{prog[2]}</h1>
         <h1>{prog[3]}</h1>*/}
         {
            //prog.map(name =><h1>{name}</h1>)
            //key is unique element of array
            //prog.map(name =><h1 key={name}>{name}</h1>) //this is above list error in console
            prog.map((name, index) => <h1 key={index}><li type ="square" >{name}</li></h1>) // this is correct above list
         }
    </div>
  )
}

export default programminig