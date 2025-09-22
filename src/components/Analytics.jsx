import React, { useState } from 'react'
import { TrendingUp, Eye, Heart, MessageCircle, Repeat2, BarChart3 } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d')

  const performanceData = [
    { date: '2024-01-01', impressions: 1200, engagement: 96, likes: 45, retweets: 12, replies: 8 },
    { date: '2024-01-02', impressions: 1500, engagement: 120, likes: 67, retweets: 18, replies: 12 },
    { date: '2024-01-03', impressions: 1100, engagement: 88, likes: 34, retweets: 9, replies: 6 },
    { date: '2024-01-04', impressions: 1800, engagement: 144, likes: 89, retweets: 24, replies: 15 },
    { date: '2024-01-05', impressions: 2200, engagement: 176, likes: 112, retweets: 31, replies: 18 },
    { date: '2024-01-06', impressions: 1600, engagement: 128, likes: 78, retweets: 19, replies: 11 },
    { date: '2024-01-07', impressions: 1400, engagement: 112, likes: 65, retweets: 16, replies: 9 },
  ]

  const topPosts = [
    {
      id: '1',
      content: 'The future of AI is here! 🚀 Our latest breakthrough in machine learning is changing everything...',
      impressions: 5420,
      likes: 234,
      retweets: 67,
      replies: 43,
      engagementRate: 6.3
    },
    {
      id: '2',
      content: 'Behind the scenes: How we built our AI agent from scratch 🧵 (Thread)',
      impressions: 3890,
      likes: 187,
      retweets: 45,
      replies: 29,
      engagementRate: 6.7
    },
    {
      id: '3',
      content: 'Quick tip: 5 ways to improve your productivity with AI tools ⚡',
      impressions: 2750,
      likes: 156,
      retweets: 32,
      replies: 18,
      engagementRate: 7.5
    }
  ]

  const engagementBreakdown = [
    { name: 'Likes', value: 65, color: '#ef4444' },
    { name: 'Retweets', value: 20, color: '#22c55e' },
    { name: 'Replies', value: 15, color: '#3b82f6' },
  ]

  const timeRanges = [
    { id: '7d', label: '7 Days' },
    { id: '30d', label: '30 Days' },
    { id: '90d', label: '90 Days' },
  ]

  const totalImpressions = performanceData.reduce((sum, item) => sum + item.impressions, 0)
  const totalEngagement = performanceData.reduce((sum, item) => sum + item.engagement, 0)
  const avgEngagementRate = ((totalEngagement / totalImpressions) * 100).toFixed(1)

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Analytics</h1>
          <p className="text-muted">Track your content performance and engagement metrics.</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center bg-surface rounded-lg p-1">
            {timeRanges.map((range) => (
              <button
                key={range.id}
                onClick={() => setTimeRange(range.id)}
                className={`px-4 py-2 rounded-md transition-all duration-200 ${
                  timeRange === range.id
                    ? 'bg-accent text-white shadow-glow'
                    : 'text-muted hover:text-text'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass ai-glow rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted">Total Impressions</p>
              <p className="text-2xl font-bold text-text">{totalImpressions.toLocaleString()}</p>
              <p className="text-sm text-green-400">+23% vs last period</p>
            </div>
            <Eye className="w-8 h-8 text-blue-400" />
          </div>
        </div>

        <div className="glass ai-glow rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted">Total Engagement</p>
              <p className="text-2xl font-bold text-text">{totalEngagement}</p>
              <p className="text-sm text-green-400">+15% vs last period</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-400" />
          </div>
        </div>

        <div className="glass ai-glow rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted">Engagement Rate</p>
              <p className="text-2xl font-bold text-text">{avgEngagementRate}%</p>
              <p className="text-sm text-green-400">+2.1% vs last period</p>
            </div>
            <Heart className="w-8 h-8 text-red-400" />
          </div>
        </div>

        <div className="glass ai-glow rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted">Total Posts</p>
              <p className="text-2xl font-bold text-text">24</p>
              <p className="text-sm text-green-400">+12% vs last period</p>
            </div>
            <BarChart3 className="w-8 h-8 text-purple-400" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Over Time */}
        <div className="glass rounded-lg p-6">
          <h3 className="text-lg font-semibold text-text mb-4">Performance Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 40% 20%)" />
              <XAxis 
                dataKey="date" 
                stroke="hsl(210 40% 60%)"
                tickFormatter={(value) => new Date(value).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
              />
              <YAxis stroke="hsl(210 40% 60%)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(210 40% 10%)', 
                  border: '1px solid hsl(210 40% 20%)',
                  borderRadius: '8px'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="impressions" 
                stroke="hsl(217 91% 60%)" 
                strokeWidth={2}
                name="Impressions"
              />
              <Line 
                type="monotone" 
                dataKey="engagement" 
                stroke="hsl(220 90% 50%)" 
                strokeWidth={2}
                name="Engagement"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Engagement Breakdown */}
        <div className="glass rounded-lg p-6">
          <h3 className="text-lg font-semibold text-text mb-4">Engagement Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={engagementBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {engagementBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center space-x-6 mt-4">
            {engagementBreakdown.map((item) => (
              <div key={item.name} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-muted">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Performing Posts */}
      <div className="glass rounded-lg">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-text">Top Performing Posts</h3>
        </div>
        
        <div className="divide-y divide-border">
          {topPosts.map((post, index) => (
            <div key={post.id} className="p-6 hover:bg-surface/50 transition-colors">
              <div className="flex items-start justify-between space-x-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="bg-accent/20 text-accent px-2 py-1 rounded-full text-xs font-medium">
                      #{index + 1}
                    </span>
                    <span className="text-sm text-muted">
                      {post.engagementRate}% engagement rate
                    </span>
                  </div>
                  <p className="text-text mb-3 leading-relaxed">{post.content}</p>
                  <div className="flex items-center space-x-6 text-sm text-muted">
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span>{post.impressions.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Heart className="w-4 h-4" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Repeat2 className="w-4 h-4" />
                      <span>{post.retweets}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>{post.replies}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Analytics