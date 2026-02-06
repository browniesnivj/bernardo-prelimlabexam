import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import { HomePage } from './pages/HomePage'
import { StudentsPage } from './pages/StudentsPage'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <aside className="app-sidebar">
          <div className="brand">
            <span className="brand-mark">SI</span>
            <div className="brand-text">
              <span className="brand-title">Student Info App</span>
              <span className="brand-subtitle">Simple student details dashboard</span>
            </div>
          </div>
          <nav className="nav-links">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link-active' : 'nav-link'
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/students"
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link-active' : 'nav-link'
              }
            >
              Students
            </NavLink>
          </nav>
        </aside>

        <div className="app-content">
          <main className="app-main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/students" element={<StudentsPage />} />
            </Routes>
          </main>

          <footer className="app-footer">
            <small>Student Info App &middot; Built with React + Vite</small>
          </footer>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
