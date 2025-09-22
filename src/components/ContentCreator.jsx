import React, { useState } from 'react'
import { Bot, Image, Calendar, Send, Sparkles, RefreshCw } from 'lucide-react'
import { useApp } from '../context/AppContext'
import AIContentGenerator from './AIContentGenerator'

const ContentCreator = () => {
  const { state, dispatch } = useApp()
  const [content, setContent] = useState('')
  const [selectedAccounts, setSelectedAccounts] = useState([])
  const [scheduleDate, setScheduleDate] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [showAIGenerator, setShowAIGenerator] = useState(false)

  const mockAccounts = [
    { id: '1', username: '@company_official', followers: '12.5K' },
    { id: '2', username: '@founder_ceo', followers: '8.2K' },
    { id: '3', username: '@product_updates', followers: '5.1K' },
  ]

  const handleAccountToggle = (accountId) => {
    setSelectedAccounts(prev =>
      prev.includes(accountId)
        ? prev.filter(id => id !== accountId)
        : [...prev, accountId]
    )
  }

  const handlePostNow = () => {
    if (!content.trim() || selectedAccounts.length === 0) return

    const newPost = {
      postId: `post_${Date.now()}`,
      userId: state.user.userId,
      content: content.trim(),
      mediaUrls: [],
      createdAt: new Date().toISOString(),
      scheduledAt: null,
      status: 'posted',
      analytics: {
        likes: Math.floor(Math.random() * 100),
        retweets: Math.floor(Math.random() * 50),
        replies: Math.floor(Math.random() * 25),
        impressions: Math.floor(Math.random() * 1000) + 500
      }
    }

    dispatch({ type: 'ADD_POST', payload: newPost })
    setContent('')
    setSelectedAccounts([])
    
    // Show success message
    alert('Post published successfully!')
  }

  const handleSchedulePost = () => {
    if (!content.trim() || selectedAccounts.length === 0 || !scheduleDate) return

    const newSchedule = {
      scheduleId: `schedule_${Date.now()}`,
      userId: state.user.userId,
      postContent: content.trim(),
      postMediaUrls: [],
      scheduledAt: scheduleDate,
      isActive: true,
      targetAccounts: selectedAccounts
    }

    dispatch({ type: 'ADD_SCHEDULE', payload: newSchedule })
    setContent('')
    setSelectedAccounts([])
    setScheduleDate('')
    
    // Show success message
    alert('Post scheduled successfully!')
  }

  const handleAIGenerate = (generatedContent) => {
    setContent(generatedContent)
    setShowAIGenerator(false)
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Create Content</h1>
          <p className="text-muted">Create and schedule your next X post with AI assistance.</p>
        </div>
        <button
          onClick={() => setShowAIGenerator(true)}
          className="flex items-center space-x-2 bg-accent hover:bg-accent/80 text-white px-4 py-2 rounded-lg transition-all duration-200 shadow-glow"
        >
          <Sparkles className="w-4 h-4" />
          <span>AI Generate</span>
        </button>
      </div>

      {/* Content Input */}
      <div className="glass ai-glow rounded-lg p-6">
        <div className="space-y-4">
          <div className="flex items-center space-x-2 mb-4">
            <Bot className="w-5 h-5 text-accent" />
            <h3 className="text-lg font-semibold text-text">Content</h3>
          </div>
          
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's happening? Use AI to generate engaging content..."
            className="w-full h-32 bg-surface border border-border rounded-lg p-4 text-text placeholder-muted resize-none focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
            maxLength={280}
          />
          
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 text-muted hover:text-accent transition-colors">
                <Image className="w-4 h-4" />
                <span className="text-sm">Add Media</span>
              </button>
            </div>
            <span className={`text-sm ${content.length > 260 ? 'text-red-400' : 'text-muted'}`}>
              {content.length}/280
            </span>
          </div>
        </div>
      </div>

      {/* Account Selection */}
      <div className="glass rounded-lg p-6">
        <h3 className="text-lg font-semibold text-text mb-4">Select Accounts</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockAccounts.map((account) => (
            <button
              key={account.id}
              onClick={() => handleAccountToggle(account.id)}
              className={`p-4 rounded-lg border transition-all duration-200 ${
                selectedAccounts.includes(account.id)
                  ? 'border-accent bg-accent/10 shadow-glow'
                  : 'border-border bg-surface hover:border-accent/50'
              }`}
            >
              <div className="text-left">
                <p className="font-medium text-text">{account.username}</p>
                <p className="text-sm text-muted">{account.followers} followers</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Scheduling Options */}
      <div className="glass rounded-lg p-6">
        <h3 className="text-lg font-semibold text-text mb-4">Publishing Options</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <Calendar className="w-5 h-5 text-accent" />
            <input
              type="datetime-local"
              value={scheduleDate}
              onChange={(e) => setScheduleDate(e.target.value)}
              className="bg-surface border border-border rounded-lg px-3 py-2 text-text focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
            />
            <span className="text-sm text-muted">Optional: Schedule for later</span>
          </div>
          
          <div className="flex space-x-4 pt-4">
            <button
              onClick={handlePostNow}
              disabled={!content.trim() || selectedAccounts.length === 0}
              className="flex items-center space-x-2 bg-accent hover:bg-accent/80 disabled:bg-muted disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg transition-all duration-200"
            >
              <Send className="w-4 h-4" />
              <span>Post Now</span>
            </button>
            
            <button
              onClick={handleSchedulePost}
              disabled={!content.trim() || selectedAccounts.length === 0 || !scheduleDate}
              className="flex items-center space-x-2 bg-surface border border-accent text-accent hover:bg-accent hover:text-white disabled:bg-muted disabled:text-muted disabled:border-muted disabled:cursor-not-allowed px-6 py-3 rounded-lg transition-all duration-200"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Post</span>
            </button>
          </div>
        </div>
      </div>

      {/* AI Content Generator Modal */}
      {showAIGenerator && (
        <AIContentGenerator
          onGenerate={handleAIGenerate}
          onClose={() => setShowAIGenerator(false)}
        />
      )}
    </div>
  )
}

export default ContentCreator