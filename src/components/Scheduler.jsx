import React, { useState } from 'react'
import { Calendar, Clock, Edit, Trash2, Play, Pause } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { format, isToday, isTomorrow, isYesterday } from 'date-fns'

const Scheduler = () => {
  const { state } = useApp()
  const [viewMode, setViewMode] = useState('list') // 'list' or 'calendar'

  const mockScheduledPosts = [
    {
      id: '1',
      content: 'Exciting AI developments are changing the game! 🚀 What innovations are you most excited about? #AI #Innovation #Tech',
      scheduledAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
      accounts: ['@company_official', '@founder_ceo'],
      status: 'active'
    },
    {
      id: '2',
      content: 'Behind the scenes: Our team is working on something amazing! Can\'t wait to share more details soon... 👀 #Startup #Product',
      scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // tomorrow
      accounts: ['@product_updates'],
      status: 'active'
    },
    {
      id: '3',
      content: '🧵 Thread: The future of automated content creation (1/5)\n\nAI is revolutionizing how we create and distribute content...',
      scheduledAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
      accounts: ['@company_official'],
      status: 'paused'
    }
  ]

  const formatScheduleDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    
    if (isToday(date)) {
      return `Today at ${format(date, 'HH:mm')}`
    } else if (isTomorrow(date)) {
      return `Tomorrow at ${format(date, 'HH:mm')}`
    } else if (isYesterday(date)) {
      return `Yesterday at ${format(date, 'HH:mm')}`
    } else {
      return format(date, 'MMM dd, yyyy \'at\' HH:mm')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-green-400 bg-green-400/20'
      case 'paused':
        return 'text-orange-400 bg-orange-400/20'
      case 'failed':
        return 'text-red-400 bg-red-400/20'
      default:
        return 'text-muted bg-muted/20'
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Content Scheduler</h1>
          <p className="text-muted">Manage your scheduled posts and upcoming content.</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center bg-surface rounded-lg p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 rounded-md transition-all duration-200 ${
                viewMode === 'list'
                  ? 'bg-accent text-white shadow-glow'
                  : 'text-muted hover:text-text'
              }`}
            >
              List
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`px-4 py-2 rounded-md transition-all duration-200 ${
                viewMode === 'calendar'
                  ? 'bg-accent text-white shadow-glow'
                  : 'text-muted hover:text-text'
              }`}
            >
              Calendar
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass ai-glow rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <Calendar className="w-8 h-8 text-accent" />
            <div>
              <p className="text-2xl font-bold text-text">18</p>
              <p className="text-sm text-muted">Scheduled Posts</p>
            </div>
          </div>
        </div>
        
        <div className="glass ai-glow rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <Clock className="w-8 h-8 text-green-400" />
            <div>
              <p className="text-2xl font-bold text-text">12</p>
              <p className="text-sm text-muted">Active Schedules</p>
            </div>
          </div>
        </div>
        
        <div className="glass ai-glow rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <Pause className="w-8 h-8 text-orange-400" />
            <div>
              <p className="text-2xl font-bold text-text">6</p>
              <p className="text-sm text-muted">Paused</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scheduled Posts */}
      <div className="glass rounded-lg">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-text">Upcoming Posts</h3>
        </div>
        
        <div className="divide-y divide-border">
          {mockScheduledPosts.map((post) => (
            <div key={post.id} className="p-6 hover:bg-surface/50 transition-colors">
              <div className="flex items-start justify-between space-x-4">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                      {post.status}
                    </span>
                    <div className="flex items-center space-x-2 text-sm text-muted">
                      <Clock className="w-4 h-4" />
                      <span>{formatScheduleDate(post.scheduledAt)}</span>
                    </div>
                  </div>
                  
                  <p className="text-text leading-relaxed">{post.content}</p>
                  
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <span className="text-sm text-muted">Accounts:</span>
                      {post.accounts.map((account, index) => (
                        <span key={index} className="text-sm text-accent">
                          {account}{index < post.accounts.length - 1 && ','}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-muted hover:text-accent transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-muted hover:text-accent transition-colors">
                    {post.status === 'active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button className="p-2 text-muted hover:text-red-400 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {mockScheduledPosts.length === 0 && (
        <div className="glass rounded-lg p-12 text-center">
          <Calendar className="w-16 h-16 text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text mb-2">No Scheduled Posts</h3>
          <p className="text-muted mb-6">Start scheduling your content to see it here.</p>
          <button className="bg-accent hover:bg-accent/80 text-white px-6 py-3 rounded-lg transition-all duration-200">
            Create First Schedule
          </button>
        </div>
      )}
    </div>
  )
}

export default Scheduler