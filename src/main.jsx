import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AllUsers from './admin/AllUsers'
import AdminProfile from './admin/AdminProfile'
import UserDashboard from './user/UserDashboard'
import NotFound from './NotFound'
import Login from './auth/Login'
import Register from './auth/Register'
import AdminDashboard from './admin/AdminDashboard'
import UserProfile from './user/UserProfile'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminDashboard />}>
          <Route path="users" element={<AllUsers />} />
          <Route path="profile" element={<AdminProfile />} />
        </Route>
        <Route path="/user" element={<UserDashboard />}>
          <Route path="profile" element={<UserProfile />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>

      
    </BrowserRouter>
  </StrictMode>,
)
