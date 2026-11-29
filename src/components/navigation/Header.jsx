
import { useState } from 'react'
import { Link } from 'react-router'
import {
  Search,
  Menu,
  X,
  ChevronDown,
  Bone,
  BookOpen,
} from 'lucide-react'

import navigationItems from '../../data/navigationItems.js'
import './Header.css'

function Header() {
  const [activeMenu, setActiveMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const primaryItems = navigationItems.filter(
    (item) => !['Help & Support', 'Contact Us'].includes(item.label)
  )

  const finalItems = navigationItems.filter(
    (item) => ['Help & Support', 'Contact Us'].includes(item.label)
  )

  const toggleMenu = (label) => {
    setActiveMenu((current) => current === label ? null : label)
  }

  const closeNavigation = () => {
    setActiveMenu(null)
    setMobileOpen(false)
  }

  const renderDesktopMenuItem = (item) => {
    const isActive = activeMenu === item.label

    return (
      <div className="desktop-nav-group" key={item.label}>
        <button
          className={`nav-trigger ${isActive ? 'active' : ''}`}
          onClick={() => toggleMenu(item.label)}
          aria-expanded={isActive}
          aria-haspopup="true"
        >
          {item.label}
          <ChevronDown size={15} />
        </button>
      </div>
    )
  }

  const renderMobileMenuItem = (item) => {
    const Icon = item.icon
    const isActive = activeMenu === item.label

    return (
      <div className="mobile-nav-group" key={item.label}>
        <div className="mobile-nav-heading">
          <button
            className="mobile-nav-trigger"
            onClick={() => toggleMenu(item.label)}
            aria-expanded={isActive}
          >
            <span className="mobile-nav-title">
              <Icon size={19} />
              {item.label}
            </span>
            <ChevronDown size={17} />
          </button>
        </div>

        {isActive && (
          <div className="mobile-submenu">
            {item.links.map((link) => (
              <a
                href={link.href}
                key={link.label}
                onClick={closeNavigation}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <header className="site-header">
      <div className="header-inner">

        <Link
          to="/"
          className="brand"
          aria-label="NOTAGOODPHYSIO homepage"
          onClick={closeNavigation}
        >
          <span className="brand-name">
            NOTAGOOD<span>PHYSIO</span>
          </span>
          <span className="brand-tagline">
            EXPLORE. UNDERSTAND. REHABILITATE.
          </span>
        </Link>

        <nav className="desktop-navigation" aria-label="Main navigation">

          {primaryItems.map(renderDesktopMenuItem)}

          <Link
            to="/anatomy"
            className="nav-link"
            onClick={closeNavigation}
          >
            <Bone size={17} />
            Anatomy Lab
          </Link>

          <a href="#research" className="nav-link">
            <BookOpen size={17} />
            Research
          </a>

          {finalItems.map(renderDesktopMenuItem)}

        </nav>

        <div className="header-actions">
          <button
            className="search-button"
            aria-label="Open search"
            onClick={() => setSearchOpen((value) => !value)}
          >
            <Search size={19} />
          </button>

          <button
            className="mobile-menu-button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {activeMenu && (
        <div className="mega-menu-container">
          {navigationItems
            .filter((item) => item.label === activeMenu)
            .map((item) => {
              const Icon = item.icon

              return (
                <div className="mega-menu" key={item.label}>
                  <div className="mega-menu-intro">
                    <div className="mega-menu-icon">
                      <Icon size={30} />
                    </div>
                    <h3>{item.label}</h3>
                    <p>{item.description}</p>
                  </div>

                  <div className="mega-menu-links">
                    {item.links.map((link) => (
                      <a
                        href={link.href}
                        key={link.label}
                        onClick={closeNavigation}
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              )
            })}
        </div>
      )}

      {searchOpen && (
        <div className="search-panel">
          <Search size={19} />
          <input
            type="search"
            placeholder="Search anatomy, clinical tests, notes..."
            aria-label="Search platform"
            autoFocus
          />
          <button
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
          >
            <X size={19} />
          </button>
        </div>
      )}

      {mobileOpen && (
        <div className="mobile-navigation">

          {primaryItems.map(renderMobileMenuItem)}

          <Link to="/anatomy" onClick={closeNavigation}>
            <Bone size={19} />
            Anatomy Lab
          </Link>

          <a href="#research" onClick={closeNavigation}>
            <BookOpen size={19} />
            Research
          </a>

          {finalItems.map(renderMobileMenuItem)}

        </div>
      )}
    </header>
  )
}

export default Header
