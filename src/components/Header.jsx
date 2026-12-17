import { Link, NavLink } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

const links = [
  ['Photography', '/photography'],
  ['Colour studio', '/colour'],
  ['About', '/about'],
  ['Contact', '/contact'],
]

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="wordmark" onClick={close}>AMICABLEOBIE<span>®</span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-menu">
          {links.map(([label, path]) => <NavLink key={path} to={path} onClick={close}>{label}</NavLink>)}
          <button onClick={() => { toggleTheme(); close() }} className="mobile-theme">
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />} Switch to {theme === 'dark' ? 'light' : 'dark'} mode
          </button>
        </div>
      )}
    </header>
  )
}
