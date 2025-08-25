import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card } from '../components/ui/Card'
import { 
  Zap, 
  TrendingUp, 
  Share2, 
  BarChart3,
  Play,
  Check,
  ArrowRight
} from 'lucide-react'

export const LandingPage = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [twitchUsername, setTwitchUsername] = useState('')
  const [loading, setLoading] = useState(false)

  const handleConnect = async (e) => {
    e.preventDefault()
    if (!twitchUsername.trim()) return

    setLoading(true)
    try {
      await login(twitchUsername)
      navigate('/dashboard')
    } catch (error) {
      console.error('Login failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const features = [
    {
      icon: TrendingUp,
      title: 'Chat Spike Detection',
      description: 'Automatically creates clips when your chat activity spikes, capturing the most engaging moments.'
    },
    {
      icon: Zap,
      title: 'AI-Powered Analysis',
      description: 'Advanced AI identifies exciting moments beyond chat spikes, ensuring high-quality clip selection.'
    },
    {
      icon: Share2,
      title: 'Social Integration',
      description: 'Seamlessly share clips to TikTok, YouTube Shorts, Twitter, and other platforms with one click.'
    },
    {
      icon: BarChart3,
      title: 'Performance Analytics',
      description: 'Track which clips perform best and understand what resonates with your audience.'
    }
  ]

  const pricingTiers = [
    {
      name: 'Basic',
      price: '$5',
      features: [
        'Chat spike detection',
        'Up to 50 clips/month',
        'Basic social sharing',
        'Email support'
      ]
    },
    {
      name: 'Pro',
      price: '$15',
      features: [
        'Everything in Basic',
        'AI-powered moment detection',
        'Unlimited clips',
        'Advanced analytics',
        'Priority support',
        'Custom clip templates'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b bg-surface">
        <div className="mx-auto max-w-5xl px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Zap className="h-6 w-6 text-primary" />
              <span className="text-heading text-primary">ClipSpark</span>
            </div>
            <Link to="/pricing">
              <Button variant="outline">Pricing</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h1 className="text-display mb-6">
            Automated Twitch clip creation,{' '}
            <span className="text-primary">powered by your chat</span>
          </h1>
          
          <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            Never miss a highlight again. ClipSpark automatically captures your best moments 
            when your audience gets excited, making it easy to share engaging content.
          </p>

          <Card className="max-w-md mx-auto">
            <form onSubmit={handleConnect} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Connect your Twitch account to get started
                </label>
                <Input
                  placeholder="Your Twitch username"
                  value={twitchUsername}
                  onChange={(e) => setTwitchUsername(e.target.value)}
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full" 
                disabled={loading}
              >
                {loading ? 'Connecting...' : 'Connect Twitch'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-heading mb-4">Everything you need to capture highlights</h2>
            <p className="text-text-secondary">
              Powerful automation meets intelligent analysis to create the perfect clips
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="text-center">
                  <Icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-text-secondary">{feature.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-heading mb-4">See ClipSpark in action</h2>
            <p className="text-text-secondary">
              Watch how ClipSpark automatically creates clips from your streams
            </p>
          </div>

          <Card className="max-w-3xl mx-auto">
            <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Play className="h-16 w-16 text-primary mx-auto mb-4" />
                <p className="text-text-secondary">Demo video coming soon</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-surface">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-heading mb-4">Simple, transparent pricing</h2>
            <p className="text-text-secondary">
              Choose the plan that fits your streaming needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <Card key={index} className={index === 1 ? 'border-2 border-primary' : ''}>
                {index === 1 && (
                  <div className="text-center mb-4">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold mb-2">{tier.name}</h3>
                  <div className="text-3xl font-bold text-primary">
                    {tier.price}
                    <span className="text-base text-text-secondary">/month</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="h-4 w-4 text-accent mr-3" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className="w-full" 
                  variant={index === 1 ? 'default' : 'outline'}
                >
                  Get Started
                </Button>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/pricing" className="text-primary hover:underline">
              View detailed pricing →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-5xl px-4 text-center text-text-secondary">
          <p>&copy; 2024 ClipSpark. Built for streamers, by streamers.</p>
        </div>
      </footer>
    </div>
  )
}