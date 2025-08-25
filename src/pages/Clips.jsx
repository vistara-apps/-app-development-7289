import React, { useState, useEffect } from 'react'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Select } from '../components/ui/Select'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs'
import { 
  Play, 
  Download, 
  Share2, 
  Search, 
  MoreVertical,
  TrendingUp,
  Calendar,
  Eye,
  Video,
  Filter,
  AlertCircle,
  X
} from 'lucide-react'
import { LoadingSkeleton, CardSkeleton } from '../components/ui/LoadingSkeleton'
import { ButtonSpinner } from '../components/ui/Spinner'

export const Clips = () => {
  const [clips, setClips] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('recent')
  const [filterBy, setFilterBy] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    // Simulate loading clips data
    setLoading(true)
    setError(null)
    
    const loadData = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1200))
        
        // Mock clips data
        const mockClips = [
      {
        clip_id: '1',
        title: 'Epic Clutch Moment',
        thumbnail: '/api/placeholder/320/180',
        duration: '0:15',
        generated_at: '2024-01-15T10:30:00Z',
        views: 1250,
        engagement_rate: 8.4,
        platforms: ['TikTok', 'YouTube'],
        status: 'published',
        chat_spike_intensity: 'high'
      },
      {
        clip_id: '2',
        title: 'Funny Chat Reaction',
        thumbnail: '/api/placeholder/320/180',
        duration: '0:22',
        generated_at: '2024-01-15T09:15:00Z',
        views: 890,
        engagement_rate: 6.2,
        platforms: ['Twitter'],
        status: 'published',
        chat_spike_intensity: 'medium'
      },
      {
        clip_id: '3',
        title: 'Insane Play',
        thumbnail: '/api/placeholder/320/180',
        duration: '0:18',
        generated_at: '2024-01-14T20:45:00Z',
        views: 2100,
        engagement_rate: 12.1,
        platforms: ['TikTok', 'YouTube', 'Twitter'],
        status: 'published',
        chat_spike_intensity: 'high'
      },
      {
        clip_id: '4',
        title: 'Close Call',
        thumbnail: '/api/placeholder/320/180',
        duration: '0:12',
        generated_at: '2024-01-14T18:20:00Z',
        views: 0,
        engagement_rate: 0,
        platforms: [],
        status: 'draft',
        chat_spike_intensity: 'low'
      }
    ]
        setClips(mockClips)
      } catch (err) {
        console.error('Error loading clips:', err)
        setError('Failed to load clips. Please try again.')
      } finally {
        setLoading(false)
      }
    }
    
    loadData()
  }, [])

  const filteredClips = clips.filter(clip => {
    const matchesSearch = clip.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterBy === 'all' || clip.status === filterBy
    return matchesSearch && matchesFilter
  })

  const sortedClips = [...filteredClips].sort((a, b) => {
    switch (sortBy) {
      case 'views':
        return b.views - a.views
      case 'engagement':
        return b.engagement_rate - a.engagement_rate
      case 'recent':
      default:
        return new Date(b.generated_at) - new Date(a.generated_at)
    }
  })

  const getIntensityColor = (intensity) => {
    switch (intensity) {
      case 'high': return 'text-red-600 bg-red-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'low': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-heading">Your Clips</h1>
          <p className="text-text-secondary">Manage and share your automatically generated clips</p>
        </div>
        
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            className="sm:hidden"
            onClick={() => setShowFilters(!showFilters)}
            aria-expanded={showFilters}
            aria-controls="filters-panel"
          >
            {showFilters ? (
              <>
                <X className="h-4 w-4 mr-2" aria-hidden="true" />
                Hide Filters
              </>
            ) : (
              <>
                <Filter className="h-4 w-4 mr-2" aria-hidden="true" />
                Filters
              </>
            )}
          </Button>
          
          <Button>
            Create Manual Clip
          </Button>
        </div>
      </div>

      {/* Error message */}
      {error && (
        <div className="p-4 bg-red-50 text-red-800 rounded-lg flex items-center">
          <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0" aria-hidden="true" />
          <p>{error}</p>
        </div>
      )}

      {/* Filters and Search */}
      <Card id="filters-panel" className={showFilters ? 'block' : 'block sm:block hidden'}>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" aria-hidden="true" />
              <Input
                placeholder="Search clips..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                aria-label="Search clips"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-1 md:grid-cols-2 gap-4 sm:w-auto w-full">
            <Select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort clips by"
            >
              <option value="recent">Most Recent</option>
              <option value="views">Most Views</option>
              <option value="engagement">Best Engagement</option>
            </Select>
            
            <Select 
              value={filterBy} 
              onChange={(e) => setFilterBy(e.target.value)}
              aria-label="Filter clips by status"
            >
              <option value="all">All Clips</option>
              <option value="published">Published</option>
              <option value="draft">Drafts</option>
            </Select>
          </div>
        </div>
      </Card>

      {/* Clips Tabs */}
      <Tabs defaultValue="grid" id="view-tabs">
        <TabsList>
          <TabsTrigger value="grid">Grid View</TabsTrigger>
          <TabsTrigger value="list">List View</TabsTrigger>
        </TabsList>

        <TabsContent value="grid">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, index) => (
                <CardSkeleton key={`skeleton-${index}`} />
              ))}
            </div>
          ) : sortedClips.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedClips.map((clip) => (
              <Card key={clip.clip_id} className="overflow-hidden">
                <div className="relative">
                  <div className="aspect-video bg-gray-200 flex items-center justify-center">
                    <Play className="h-8 w-8 text-gray-400" aria-hidden="true" />
                  </div>
                  
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                    {clip.duration}
                  </div>
                  
                  <div className={`absolute top-2 left-2 text-xs px-2 py-1 rounded ${getIntensityColor(clip.chat_spike_intensity)}`}>
                    {clip.chat_spike_intensity} spike
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-medium mb-2 line-clamp-1">{clip.title}</h3>
                  
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-text-secondary mb-3">
                    <div className="flex items-center">
                      <Eye className="h-3 w-3 mr-1" aria-hidden="true" />
                      <span>{clip.views.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center">
                      <TrendingUp className="h-3 w-3 mr-1" aria-hidden="true" />
                      <span>{clip.engagement_rate}%</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" aria-hidden="true" />
                      <span>{new Date(clip.generated_at).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1">
                      {clip.platforms.map((platform) => (
                        <span key={platform} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {platform}
                        </span>
                      ))}
                      {clip.platforms.length === 0 && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          Not shared
                        </span>
                      )}
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        aria-label={`Download ${clip.title}`}
                      >
                        <Download className="h-3 w-3" aria-hidden="true" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        aria-label={`Share ${clip.title}`}
                      >
                        <Share2 className="h-3 w-3" aria-hidden="true" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        aria-label={`More options for ${clip.title}`}
                      >
                        <MoreVertical className="h-3 w-3" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" aria-hidden="true" />
              <h3 className="text-lg font-medium mb-2">No clips found</h3>
              <p className="text-text-secondary mb-4">
                {searchTerm || filterBy !== 'all' 
                  ? 'Try adjusting your search or filters' 
                  : 'Start streaming to automatically generate clips'
                }
              </p>
              <Button>Start Monitoring Stream</Button>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="list">
          {loading ? (
            <Card className="p-4">
              <div className="space-y-6">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div key={`skeleton-${index}`} className="animate-pulse">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-12 bg-gray-200 rounded"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ) : sortedClips.length > 0 ? (
            <Card>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b text-left">
                      <th className="pb-3 font-medium">Title</th>
                      <th className="pb-3 font-medium hidden md:table-cell">Duration</th>
                      <th className="pb-3 font-medium hidden sm:table-cell">Views</th>
                      <th className="pb-3 font-medium hidden lg:table-cell">Engagement</th>
                      <th className="pb-3 font-medium hidden md:table-cell">Platforms</th>
                      <th className="pb-3 font-medium hidden sm:table-cell">Created</th>
                      <th className="pb-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedClips.map((clip) => (
                      <tr key={clip.clip_id} className="border-b last:border-b-0 hover:bg-gray-50">
                        <td className="py-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-16 h-12 bg-gray-200 rounded flex items-center justify-center" aria-hidden="true">
                              <Play className="h-4 w-4 text-gray-400" />
                            </div>
                            <div>
                              <div className="font-medium line-clamp-1">{clip.title}</div>
                              <div className={`text-xs px-2 py-1 rounded inline-block ${getIntensityColor(clip.chat_spike_intensity)}`}>
                                {clip.chat_spike_intensity}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 text-text-secondary hidden md:table-cell">{clip.duration}</td>
                        <td className="py-3 hidden sm:table-cell">{clip.views.toLocaleString()}</td>
                        <td className="py-3 hidden lg:table-cell">{clip.engagement_rate}%</td>
                        <td className="py-3 hidden md:table-cell">
                          <div className="flex flex-wrap gap-1">
                            {clip.platforms.slice(0, 2).map((platform) => (
                              <span key={platform} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                {platform}
                              </span>
                            ))}
                            {clip.platforms.length > 2 && (
                              <span className="text-xs text-text-secondary">
                                +{clip.platforms.length - 2}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3 text-text-secondary hidden sm:table-cell">
                          {new Date(clip.generated_at).toLocaleDateString()}
                        </td>
                        <td className="py-3">
                          <div className="flex space-x-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              aria-label={`Share ${clip.title}`}
                            >
                              <Share2 className="h-3 w-3" aria-hidden="true" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              aria-label={`More options for ${clip.title}`}
                            >
                              <MoreVertical className="h-3 w-3" aria-hidden="true" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          ) : (
            <Card className="text-center py-12">
              <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" aria-hidden="true" />
              <h3 className="text-lg font-medium mb-2">No clips found</h3>
              <p className="text-text-secondary mb-4">
                {searchTerm || filterBy !== 'all' 
                  ? 'Try adjusting your search or filters' 
                  : 'Start streaming to automatically generate clips'
                }
              </p>
              <Button>Start Monitoring Stream</Button>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
