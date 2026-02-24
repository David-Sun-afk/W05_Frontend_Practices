import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [posts, setPosts] = useState([]);
  const [newContent, setNewContent] = useState("")

  const handleAdd = () => {
    const newPost = { 
    id: Date.now(),
    text: newContent 
  };
    setPosts =([...posts, newPost]);
    setNewContent = "";
  }
  return (
    <>
    </>
  )
}

export default App
