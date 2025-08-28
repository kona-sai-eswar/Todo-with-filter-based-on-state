import { useState } from 'react'
import { Link, Outlet } from "react-router-dom";
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
      <h1>Main App Layout</h1>
      <nav style={{position:"fixed", top:"0", left:"0"}}>
        <Link to="/home">Home</Link> |{" "}
        <Link to="/dashboard">Dashboard</Link> |{" "}
        <Link to="/settings">Settings</Link>
        <Link to="/about">About</Link>
      </nav>
      <hr />
      {/* Nested routes will render here */}
      <Outlet />
    </div>
    </>
  )
}

export default App
