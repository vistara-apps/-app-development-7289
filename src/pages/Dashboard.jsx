import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { 
  TrendingUp, 
  Video, 
  Users, 
  Clock,
  Play,
  Share2,
  BarChart3,
  Zap
} from 'lucide-react'

export const Dashboard = () => {
  const { user } = useAuth()
  const [isLive, setIsLive] = useState(false)
  const [recentClips, setRecentClips] = useState([])

  useEffect(() => {
    // Simulate loading recent clips
    const mockClips = [
      {
        clip_id: '1',
        title: 'Epic Clutch Moment',
        generated_at: '2024-01-15T10:30:00Z',
        views: 1250,
        platform: 'TikTok'
      },
      {
        clip_id: '2',
        title: 'Funny Chat Reaction',
        generated_at: '2024-01-15T09:15:00Z',
        views: 890,
        platform: 'YouTube Shorts'
      },
      {
        clip_id: '3',
        title: 'Insane Play',
        generated_at: '2024-01-14T20:45:00Z',
        views: 2100,
        platform: 'Twitter'
      }
    ]
    setRecentClips(mockClips)
  }, [])

  const stats = [
    {
      label: 'Total Clips',
      value: '24',
      icon: Video,
      color: 'text-blue-600'
    },
    {
      label: 'Total Views',
      value: '15.2K',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      label: 'Avg. Engagement',
      value: '8.4%',
      icon: Users,
      color: 'text-purple-600'
    },
    {
      label: 'Stream Time',
      value: '42h',
      icon: Clock,
      color: 'text-orange-600'
    }
  ]

  const handleToggleMonitoring = () => {
    setIsLive(!isLive)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-heading">Welcome back, {user.twitch_username}!</h1>
          <p className="text-text-secondary">Here's what's happening with your clips</p>
        </div>
        
        <Button 
          onClick={handleToggleMonitoring}
          className={isLive ? 'bg-red-500 hover:bg-red-600' : ''}
        >
          <Zap className="mr-2 h-4 w-4" />
          {isLive ? 'Stop Monitoring' : 'Start Monitoring'}
        </Button>
      </div>

      {/* Stream Status */}
      {isLive && (
        <Card className="border-green-200 bg-green-50">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <div>
              <h3 className="font-semibold text-green-800">Live Monitoring Active</h3>
              <p className="text-sm text-green-600">
                ClipSpark is watching your stream for exciting moments
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <div className="flex items-center">
                <div className={`p-2 rounded-lg bg-gray-100 ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-text-secondary">{stat.label}</p>
                  <p className="text-2xl font-semibold">{stat.value}</p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Recent Clips */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Recent Clips</h2>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>

          <div className="space-y-4">
            {recentClips.map((clip) => (
              <div key={clip.clip_id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg">
                <div className="w-16 h-12 bg-gray-200 rounded flex items-center justify-center">
                  <Play className="h-4 w-4 text-gray-400" />
                </div>
                
                <div className="flex-1">
                  <h4 className="font-medium">{clip.title}</h4>
                  <div className="flex items-center space-x-2 text-sm text-text-secondary">
                    <span>{new Date(clip.generated_at).toLocaleDateString()}</span>
                    <span>•</span>
                    <span>{clip.views} views</span>
                    <span>•</span>
                    <span>{clip.platform}</span>
                  </div>
                </div>
                
                <Button size="sm" variant="outline">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card>
          <h2 className="text-xl font-semibold mb-6">Quick Actions</h2>
          
          <div className="space-y-4">
            <Button className="w-full justify-start" variant="outline">
              <Video className="mr-3 h-5 w-5" />
              Create Manual Clip
            </Button>
            
            <Button className="w-full justify-start" variant="outline">
              <BarChart3 className="mr-3 h-5 w-5" />
              View Analytics
            </Button>
            
            <Button className="w-full justify-start" variant="outline">
              <Share2 className="mr-3 h-5 w-5" />
              Social Media Settings
            </Button>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-medium text-blue-800 mb-2">Pro Tip</h3>
            <p className="text-sm text-blue-600">
              Enable AI-powered moment detection in settings to catch even more exciting moments!
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}