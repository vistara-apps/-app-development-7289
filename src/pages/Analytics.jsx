import React, { useState } from 'react'
import { Card } from '../components/ui/Card'
import { Select } from '../components/ui/Select'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs'
import { 
  BarChart3, 
  TrendingUp, 
  Eye, 
  Share2, 
  Award
} from 'lucide-react'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts'

export const Analytics = () => {
  const [timeframe, setTimeframe] = useState('7d')

  // Mock data for charts
  const performanceData = [
    { date: '2024-01-09', views: 120, clips: 3, engagement: 8.2 },
    { date: '2024-01-10', views: 340, clips: 5, engagement: 9.1 },
    { date: '2024-01-11', views: 280, clips: 4, engagement: 7.8 },
    { date: '2024-01-12', views: 450, clips: 7, engagement: 11.2 },
    { date: '2024-01-13', views: 380, clips: 6, engagement: 9.8 },
    { date: '2024-01-14', views: 520, clips: 8, engagement: 12.4 },
    { date: '2024-01-15', views: 620, clips: 9, engagement: 14.1 },
  ]

  const platformData = [
    { name: 'TikTok', value: 45, color: '#8884d8' },
    { name: 'YouTube Shorts', value: 30, color: '#82ca9d' },
    { name: 'Twitter', value: 20, color: '#ffc658' },
    { name: 'Instagram', value: 5, color: '#ff7300' },
  ]

  const topPerformingClips = [
    { title: 'Epic Clutch Moment', views: 2100, engagement: 14.1, platform: 'TikTok' },
    { title: 'Insane Play', views: 1850, engagement: 12.4, platform: 'YouTube' },
    { title: 'Funny Reaction', views: 1200, engagement: 9.8, platform: 'TikTok' },
    { title: 'Close Call', views: 890, engagement: 8.2, platform: 'Twitter' },
    { title: 'Amazing Comeback', views: 650, engagement: 7.1, platform: 'YouTube' },
  ]

  const stats = [
    {
      label: 'Total Views',
      value: '15.2K',
      change: '+12.4%',
      changeType: 'positive',
      icon: Eye
    },
    {
      label: 'Avg Engagement',
      value: '9.8%',
      change: '+2.1%',
      changeType: 'positive',
      icon: TrendingUp
    },
    {
      label: 'Clips Created',
      value: '42',
      change: '+8',
      changeType: 'positive',
      icon: BarChart3
    },
    {
      label: 'Shares',
      value: '234',
      change: '+18.2%',
      changeType: 'positive',
      icon: Share2
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-heading">Analytics</h1>
          <p className="text-text-secondary">Track your clip performance and audience engagement</p>
        </div>
        
        <Select value={timeframe} onChange={(e) => setTimeframe(e.target.value)}>
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="1y">Last year</option>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">{stat.label}</p>
                  <p className="text-2xl font-semibold">{stat.value}</p>
                  <p className={`text-sm ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change} vs last period
                  </p>
                </div>
                <Icon className="h-8 w-8 text-primary" />
              </div>
            </Card>
          )
        })}
      </div>

      {/* Charts */}
      <Tabs defaultValue="performance">
        <TabsList>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="platforms">Platforms</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="performance">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <h3 className="text-lg font-semibold mb-4">Views Over Time</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
                    tickFormatter={(value) => new Date(value).toLocaleDateString()}
                  />
                  <YAxis />
                  <Tooltip 
                    labelFormatter={(value) => new Date(value).toLocaleDateString()}
                  />
                  <Bar dataKey="views" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card>
              <h3 className="text-lg font-semibold mb-4">Engagement Rate</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
                    tickFormatter={(value) => new Date(value).toLocaleDateString()}
                  />
                  <YAxis />
                  <Tooltip 
                    labelFormatter={(value) => new Date(value).toLocaleDateString()}
                    formatter={(value) => [`${value}%`, 'Engagement Rate']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="engagement" 
                    stroke="#10b981" 
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="platforms">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <h3 className="text-lg font-semibold mb-4">Platform Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={platformData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {platformData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            <Card>
              <h3 className="text-lg font-semibold mb-4">Platform Performance</h3>
              <div className="space-y-4">
                {platformData.map((platform, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: platform.color }}
                      ></div>
                      <span className="font-medium">{platform.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{platform.value}%</div>
                      <div className="text-sm text-text-secondary">of total views</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends">
          <Card>
            <h3 className="text-lg font-semibold mb-4">Clips Created Daily</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(value) => new Date(value).toLocaleDateString()}
                />
                <YAxis />
                <Tooltip 
                  labelFormatter={(value) => new Date(value).toLocaleDateString()}
                />
                <Bar dataKey="clips" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Top Performing Clips */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Top Performing Clips</h2>
          <Award className="h-6 w-6 text-primary" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-left">
                <th className="pb-3 font-medium">Rank</th>
                <th className="pb-3 font-medium">Title</th>
                <th className="pb-3 font-medium">Views</th>
                <th className="pb-3 font-medium">Engagement</th>
                <th className="pb-3 font-medium">Platform</th>
              </tr>
            </thead>
            <tbody>
              {topPerformingClips.map((clip, index) => (
                <tr key={index} className="border-b last:border-b-0">
                  <td className="py-3">
                    <div className="flex items-center">
                      <span className="text-lg font-bold text-primary">#{index + 1}</span>
                    </div>
                  </td>
                  <td className="py-3 font-medium">{clip.title}</td>
                  <td className="py-3">{clip.views.toLocaleString()}</td>
                  <td className="py-3">
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                      {clip.engagement}%
                    </div>
                  </td>
                  <td className="py-3">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                      {clip.platform}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}