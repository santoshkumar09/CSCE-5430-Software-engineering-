import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import JobList from './pages/JobList'
import JobDetail from './pages/JobDetail'
import Pipeline from './pages/Pipeline'
import Profile from './pages/Profile'
import Navbar from './components/Navbar'

function PrivateRoute({ children }: { children: React.ReactNode }) {
  return localStorage.getItem('token') ? <>{children}</> : <Navigate to="/login" />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<PrivateRoute><><Navbar /><Dashboard /></></PrivateRoute>} />
        <Route path="/jobs" element={<PrivateRoute><><Navbar /><JobList /></></PrivateRoute>} />
        <Route path="/jobs/:id" element={<PrivateRoute><><Navbar /><JobDetail /></></PrivateRoute>} />
        <Route path="/pipeline" element={<PrivateRoute><><Navbar /><Pipeline /></></PrivateRoute>} />
        <Route path="/profile" element={<PrivateRoute><><Navbar /><Profile /></></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  )
}
