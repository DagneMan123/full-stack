import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Hey() {
  const[posts, sePosts] = useState([])
  useEffect(() =>{
    axios.get('https://jsonplaceholder.typicode.com/posts')
    .then(res => {console.log(res)
      sePosts(res.data)
    })
  }, [])
  return (
    <div>
      <ul>
        {posts.map(post =>(
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default Hey