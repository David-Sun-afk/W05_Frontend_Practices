import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
const [posts, setPosts] = useState([{id: 1, text: "Hello", isEdited: false}])
const markAsEdited = (id) => {
  setPosts(posts.map(post => {
    if (post.id === id) {
      return {...post, isEdited: !post.isEdited};
    }
    return post;
  }))
}
  return (
    <>
    <markAsEdited/>
    </>
  )
}

export default App
