import React from 'react'
import { TrendingUp, Calendar, Users, Zap, Bot, BarChart } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const Dashboard = () => {
  const stats = [
    { label: 'Posts Created', value: '247', change: '+12%', icon: TrendingUp, color: 'text-green-400' },
    { label: 'Scheduled Posts', value: '18', change: '+5%', icon: Calendar, color: 'text-blue-400' },
    { label: 'Total Reach', value: '45.2K', change: '+23%', icon: Users, color: 'text-purple-400' },
    { label: 'Engagement Rate', value: '8.4%', change: '+2.1%', icon: Zap, color: 'text-orange-400' },
  ]

  const recentActivity = [
    { action: 'AI generated thread about tech trends', time: '2 minutes ago', status: 'scheduled' },
    { action: 'Posted motivational quote', time: '1 hour ago', status: 'posted' },
    { action: 'Created product announcement', time: '3 hours ago', status: 'draft' },
    { action: 'Scheduled weekend content', time: '5 hours ago', status: 'scheduled' },
  ]

  const performanceData = [
    { name: 'Mon', impressions: 1200, engagement: 96 },
    { name: 'Tue', impressions: 1500, engagement: 120 },
    { name: 'Wed', impressions: 1100, engagement: 88 },
    { name: 'Thu', impressions: 1800, engagement: 144 },
    { name: 'Fri', impressions: 2200, engagement: 176 },
    { name: 'Sat', impressions: 1600, engagement: 128 },
    { name: 'Sun', impressions: 1400, engagement: 112 },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Dashboard</h1>
          <p className="text-muted">Welcome back! Here's your content performance overview.</p>
        </div>
        <div className="flex items-center space-x-3 glass rounded-lg p-3">
          <Bot className="w-5 h-5 text-accent animate-pulse" />
          <span className="text-sm font-medium">AI Agent Active</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="glass ai-glow rounded-lg p-6 hover:shadow-glow transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted">{stat.label}</p>
                  <p className="text-2xl font-bold text-text mt-1">{stat.value}</p>
                  <p className={`text-sm ${stat.color} mt-1`}>{stat.change}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <div className="glass rounded-lg p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart className="w-5 h-5 text-accent" />
            <h3 className="text-lg font-semibold text-text">Weekly Performance</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 40% 20%)" />
              <XAxis dataKey="name" stroke="hsl(210 40% 60%)" />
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
                dot={{ fill: 'hsl(217 91% 60%)', strokeWidth: 2 }}
              />
              <Line 
                type="monotone" 
                dataKey="engagement" 
                stroke="hsl(220 90% 50%)" 
                strokeWidth={2}
                dot={{ fill: 'hsl(220 90% 50%)', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="glass rounded-lg p-6">
          <h3 className="text-lg font-semibold text-text mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-surface rounded-lg border border-border">
                <div className={`w-3 h-3 rounded-full ${
                  activity.status === 'posted' ? 'bg-green-400' :
                  activity.status === 'scheduled' ? 'bg-blue-400' : 'bg-orange-400'
                }`}></div>
                <div className="flex-1">
                  <p className="text-sm text-text">{activity.action}</p>
                  <p className="text-xs text-muted">{activity.time}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  activity.status === 'posted' ? 'bg-green-400/20 text-green-400' :
                  activity.status === 'scheduled' ? 'bg-blue-400/20 text-blue-400' : 'bg-orange-400/20 text-orange-400'
                }`}>
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard