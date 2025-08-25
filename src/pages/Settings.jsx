import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Select } from '../components/ui/Select'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs'
import { 
  User, 
  Bell, 
  Share2, 
  CreditCard,
  Shield,
  Zap,
  Settings as SettingsIcon,
  Save,
  ExternalLink
} from 'lucide-react'

export const Settings = () => {
  const { user } = useAuth()
  const [settings, setSettings] = useState({
    // Profile settings
    displayName: user?.twitch_username || '',
    email: 'user@example.com',
    
    // Clip settings
    autoClipEnabled: true,
    chatSpikeThreshold: 'medium',
    clipDuration: '15',
    maxClipsPerHour: '5',
    
    // AI settings
    aiAnalysisEnabled: user?.subscription_tier === 'pro',
    contentFilter: 'moderate',
    
    // Notification settings
    emailNotifications: true,
    clipCreatedNotification: true,
    weeklyReport: true,
    
    // Social settings
    tiktokConnected: false,
    youtubeConnected: false,
    twitterConnected: false,
    instagramConnected: false,
    autoShare: false,
  })

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  const handleSave = () => {
    // Save settings logic here
    console.log('Saving settings:', settings)
  }

  const socialPlatforms = [
    { name: 'TikTok', key: 'tiktokConnected', color: 'bg-black' },
    { name: 'YouTube', key: 'youtubeConnected', color: 'bg-red-600' },
    { name: 'Twitter', key: 'twitterConnected', color: 'bg-blue-500' },
    { name: 'Instagram', key: 'instagramConnected', color: 'bg-pink-600' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-heading">Settings</h1>
          <p className="text-text-secondary">Manage your ClipSpark preferences and integrations</p>
        </div>
        
        <Button onClick={handleSave}>
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">
            <User className="mr-2 h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="clips">
            <SettingsIcon className="mr-2 h-4 w-4" />
            Clips
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="mr-2 h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="social">
            <Share2 className="mr-2 h-4 w-4" />
            Social
          </TabsTrigger>
          <TabsTrigger value="billing">
            <CreditCard className="mr-2 h-4 w-4" />
            Billing
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <h2 className="text-xl font-semibold mb-6">Profile Settings</h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Display Name</label>
                  <Input
                    value={settings.displayName}
                    onChange={(e) => handleSettingChange('displayName', e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input
                    type="email"
                    value={settings.email}
                    onChange={(e) => handleSettingChange('email', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <h3 className="font-medium mb-4">Twitch Integration</h3>
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <div>
                      <div className="font-medium">Connected to Twitch</div>
                      <div className="text-sm text-text-secondary">@{user?.twitch_username}</div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Reconnect
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="clips">
          <div className="space-y-6">
            <Card>
              <h2 className="text-xl font-semibold mb-6">Automatic Clip Creation</h2>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Enable Auto-Clipping</div>
                    <div className="text-sm text-text-secondary">
                      Automatically create clips based on chat activity
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.autoClipEnabled}
                      onChange={(e) => handleSettingChange('autoClipEnabled', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Chat Spike Threshold</label>
                    <Select
                      value={settings.chatSpikeThreshold}
                      onChange={(e) => handleSettingChange('chatSpikeThreshold', e.target.value)}
                    >
                      <option value="low">Low (50% increase)</option>
                      <option value="medium">Medium (100% increase)</option>
                      <option value="high">High (200% increase)</option>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Default Clip Duration</label>
                    <Select
                      value={settings.clipDuration}
                      onChange={(e) => handleSettingChange('clipDuration', e.target.value)}
                    >
                      <option value="10">10 seconds</option>
                      <option value="15">15 seconds</option>
                      <option value="20">20 seconds</option>
                      <option value="30">30 seconds</option>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Max Clips Per Hour</label>
                  <Select
                    value={settings.maxClipsPerHour}
                    onChange={(e) => handleSettingChange('maxClipsPerHour', e.target.value)}
                  >
                    <option value="3">3 clips</option>
                    <option value="5">5 clips</option>
                    <option value="10">10 clips</option>
                    <option value="unlimited">Unlimited</option>
                  </Select>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">AI-Powered Analysis</h2>
                {user?.subscription_tier !== 'pro' && (
                  <Button size="sm">
                    <Zap className="mr-2 h-4 w-4" />
                    Upgrade to Pro
                  </Button>
                )}
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Enable AI Analysis</div>
                    <div className="text-sm text-text-secondary">
                      Use AI to identify exciting moments beyond chat spikes
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.aiAnalysisEnabled}
                      onChange={(e) => handleSettingChange('aiAnalysisEnabled', e.target.checked)}
                      disabled={user?.subscription_tier !== 'pro'}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 disabled:opacity-50"></div>
                  </label>
                </div>

                {settings.aiAnalysisEnabled && (
                  <div>
                    <label className="block text-sm font-medium mb-2">Content Filter</label>
                    <Select
                      value={settings.contentFilter}
                      onChange={(e) => handleSettingChange('contentFilter', e.target.value)}
                    >
                      <option value="strict">Strict (Family-friendly only)</option>
                      <option value="moderate">Moderate (Some mature content)</option>
                      <option value="relaxed">Relaxed (All content)</option>
                    </Select>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <h2 className="text-xl font-semibold mb-6">Notification Preferences</h2>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Email Notifications</div>
                  <div className="text-sm text-text-secondary">
                    Receive notifications via email
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.emailNotifications}
                    onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Clip Created</div>
                  <div className="text-sm text-text-secondary">
                    Get notified when a new clip is automatically created
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.clipCreatedNotification}
                    onChange={(e) => handleSettingChange('clipCreatedNotification', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Weekly Report</div>
                  <div className="text-sm text-text-secondary">
                    Receive a weekly summary of your clip performance
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.weeklyReport}
                    onChange={(e) => handleSettingChange('weeklyReport', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="social">
          <div className="space-y-6">
            <Card>
              <h2 className="text-xl font-semibold mb-6">Social Media Integrations</h2>
              
              <div className="space-y-4">
                {socialPlatforms.map((platform) => (
                  <div key={platform.key} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 ${platform.color} rounded-lg flex items-center justify-center text-white font-bold text-sm`}>
                        {platform.name[0]}
                      </div>
                      <div>
                        <div className="font-medium">{platform.name}</div>
                        <div className="text-sm text-text-secondary">
                          {settings[platform.key] ? 'Connected' : 'Not connected'}
                        </div>
                      </div>
                    </div>
                    <Button 
                      variant={settings[platform.key] ? 'destructive' : 'default'}
                      size="sm"
                    >
                      {settings[platform.key] ? 'Disconnect' : 'Connect'}
                      <ExternalLink className="ml-2 h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-semibold mb-6">Auto-Share Settings</h2>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Enable Auto-Share</div>
                    <div className="text-sm text-text-secondary">
                      Automatically share new clips to connected platforms
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.autoShare}
                      onChange={(e) => handleSettingChange('autoShare', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                {settings.autoShare && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="text-sm text-blue-800">
                      <strong>Note:</strong> Auto-share will only work for platforms you've connected above. 
                      Clips will be shared with optimized settings for each platform.
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="billing">
          <div className="space-y-6">
            <Card>
              <h2 className="text-xl font-semibold mb-6">Current Plan</h2>
              
              <div className="flex items-center justify-between p-6 bg-primary bg-opacity-10 rounded-lg">
                <div>
                  <div className="text-lg font-semibold capitalize">{user?.subscription_tier} Plan</div>
                  <div className="text-text-secondary">
                    {user?.subscription_tier === 'basic' ? '$5/month' : '$15/month'}
                  </div>
                </div>
                <Button>
                  {user?.subscription_tier === 'basic' ? 'Upgrade to Pro' : 'Manage Plan'}
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <h3 className="font-medium mb-3">Current Features</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <Shield className="h-4 w-4 text-green-600 mr-2" />
                      Chat spike detection
                    </li>
                    <li className="flex items-center">
                      <Shield className="h-4 w-4 text-green-600 mr-2" />
                      Basic social sharing
                    </li>
                    {user?.subscription_tier === 'pro' && (
                      <>
                        <li className="flex items-center">
                          <Shield className="h-4 w-4 text-green-600 mr-2" />
                          AI-powered analysis
                        </li>
                        <li className="flex items-center">
                          <Shield className="h-4 w-4 text-green-600 mr-2" />
                          Advanced analytics
                        </li>
                        <li className="flex items-center">
                          <Shield className="h-4 w-4 text-green-600 mr-2" />
                          Unlimited clips
                        </li>
                      </>
                    )}
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3">Billing Information</h3>
                  <div className="space-y-2 text-sm">
                    <div>Next billing date: January 15, 2024</div>
                    <div>Payment method: •••• 4242</div>
                    <Button variant="outline" size="sm" className="mt-2">
                      Update Payment Method
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-semibold mb-6">Usage This Month</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">24</div>
                  <div className="text-sm text-text-secondary">
                    Clips Created
                    {user?.subscription_tier === 'basic' && ' / 50 limit'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">15.2K</div>
                  <div className="text-sm text-text-secondary">Total Views</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">42</div>
                  <div className="text-sm text-text-secondary">Hours Monitored</div>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}