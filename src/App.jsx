import { useState } from 'react'
import Navbar from './Components/Navbar'
import { Routes,Route } from 'react-router'
import Home from './Components/Pages/Home'
import Dashboard from './Components/Pages/Dashboard'
import Module from './Components/Pages/Module'
import User from './Components/Pages/User'
import Analytics from './Components/Analytics'
import { Toaster } from 'sonner';



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Toaster richColors position="top-right" />
    
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/Dashboard" element={<User/>} />
      <Route path="/Analytics" element={<Analytics/>} />
      <Route path="/module/:id" element={<Module />} />

    </Routes>

    </>
  )
}

export default App
