// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
const DeleteBtn = ({ id, onConfirm }) => {
  return <button onClick={() => onConfirm(id)}>Delete</button>
}
function App() {

  return (
    <>
    <DeleteBtn />
    </>
  )
}

export default App
