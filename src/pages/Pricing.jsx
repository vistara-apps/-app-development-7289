import React from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { 
  Zap, 
  Check, 
  ArrowLeft,
  TrendingUp,
  Share2,
  BarChart3,
  Bot,
  Clock,
  Users
} from 'lucide-react'

export const Pricing = () => {
  const plans = [
    {
      name: 'Basic',
      price: '$5',
      description: 'Perfect for casual streamers getting started',
      features: [
        'Chat spike detection',
        'Up to 50 clips/month',
        'Basic social sharing',
        'Email support',
        '7-day clip history',
        'Standard quality exports'
      ],
      limitations: [
        'No AI analysis',
        'Limited analytics',
        'Basic templates only'
      ]
    },
    {
      name: 'Pro',
      price: '$15',
      description: 'Advanced features for serious content creators',
      features: [
        'Everything in Basic',
        'AI-powered moment detection',
        'Unlimited clips',
        'Advanced analytics dashboard',
        'Priority support',
        'Custom clip templates',
        '30-day clip history',
        'HD quality exports',
        'Auto-sharing to multiple platforms',
        'Performance insights',
        'Custom branding'
      ],
      popular: true
    }
  ]

  const faqs = [
    {
      question: 'How does the chat spike detection work?',
      answer: 'Our system monitors your Twitch chat in real-time and identifies when message frequency increases significantly above the baseline. When a spike is detected, we automatically create a clip of that moment.'
    },
    {
      question: 'What platforms can I share clips to?',
      answer: 'ClipSpark supports TikTok, YouTube Shorts, Twitter, and Instagram. Pro users get access to advanced sharing features and automation.'
    },
    {
      question: 'Can I cancel my subscription anytime?',
      answer: 'Yes, you can cancel your subscription at any time. Your access will continue until the end of your current billing period.'
    },
    {
      question: 'Do you offer refunds?',
      answer: 'We offer a 14-day money-back guarantee for all new subscriptions. If you\'re not satisfied, contact our support team.'
    },
    {
      question: 'How accurate is the AI moment detection?',
      answer: 'Our AI system is trained on thousands of gaming highlights and achieves over 85% accuracy in identifying exciting moments, even when chat activity is low.'
    }
  ]

  const features = [
    {
      icon: TrendingUp,
      title: 'Smart Detection',
      description: 'Advanced algorithms identify the most engaging moments in your streams'
    },
    {
      icon: Bot,
      title: 'AI-Powered',
      description: 'Machine learning analyzes gameplay and reactions for perfect timing'
    },
    {
      icon: Share2,
      title: 'Multi-Platform',
      description: 'Share to TikTok, YouTube, Twitter, and Instagram with one click'
    },
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'Track performance and understand what content resonates with your audience'
    },
    {
      icon: Clock,
      title: 'Time-Saving',
      description: 'Automate your clip creation workflow and focus on what you do best'
    },
    {
      icon: Users,
      title: 'Audience-Driven',
      description: 'Let your viewers\' reactions guide which moments become clips'
    }
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b bg-surface">
        <div className="mx-auto max-w-5xl px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <ArrowLeft className="h-4 w-4" />
              <Zap className="h-6 w-6 text-primary" />
              <span className="text-heading text-primary">ClipSpark</span>
            </Link>
            <Link to="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h1 className="text-display mb-6">
            Simple, transparent pricing
          </h1>
          
          <p className="text-xl text-text-secondary mb-12 max-w-2xl mx-auto">
            Choose the plan that fits your streaming needs. Start creating engaging clips 
            that grow your audience and boost your content.
          </p>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? 'border-2 border-primary' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold text-primary mb-2">
                    {plan.price}
                    <span className="text-lg text-text-secondary">/month</span>
                  </div>
                  <p className="text-text-secondary">{plan.description}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {plan.limitations && (
                  <div className="mb-8">
                    <h4 className="text-sm font-medium text-text-secondary mb-3">Not included:</h4>
                    <ul className="space-y-2">
                      {plan.limitations.map((limitation, limitIndex) => (
                        <li key={limitIndex} className="flex items-center text-sm text-text-secondary">
                          <div className="w-4 h-4 mr-3 flex-shrink-0 flex items-center justify-center">
                            <div className="w-1 h-1 bg-text-secondary rounded-full"></div>
                          </div>
                          {limitation}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <Button 
                  className="w-full" 
                  variant={plan.popular ? 'default' : 'outline'}
                  size="lg"
                >
                  Get Started with {plan.name}
                </Button>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-text-secondary mb-4">
              All plans include a 14-day free trial. No credit card required.
            </p>
            <p className="text-sm text-text-secondary">
              Need a custom plan for your team or organization? 
              <a href="#" className="text-primary hover:underline ml-1">Contact us</a>
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-surface">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-heading mb-4">Everything you need to succeed</h2>
            <p className="text-text-secondary">
              Powerful features designed specifically for content creators
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="text-center">
                  <Icon className="h-10 w-10 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-text-secondary text-sm">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-heading mb-4">Frequently Asked Questions</h2>
            <p className="text-text-secondary">
              Have questions? We've got answers.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <h3 className="font-semibold mb-3">{faq.question}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{faq.answer}</p>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-text-secondary mb-4">
              Still have questions?
            </p>
            <Button variant="outline">Contact Support</Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to automate your clip creation?
          </h2>
          <p className="text-xl opacity-90 mb-8">
            Join thousands of streamers who are already growing their audience with ClipSpark.
          </p>
          <Link to="/">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
              Start Your Free Trial
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 bg-surface">
        <div className="mx-auto max-w-5xl px-4 text-center text-text-secondary">
          <p>&copy; 2024 ClipSpark. Built for streamers, by streamers.</p>
        </div>
      </footer>
    </div>
  )
}