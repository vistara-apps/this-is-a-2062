import React, { useState } from 'react'
import { Plus, Twitter, Users, Settings, Check, AlertCircle, Trash2 } from 'lucide-react'
import { useApp } from '../context/AppContext'

const AccountManager = () => {
  const { state, dispatch } = useApp()
  const [showAddAccount, setShowAddAccount] = useState(false)
  const [newAccountUsername, setNewAccountUsername] = useState('')

  const mockAccounts = [
    {
      id: '1',
      username: '@company_official',
      displayName: 'Company Official',
      followers: 12500,
      following: 245,
      isConnected: true,
      lastSync: '2 minutes ago',
      profileImage: null
    },
    {
      id: '2',
      username: '@founder_ceo',
      displayName: 'John Doe',
      followers: 8200,
      following: 180,
      isConnected: true,
      lastSync: '5 minutes ago',
      profileImage: null
    },
    {
      id: '3',
      username: '@product_updates',
      displayName: 'Product Updates',
      followers: 5100,
      following: 95,
      isConnected: false,
      lastSync: 'Never',
      profileImage: null
    }
  ]

  const handleConnectAccount = async (accountId) => {
    // Simulate OAuth flow
    console.log('Initiating OAuth for account:', accountId)
    
    // In a real app, this would open OAuth flow
    setTimeout(() => {
      alert('Account connected successfully!')
    }, 1000)
  }

  const handleAddAccount = () => {
    if (!newAccountUsername.trim()) return

    const newAccount = {
      accountId: `account_${Date.now()}`,
      userId: state.user.userId,
      xUsername: newAccountUsername.startsWith('@') ? newAccountUsername : `@${newAccountUsername}`,
      accessToken: 'mock_token',
      refreshToken: 'mock_refresh_token'
    }

    dispatch({ type: 'ADD_X_ACCOUNT', payload: newAccount })
    setNewAccountUsername('')
    setShowAddAccount(false)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Account Manager</h1>
          <p className="text-muted">Manage your connected X (Twitter) accounts.</p>
        </div>
        
        <button
          onClick={() => setShowAddAccount(true)}
          className="flex items-center space-x-2 bg-accent hover:bg-accent/80 text-white px-4 py-2 rounded-lg transition-all duration-200 shadow-glow"
        >
          <Plus className="w-4 h-4" />
          <span>Add Account</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass ai-glow rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <Twitter className="w-8 h-8 text-accent" />
            <div>
              <p className="text-2xl font-bold text-text">{mockAccounts.filter(acc => acc.isConnected).length}</p>
              <p className="text-sm text-muted">Connected Accounts</p>
            </div>
          </div>
        </div>
        
        <div className="glass ai-glow rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <Users className="w-8 h-8 text-green-400" />
            <div>
              <p className="text-2xl font-bold text-text">
                {mockAccounts.reduce((sum, acc) => sum + acc.followers, 0).toLocaleString()}
              </p>
              <p className="text-sm text-muted">Total Followers</p>
            </div>
          </div>
        </div>
        
        <div className="glass ai-glow rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <Check className="w-8 h-8 text-blue-400" />
            <div>
              <p className="text-2xl font-bold text-text">Active</p>
              <p className="text-sm text-muted">All Systems</p>
            </div>
          </div>
        </div>
      </div>

      {/* Account List */}
      <div className="glass rounded-lg">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-text">Your Accounts</h3>
        </div>
        
        <div className="divide-y divide-border">
          {mockAccounts.map((account) => (
            <div key={account.id} className="p-6 hover:bg-surface/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <Twitter className="w-6 h-6 text-accent" />
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-semibold text-text">{account.displayName}</h4>
                      {account.isConnected ? (
                        <Check className="w-4 h-4 text-green-400" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-orange-400" />
                      )}
                    </div>
                    <p className="text-sm text-muted">{account.username}</p>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-xs text-muted">
                        {account.followers.toLocaleString()} followers
                      </span>
                      <span className="text-xs text-muted">
                        {account.following.toLocaleString()} following
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <p className={`text-sm font-medium ${
                      account.isConnected ? 'text-green-400' : 'text-orange-400'
                    }`}>
                      {account.isConnected ? 'Connected' : 'Disconnected'}
                    </p>
                    <p className="text-xs text-muted">Last sync: {account.lastSync}</p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {!account.isConnected && (
                      <button
                        onClick={() => handleConnectAccount(account.id)}
                        className="bg-accent hover:bg-accent/80 text-white px-4 py-2 rounded-lg text-sm transition-all duration-200"
                      >
                        Connect
                      </button>
                    )}
                    
                    <button className="p-2 text-muted hover:text-accent transition-colors">
                      <Settings className="w-4 h-4" />
                    </button>
                    
                    <button className="p-2 text-muted hover:text-red-400 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Account Modal */}
      {showAddAccount && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass ai-glow rounded-lg w-full max-w-md">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-text mb-4">Add X Account</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    value={newAccountUsername}
                    onChange={(e) => setNewAccountUsername(e.target.value)}
                    placeholder="@username"
                    className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-text placeholder-muted focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                  />
                </div>
                
                <div className="bg-surface/50 border border-border rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="w-5 h-5 text-orange-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-text">OAuth Connection Required</p>
                      <p className="text-xs text-muted mt-1">
                        You'll be redirected to X to authorize XpressAI to manage your account.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={handleAddAccount}
                  disabled={!newAccountUsername.trim()}
                  className="flex-1 bg-accent hover:bg-accent/80 disabled:bg-muted disabled:cursor-not-allowed text-white py-2 rounded-lg transition-all duration-200"
                >
                  Connect Account
                </button>
                <button
                  onClick={() => setShowAddAccount(false)}
                  className="px-4 bg-surface border border-border text-muted hover:text-text py-2 rounded-lg transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {mockAccounts.length === 0 && (
        <div className="glass rounded-lg p-12 text-center">
          <Twitter className="w-16 h-16 text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text mb-2">No Connected Accounts</h3>
          <p className="text-muted mb-6">Connect your first X account to start creating and scheduling content.</p>
          <button
            onClick={() => setShowAddAccount(true)}
            className="bg-accent hover:bg-accent/80 text-white px-6 py-3 rounded-lg transition-all duration-200"
          >
            Connect Your First Account
          </button>
        </div>
      )}
    </div>
  )
}

export default AccountManager