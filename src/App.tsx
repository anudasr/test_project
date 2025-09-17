import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Profile from './Home.tsx/Pages/Profile'
import Dashboard from './Home.tsx/Pages/Dashboard'
import Project from './Home.tsx/Pages/Project'

function App() {

  return (
    <BrowserRouter >
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/projects" element={<Project />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
