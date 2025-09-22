import React from 'react'
import { Bot, BarChart3, Calendar, PlusCircle, Users, Home, Settings } from 'lucide-react'

const AppShell = ({ children, activeTab, onTabChange }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'create', label: 'Create', icon: PlusCircle },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'accounts', label: 'Accounts', icon: Users },
  ]

  return (
    <div className="flex h-screen bg-bg">
      {/* Sidebar */}
      <div className="w-64 bg-surface border-r border-border glass">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-8">
            <div className="relative">
              <Bot className="w-8 h-8 text-accent animate-pulse-slow" />
              <div className="absolute inset-0 animate-glow rounded-full"></div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-text">XpressAI</h1>
              <p className="text-sm text-muted">AI Content Agent</p>
            </div>
          </div>
          
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    activeTab === item.id
                      ? 'bg-accent text-white shadow-glow'
                      : 'text-muted hover:text-text hover:bg-surface'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </nav>
        </div>
        
        <div className="absolute bottom-6 left-6 right-6">
          <div className="ai-glow rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center animate-float">
                <Bot className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-sm font-medium text-text">AI Agent Online</p>
                <p className="text-xs text-muted">Ready to create content</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  )
}

export default AppShell