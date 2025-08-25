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
  Zap,
  AlertCircle
} from 'lucide-react'
import { LoadingSkeleton, StatSkeleton } from '../components/ui/LoadingSkeleton'
import { ButtonSpinner } from '../components/ui/Spinner'

export const Dashboard = () => {
  const { user } = useAuth()
  const [isLive, setIsLive] = useState(false)
  const [recentClips, setRecentClips] = useState([])
  const [loading, setLoading] = useState(true)
  const [monitoringLoading, setMonitoringLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Simulate loading recent clips
    setLoading(true)
    setError(null)
    
    const loadData = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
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
      } catch (err) {
        console.error('Error loading clips:', err)
        setError('Failed to load recent clips. Please try again.')
      } finally {
        setLoading(false)
      }
    }
    
    loadData()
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

  const handleToggleMonitoring = async () => {
    setMonitoringLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800))
      setIsLive(!isLive)
    } catch (err) {
      console.error('Error toggling monitoring:', err)
    } finally {
      setMonitoringLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-heading">Welcome back, {user.twitch_username}!</h1>
          <p className="text-text-secondary">Here's what's happening with your clips</p>
        </div>
        
        <Button 
          onClick={handleToggleMonitoring}
          className={isLive ? 'bg-red-500 hover:bg-red-600 focus-visible:bg-red-700' : ''}
          disabled={monitoringLoading}
          aria-live="polite"
        >
          {monitoringLoading ? (
            <>
              <ButtonSpinner aria-label="Updating monitoring status" />
              {isLive ? 'Stopping...' : 'Starting...'}
            </>
          ) : (
            <>
              <Zap className="mr-2 h-4 w-4" aria-hidden="true" />
              {isLive ? 'Stop Monitoring' : 'Start Monitoring'}
            </>
          )}
        </Button>
      </div>

      {/* Stream Status */}
      {isLive && (
        <Card className="border-green-200 bg-green-50">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" aria-hidden="true"></div>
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
              <Card key={index}>
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg bg-gray-100 ${stat.color}`} aria-hidden="true">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-text-secondary">{stat.label}</p>
                    <p className="text-2xl font-semibold">{stat.value}</p>
                  </div>
                </div>
              </Card>
            )
          })
        )}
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

          {error && (
            <div className="p-4 mb-4 bg-red-50 text-red-800 rounded-lg flex items-center">
              <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0" aria-hidden="true" />
              <p>{error}</p>
            </div>
          )}

          <div className="space-y-4" aria-live="polite">
            {loading ? (
              // Loading skeletons for clips
              Array.from({ length: 3 }).map((_, index) => (
                <div key={`skeleton-${index}`} className="flex items-center space-x-4 p-3">
                  <LoadingSkeleton className="w-16 h-12 rounded" />
                  <div className="flex-1 space-y-2">
                    <LoadingSkeleton className="w-3/4 h-4" />
                    <LoadingSkeleton className="w-1/2 h-3" />
                  </div>
                  <LoadingSkeleton className="w-8 h-8 rounded-md" />
                </div>
              ))
            ) : recentClips.length > 0 ? (
              // Actual clips
              recentClips.map((clip) => (
                <div 
                  key={clip.clip_id} 
                  className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className="w-16 h-12 bg-gray-200 rounded flex items-center justify-center" aria-hidden="true">
                    <Play className="h-4 w-4 text-gray-400" />
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-medium">{clip.title}</h4>
                    <div className="flex flex-wrap items-center gap-x-2 text-sm text-text-secondary">
                      <span>{new Date(clip.generated_at).toLocaleDateString()}</span>
                      <span aria-hidden="true">•</span>
                      <span>{clip.views} views</span>
                      <span aria-hidden="true">•</span>
                      <span>{clip.platform}</span>
                    </div>
                  </div>
                  
                  <Button 
                    size="sm" 
                    variant="outline"
                    aria-label={`Share ${clip.title}`}
                  >
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              ))
            ) : (
              // Empty state
              <div className="text-center py-8">
                <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" aria-hidden="true" />
                <p className="text-text-secondary">No clips available yet</p>
              </div>
            )}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card>
          <h2 className="text-xl font-semibold mb-6">Quick Actions</h2>
          
          <div className="space-y-4">
            <Button className="w-full justify-start" variant="outline">
              <Video className="mr-3 h-5 w-5" aria-hidden="true" />
              Create Manual Clip
            </Button>
            
            <Button className="w-full justify-start" variant="outline">
              <BarChart3 className="mr-3 h-5 w-5" aria-hidden="true" />
              View Analytics
            </Button>
            
            <Button className="w-full justify-start" variant="outline">
              <Share2 className="mr-3 h-5 w-5" aria-hidden="true" />
              Social Media Settings
            </Button>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg" role="status">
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
