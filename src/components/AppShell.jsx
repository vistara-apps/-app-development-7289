import React, { useState } from 'react'
import { Outlet, Link, useLocation, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Button } from './ui/Button'
import { 
  Home, 
  Video, 
  BarChart3, 
  Settings, 
  LogOut,
  Zap,
  Menu,
  X
} from 'lucide-react'

export const AppShell = () => {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  if (!user) {
    return <Navigate to="/" replace />
  }

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Clips', href: '/clips', icon: Video },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    { name: 'Settings', href: '/settings', icon: Settings },
  ]

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile menu button */}
      <div className="fixed top-4 left-4 z-50 md:hidden">
        <Button
          onClick={toggleMobileMenu}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Sidebar */}
      <div 
        id="sidebar"
        role="navigation"
        aria-label="Main navigation"
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-surface shadow-card transform transition-transform duration-200 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex h-16 items-center px-6">
          <Link to="/dashboard" className="flex items-center space-x-2" aria-label="ClipSpark Dashboard">
            <Zap className="h-6 w-6 text-primary" aria-hidden="true" />
            <span className="text-heading text-primary">ClipSpark</span>
          </Link>
        </div>
        
        <nav className="mt-8 px-4">
          <ul className="space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href
              const Icon = item.icon
              
              return (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`
                      group flex items-center px-3 py-2 text-sm font-medium rounded-md
                      focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
                      ${isActive 
                        ? 'bg-primary text-white' 
                        : 'text-text-secondary hover:bg-gray-50 hover:text-text-primary'
                      }
                    `}
                  >
                    <Icon
                      aria-hidden="true"
                      className={`
                        mr-3 h-5 w-5 flex-shrink-0
                        ${isActive ? 'text-white' : 'text-text-secondary group-hover:text-text-primary'}
                      `}
                    />
                    {item.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="mb-4 p-3 bg-gray-50 rounded-lg" role="status">
            <div className="text-sm font-medium text-text-primary">
              {user.twitch_username}
            </div>
            <div className="text-xs text-text-secondary capitalize">
              {user.subscription_tier} Plan
            </div>
          </div>
          
          <Button
            variant="outline"
            onClick={logout}
            className="w-full justify-start"
            aria-label="Sign out of your account"
          >
            <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Backdrop for mobile menu */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black bg-opacity-50 md:hidden"
          aria-hidden="true"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Main content */}
      <div className="md:pl-64">
        <main id="main-content" className="py-8">
          <div className="mx-auto max-w-5xl px-4">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
