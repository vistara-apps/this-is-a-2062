import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import ContentCreator from './components/ContentCreator'
import Scheduler from './components/Scheduler'
import Analytics from './components/Analytics'
import AccountManager from './components/AccountManager'
import { AppProvider } from './context/AppContext'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'create':
        return <ContentCreator />
      case 'schedule':
        return <Scheduler />
      case 'analytics':
        return <Analytics />
      case 'accounts':
        return <AccountManager />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg text-text">
        <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
          {renderActiveComponent()}
        </AppShell>
      </div>
    </AppProvider>
  )
}

export default App