import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import SingleLandingPage from './pages/SingleLandingPage'
import Dashboard from './pages/Dashboard'
import DemoPage from './pages/DemoPage'
import './App.css'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <Routes>
              <Route path="/" element={<SingleLandingPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/demo" element={<DemoPage />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
