import { ReactNode, useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

interface LayoutProps {
  children: ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation()
  const [theme, setTheme] = useState('light')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    // Check for saved theme preference or default to 'light'
    const savedTheme = localStorage.getItem('theme') || 'light'
    setTheme(savedTheme)
    document.documentElement.setAttribute('data-theme', savedTheme)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  return (
    <div className="min-h-screen relative">
      {/* Modern Navigation */}
      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass backdrop-blur-md' : 'bg-transparent'
      }`}>
        <div className="navbar max-w-7xl mx-auto px-4">
          <div className="flex-1">
            <Link 
              to="/" 
              className="btn btn-ghost text-xl font-bold hover:scale-105 transition-transform duration-300"
            >
              <span className="text-2xl">🧮</span>
              <span className="ml-2 gradient-text-green-blue">Calculator Pro</span>
            </Link>
          </div>
          
          <div className="flex-none gap-2">
            {/* Navigation Links */}
            <div className="hidden md:flex">
              <ul className="menu menu-horizontal px-1 gap-1">
                <li>
                  <Link 
                    to="/" 
                    className={`btn btn-ghost btn-sm rounded-full transition-all duration-300 ${
                      location.pathname === '/' 
                        ? 'btn-primary glass' 
                        : 'hover:glass-hover'
                    }`}
                  >
                    <span className="mr-2">🏠</span>
                    Home
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/calculator" 
                    className={`btn btn-ghost btn-sm rounded-full transition-all duration-300 ${
                      location.pathname === '/calculator' 
                        ? 'btn-primary glass' 
                        : 'hover:glass-hover'
                    }`}
                  >
                    <span className="mr-2">⚡</span>
                    Calculator
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/todo" 
                    className={`btn btn-ghost btn-sm rounded-full transition-all duration-300 ${
                      location.pathname === '/todo' 
                        ? 'btn-primary glass' 
                        : 'hover:glass-hover'
                    }`}
                  >
                    <span className="mr-2">📝</span>
                    Todo
                  </Link>
                </li>
              </ul>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="btn btn-ghost btn-circle glass-hover interactive"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <span className="text-xl">🌙</span>
              ) : (
                <span className="text-xl">☀️</span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <div className="dropdown dropdown-end md:hidden">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle glass-hover" aria-label="Open mobile menu">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </div>
              <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-lg glass rounded-box w-52">
                <li>
                  <Link 
                    to="/" 
                    className={`${location.pathname === '/' ? 'active' : ''}`}
                  >
                    <span className="mr-2">🏠</span>
                    Home
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/calculator" 
                    className={`${location.pathname === '/calculator' ? 'active' : ''}`}
                  >
                    <span className="mr-2">⚡</span>
                    Calculator
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/todo" 
                    className={`${location.pathname === '/todo' ? 'active' : ''}`}
                  >
                    <span className="mr-2">📝</span>
                    Todo
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="pt-20">
        {children}
      </main>

      {/* Floating Action Button for Quick Calculator Access */}
      {location.pathname !== '/calculator' && (
        <Link
          to="/calculator"
          className="fixed bottom-6 right-6 btn btn-primary btn-circle glass pulse-glow interactive z-40"
          aria-label="Quick Calculator Access"
        >
          <span className="text-2xl">⚡</span>
        </Link>
      )}

      {/* Background Decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animate-delay-2s"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animate-delay-4s"></div>
      </div>
    </div>
  )
}

export default Layout
