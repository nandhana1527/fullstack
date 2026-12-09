import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import Counter from './components/Counter'
import Login from './pages/Login'
import About from './components/About'
import Student from './components/Student'
import Settings from './components/Settings'
import Crash from '@/pages/Crash'
import ErrorBoundary from './components/ErrorBoundary'
import Register from './pages/Register'



import { Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <>
      <Navbar/>
      <div className="flex">
        <Sidebar/>
        <ErrorBoundary>
        <Routes>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register"element={<Register/>}/>
           <Route path="/" element={<DashBoard/>}/>
           <Route path="/about" element={<About/>}/>
           <Route path="/student" element={<Student/>}/>
           <Route path="/settings" element={<Settings/>}/>
           <Route path="/crash" element={<Crash/>}/>
        </Routes>
        </ErrorBoundary>
      
        {/*<Counter/>*/}
      </div>
      <Footer/> 
      {/*<Login/>*/}

      
      
    </>
  )
}

export default App