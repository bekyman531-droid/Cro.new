'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Home, 
  Trophy, 
  Dice1, 
  Gamepad2, 
  Wallet, 
  Bell, 
  User, 
  HelpCircle, 
  Menu,
  X
} from 'lucide-react'

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Sports', href: '/sports', icon: Trophy },
  { name: 'Casino', href: '/casino', icon: Dice1 },
  { name: 'Mini-Games', href: '/mini-games', icon: Gamepad2 },
  { name: 'Wallet', href: '/wallet', icon: Wallet },
  { name: 'Notifications', href: '/notifications', icon: Bell },
  { name: 'Profile', href: '/profile', icon: User },
  { name: 'Support', href: '/support', icon: HelpCircle },
]

export function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg bg-gradient-to-r from-gold-primary to-gold-secondary text-dark-bg hover:shadow-glow-gold transition-all duration-300 shadow-lg"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar with Premium Styling */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40 w-64 bg-gradient-to-b from-dark-surface via-dark-card to-dark-surface border-r border-gold-primary/30 transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-gold-primary/20 bg-gradient-to-r from-gold-primary/10 to-neon-purple/10">
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-primary via-neon-purple to-neon-blue animate-glow">
              Gaming Platform
            </h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              const Icon = item.icon
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 font-medium ${
                    isActive 
                      ? 'bg-gradient-to-r from-gold-primary/30 to-neon-purple/20 text-gold-primary border-l-4 border-gold-primary shadow-lg shadow-gold-primary/20'
                      : 'text-dark-muted hover:text-gold-primary hover:bg-dark-card'
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* User info */}
          <div className="p-4 border-t border-gold-primary/20 bg-gradient-to-t from-dark-card/50 to-transparent">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-primary via-neon-purple to-neon-blue flex items-center justify-center shadow-lg shadow-purple-500/30">
                <User size={20} className="text-dark-bg" />
              </div>
              <div>
                <p className="text-sm font-bold text-gold-primary">Player Name</p>
                <p className="text-xs text-neon-blue font-semibold">Premium Member</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="lg:ml-64 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          {children}
        </div>
      </main>
    </div>
  )
}