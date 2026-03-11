import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import React, { Suspense } from 'react'
import Nav from './Components/Nav.jsx'

const LazyHomePage = React.lazy(() => import('./Pages/HomePage'))
const LazyLoginPage = React.lazy(() => import('./Pages/LoginPage'))
const LazyProjectsPage = React.lazy(() => import('./Pages/ProjectsPage'))
const LazyProjectDetailsPage = React.lazy(() => import('./Pages/ProjectDetailsPage'))

function AppContent() {
  const location = useLocation()
  const isLogin = location.pathname === '/login'

  return (
    <>
      {!isLogin && <Nav />}
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<LazyHomePage />} />
          <Route path="/login" element={<LazyLoginPage />} />
          <Route path="/projects" element={<LazyProjectsPage />} />
          <Route path="/projects/:id" element={<LazyProjectDetailsPage />} />
        </Routes>
      </Suspense>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App