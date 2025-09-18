'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { HelpCircle, MessageCircle, Phone, Mail, Search, BookOpen, Users, Shield } from 'lucide-react'
import Link from 'next/link'

export default function HelpPage() {
  const faqs = [
    {
      category: 'Getting Started',
      questions: [
        {
          question: 'How do I create an account?',
          answer: 'Click the "Sign Up" button on our homepage and fill out the registration form with your information. You can choose to create a customer account or a funeral home staff account.'
        },
        {
          question: 'What types of accounts are available?',
          answer: 'We offer three types of accounts: Customer accounts for families arranging services, Staff accounts for funeral home employees, and Admin accounts for funeral home managers.'
        },
        {
          question: 'How do I reset my password?',
          answer: 'Click "Forgot Password" on the sign-in page and enter your email address. We\'ll send you a link to reset your password.'
        }
      ]
    },
    {
      category: 'Arrangements',
      questions: [
        {
          question: 'How do I create a funeral arrangement?',
          answer: 'Log into your customer account and click "New Arrangement" from your dashboard. Follow the step-by-step process to provide information about your loved one and service preferences.'
        },
        {
          question: 'Can I modify an arrangement after it\'s created?',
          answer: 'Yes, you can modify arrangements that are still in "Pending" status. Once they\'re confirmed or in progress, changes may require contacting our staff directly.'
        },
        {
          question: 'What information do I need to provide?',
          answer: 'You\'ll need basic information about your loved one (name, dates, etc.), service preferences, family contact information, and any special requests or requirements.'
        }
      ]
    },
    {
      category: 'Payments',
      questions: [
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept all major credit cards (Visa, MasterCard, American Express), bank transfers, and checks. We also offer flexible payment plans for larger amounts.'
        },
        {
          question: 'Can I set up a payment plan?',
          answer: 'Yes, we offer flexible payment plans for arrangements. Contact your funeral director to discuss payment options that work for your family.'
        },
        {
          question: 'When is payment due?',
          answer: 'Payment terms vary by arrangement. Some services require payment in advance, while others can be paid after the service. Your funeral director will explain the payment schedule.'
        }
      ]
    },
    {
      category: 'Memorial Pages',
      questions: [
        {
          question: 'What is a memorial page?',
          answer: 'A memorial page is a beautiful online tribute where family and friends can share memories, photos, and condolences. It serves as a lasting digital memorial for your loved one.'
        },
        {
          question: 'Can I control who sees the memorial page?',
          answer: 'Yes, you can set memorial pages to be private (family only), shared with extended family and friends, or public for anyone with the link.'
        },
        {
          question: 'How do I add photos to a memorial page?',
          answer: 'You can upload photos through the memorial page editor. We support common image formats and can help you organize photos into galleries or slideshows.'
        }
      ]
    }
  ]

  const supportOptions = [
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Call us for immediate assistance',
      contact: '(555) 123-4567',
      hours: '24/7 Emergency Support',
      action: 'Call Now'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us an email anytime',
      contact: 'support@atpeace.com',
      hours: 'Response within 24 hours',
      action: 'Send Email'
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with us in real-time',
      contact: 'Available during business hours',
      hours: 'Mon-Fri 8AM-6PM',
      action: 'Start Chat'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <Link href="/" className="flex items-center">
              <HelpCircle className="h-8 w-8 text-primary-600 mr-2" />
              <span className="text-2xl font-bold text-primary-900">AtPeace</span>
            </Link>
            <div className="flex space-x-4">
              <Link href="/auth/signin">
                <Button variant="outline">Sign In</Button>
              </Link>
              <Link href="/auth/signup">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Help & Support</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            We're here to help you through this difficult time. Find answers to common questions or contact us directly for personalized assistance.
          </p>
          
          {/* Search */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search help articles..."
                className="pl-10 pr-4 py-3 text-lg"
              />
            </div>
          </div>
        </div>

        {/* Support Options */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {supportOptions.map((option, index) => {
            const Icon = option.icon
            return (
              <Card key={index} className="text-center">
                <CardHeader>
                  <Icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                  <CardTitle>{option.title}</CardTitle>
                  <CardDescription>{option.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-semibold text-gray-900 mb-2">{option.contact}</p>
                  <p className="text-sm text-gray-600 mb-4">{option.hours}</p>
                  <Button className="w-full">{option.action}</Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* FAQ Sections */}
        <div className="space-y-8">
          {faqs.map((category, categoryIndex) => (
            <Card key={categoryIndex}>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-2" />
                  {category.category}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {category.questions.map((faq, faqIndex) => (
                    <div key={faqIndex} className="border-b border-gray-200 pb-4 last:border-b-0">
                      <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Resources */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Community Support
              </CardTitle>
              <CardDescription>
                Connect with others who understand your journey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium mb-2">Grief Support Groups</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Join our online support groups where you can share experiences and find comfort with others who are going through similar situations.
                  </p>
                  <Button variant="outline">Find Support Groups</Button>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Memorial Stories</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Read inspiring stories from families who have used our services and find comfort in shared experiences.
                  </p>
                  <Button variant="outline">Read Stories</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Privacy & Security
              </CardTitle>
              <CardDescription>
                Your information is safe and secure with us
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium mb-2">Data Protection</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    We use industry-standard encryption and security measures to protect your personal information and arrangement details.
                  </p>
                  <Button variant="outline">Privacy Policy</Button>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Secure Payments</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    All payment processing is handled securely through Stripe, ensuring your financial information is protected.
                  </p>
                  <Button variant="outline">Security Info</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Still Need Help?</CardTitle>
            <CardDescription>
              Can't find what you're looking for? Send us a message and we'll get back to you as soon as possible.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Your Name</Label>
                  <Input id="name" placeholder="John Doe" />
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="How can we help?" />
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-vertical"
                  placeholder="Please describe your question or issue..."
                />
              </div>
              <Button type="submit">Send Message</Button>
            </form>
          </CardContent>
        </Card>

        {/* Emergency Contact */}
        <Card className="mt-8 border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-800">Emergency Support</CardTitle>
            <CardDescription className="text-red-700">
              For urgent matters or after-hours emergencies
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold text-red-900">24/7 Emergency Line</p>
                <p className="text-red-700">(555) 911-HELP</p>
              </div>
              <Button variant="outline" className="border-red-300 text-red-700 hover:bg-red-100">
                Call Now
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
