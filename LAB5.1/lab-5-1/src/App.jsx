import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
const AuthorInfo = ({user}) => <p>USER: {user.name}, ROLE: {user.role}</p>
const PostHeader = ({user}) => <AuthorInfo user={user} />;
const PostItem = ({user}) => <PostHeader user={user} />;
const FeedList = ({user}) => <PostItem user={user} />;

function App() {
  const [user] = useState({name: "Ronan", role: "Admin"});
  return (
    <>
    <FeedList user={user} />
    </>
  )
}

export default App
