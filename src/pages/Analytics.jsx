import React, { useState, useEffect } from 'react'
import { Card } from '../components/ui/Card'
import { Select } from '../components/ui/Select'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs'
import { Button } from '../components/ui/Button'
import { Tooltip } from '../components/ui/Tooltip'
import { ErrorMessage } from '../components/ui/ErrorMessage'
import { LoadingSkeleton, StatSkeleton } from '../components/ui/LoadingSkeleton'
import { 
  BarChart3, 
  TrendingUp, 
  Eye, 
  Share2, 
  Award,
  Info,
  Download,
  Calendar,
  Users,
  Clock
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
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    // Simulate loading data
    setLoading(true)
    setError(null)
    
    const loadData = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))
        // Data is already defined in the component
        setLoading(false)
      } catch (err) {
        console.error('Error loading analytics data:', err)
        setError('Failed to load analytics data. Please try again.')
        setLoading(false)
      }
    }
    
    loadData()
  }, [timeframe])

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-heading">Analytics</h1>
          <p className="text-text-secondary">Track your clip performance and audience engagement</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Select 
            value={timeframe} 
            onChange={(e) => setTimeframe(e.target.value)}
            aria-label="Select time period"
            disabled={loading}
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </Select>
          
          <Tooltip content="Download analytics data">
            <Button 
              variant="outline" 
              size="sm"
              aria-label="Download analytics data"
              disabled={loading}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Tooltip>
        </div>
      </div>

      {/* Error message */}
      {error && (
        <ErrorMessage className="mb-6">
          {error}
        </ErrorMessage>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          // Loading skeletons for stats
          Array.from({ length: 4 }).map((_, index) => (
            <Card key={`skeleton-${index}`}>
              <StatSkeleton />
            </Card>
          ))
        ) : (
          // Actual stats
          stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="transition-all duration-200 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-secondary">{stat.label}</p>
                    <p className="text-2xl font-semibold">{stat.value}</p>
                    <p className={`text-sm flex items-center ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                      <TrendingUp className={`h-3 w-3 mr-1 ${stat.changeType === 'positive' ? '' : 'rotate-180'}`} aria-hidden="true" />
                      {stat.change} vs last period
                    </p>
                  </div>
                  <div className="p-2 rounded-lg bg-primary bg-opacity-10">
                    <Icon className="h-8 w-8 text-primary" aria-hidden="true" />
                  </div>
                </div>
              </Card>
            )
          })
        )}
      </div>

      {/* Charts */}
      <Tabs defaultValue="performance" id="analytics-tabs">
        <TabsList>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="platforms">Platforms</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="performance">
          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-4">
                <LoadingSkeleton className="w-1/3 h-6 mb-6" />
                <LoadingSkeleton className="w-full h-[300px]" />
              </Card>
              <Card className="p-4">
                <LoadingSkeleton className="w-1/3 h-6 mb-6" />
                <LoadingSkeleton className="w-full h-[300px]" />
              </Card>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Views Over Time</h3>
                  <Tooltip content="Total views across all platforms">
                    <div className="cursor-help">
                      <Info className="h-4 w-4 text-text-secondary" aria-hidden="true" />
                    </div>
                  </Tooltip>
                </div>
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
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Engagement Rate</h3>
                  <Tooltip content="Likes, comments, and shares as a percentage of views">
                    <div className="cursor-help">
                      <Info className="h-4 w-4 text-text-secondary" aria-hidden="true" />
                    </div>
                  </Tooltip>
                </div>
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
          )}
        </TabsContent>

        <TabsContent value="platforms">
          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-4">
                <LoadingSkeleton className="w-1/3 h-6 mb-6" />
                <LoadingSkeleton className="w-full h-[300px]" />
              </Card>
              <Card className="p-4">
                <LoadingSkeleton className="w-1/3 h-6 mb-6" />
                <div className="space-y-4">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <LoadingSkeleton className="w-4 h-4 rounded-full" />
                        <LoadingSkeleton className="w-20 h-4" />
                      </div>
                      <div>
                        <LoadingSkeleton className="w-12 h-4" />
                        <LoadingSkeleton className="w-24 h-3 mt-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Platform Distribution</h3>
                  <Tooltip content="Percentage of total views by platform">
                    <div className="cursor-help">
                      <Info className="h-4 w-4 text-text-secondary" aria-hidden="true" />
                    </div>
                  </Tooltip>
                </div>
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
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Platform Performance</h3>
                  <Button 
                    variant="outline" 
                    size="sm"
                    aria-label="Download platform data"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
                <div className="space-y-4">
                  {platformData.map((platform, index) => (
                    <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-md transition-colors">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: platform.color }}
                          aria-hidden="true"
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
              
              <div className="lg:col-span-2">
                <ErrorMessage variant="info" title="Platform Insights">
                  <p>TikTok is currently your best performing platform with the highest engagement rate. 
                  Consider focusing more content there or adapting your YouTube content to match what's working on TikTok.</p>
                </ErrorMessage>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="trends">
          {loading ? (
            <Card className="p-4">
              <LoadingSkeleton className="w-1/3 h-6 mb-6" />
              <LoadingSkeleton className="w-full h-[300px]" />
            </Card>
          ) : (
            <div className="space-y-6">
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Clips Created Daily</h3>
                  <Tooltip content="Number of clips generated each day">
                    <div className="cursor-help">
                      <Info className="h-4 w-4 text-text-secondary" aria-hidden="true" />
                    </div>
                  </Tooltip>
                </div>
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
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-4 flex items-center space-x-4">
                  <div className="p-3 rounded-full bg-blue-100">
                    <Calendar className="h-6 w-6 text-blue-600" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary">Best Day</p>
                    <p className="text-xl font-semibold">Thursday</p>
                    <p className="text-xs text-text-secondary">for clip generation</p>
                  </div>
                </Card>
                
                <Card className="p-4 flex items-center space-x-4">
                  <div className="p-3 rounded-full bg-purple-100">
                    <Users className="h-6 w-6 text-purple-600" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary">Audience Peak</p>
                    <p className="text-xl font-semibold">8-10 PM</p>
                    <p className="text-xs text-text-secondary">highest engagement</p>
                  </div>
                </Card>
                
                <Card className="p-4 flex items-center space-x-4">
                  <div className="p-3 rounded-full bg-green-100">
                    <Clock className="h-6 w-6 text-green-600" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary">Avg. Clip Length</p>
                    <p className="text-xl font-semibold">18 sec</p>
                    <p className="text-xs text-text-secondary">optimal duration</p>
                  </div>
                </Card>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Top Performing Clips */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Top Performing Clips</h2>
          <div className="flex items-center gap-2">
            <Tooltip content="Download top clips data">
              <Button 
                variant="outline" 
                size="sm"
                aria-label="Download top clips data"
                disabled={loading}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Tooltip>
            <Award className="h-6 w-6 text-primary" aria-hidden="true" />
          </div>
        </div>

        {loading ? (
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
                {Array.from({ length: 3 }).map((_, index) => (
                  <tr key={index} className="border-b last:border-b-0">
                    <td className="py-3"><LoadingSkeleton className="w-6 h-6 rounded" /></td>
                    <td className="py-3"><LoadingSkeleton className="w-40 h-4" /></td>
                    <td className="py-3"><LoadingSkeleton className="w-16 h-4" /></td>
                    <td className="py-3"><LoadingSkeleton className="w-20 h-4" /></td>
                    <td className="py-3"><LoadingSkeleton className="w-24 h-6 rounded" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-3 font-medium">Rank</th>
                  <th className="pb-3 font-medium">Title</th>
                  <th className="pb-3 font-medium hidden sm:table-cell">Views</th>
                  <th className="pb-3 font-medium hidden md:table-cell">Engagement</th>
                  <th className="pb-3 font-medium">Platform</th>
                </tr>
              </thead>
              <tbody>
                {topPerformingClips.map((clip, index) => (
                  <tr key={index} className="border-b last:border-b-0 hover:bg-gray-50 transition-colors">
                    <td className="py-3">
                      <div className="flex items-center">
                        <span className="text-lg font-bold text-primary">#{index + 1}</span>
                      </div>
                    </td>
                    <td className="py-3 font-medium max-w-[200px] truncate">{clip.title}</td>
                    <td className="py-3 hidden sm:table-cell">{clip.views.toLocaleString()}</td>
                    <td className="py-3 hidden md:table-cell">
                      <div className="flex items-center">
                        <TrendingUp className="h-4 w-4 text-green-600 mr-1" aria-hidden="true" />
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
        )}
      </Card>
      
      <div className="text-center text-sm text-text-secondary mt-8">
        <p>Data last updated: {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}</p>
      </div>
    </div>
  )
}
