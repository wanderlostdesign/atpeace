'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, Heart, Briefcase, MapPin, Clock, ArrowLeft, Send } from 'lucide-react'
import Link from 'next/link'

export default function CareersPage() {
  const openPositions = [
    {
      title: 'Funeral Director',
      location: 'Anytown, CA',
      type: 'Full-time',
      department: 'Operations',
      description: 'Lead funeral arrangements and provide compassionate service to families during their time of need.',
      requirements: [
        'Licensed funeral director in California',
        'Minimum 3 years experience',
        'Excellent communication skills',
        'Compassionate and empathetic nature'
      ]
    },
    {
      title: 'Customer Service Representative',
      location: 'Anytown, CA',
      type: 'Full-time',
      department: 'Customer Service',
      description: 'Provide support to families and assist with arrangements, scheduling, and general inquiries.',
      requirements: [
        'High school diploma or equivalent',
        'Customer service experience preferred',
        'Strong phone and computer skills',
        'Ability to work in sensitive situations'
      ]
    },
    {
      title: 'Administrative Assistant',
      location: 'Anytown, CA',
      type: 'Part-time',
      department: 'Administration',
      description: 'Support daily operations with administrative tasks, data entry, and office management.',
      requirements: [
        'Associate degree or equivalent experience',
        'Proficiency in Microsoft Office',
        'Detail-oriented and organized',
        'Professional demeanor'
      ]
    }
  ]

  const benefits = [
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Comprehensive health insurance, dental, vision, and wellness programs'
    },
    {
      icon: Briefcase,
      title: 'Professional Development',
      description: 'Training opportunities, continuing education, and career advancement'
    },
    {
      icon: Users,
      title: 'Work-Life Balance',
      description: 'Flexible scheduling, paid time off, and family-friendly policies'
    },
    {
      icon: Heart,
      title: 'Meaningful Work',
      description: 'Make a difference in people\'s lives during their most difficult times'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <Link href="/" className="flex items-center">
              <Heart className="h-8 w-8 text-primary-600 mr-2" />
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
        {/* Back Button */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Join Our Team</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Be part of a compassionate team dedicated to helping families through their most difficult times. 
            At AtPeace, we believe in providing exceptional care with dignity and respect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              View Open Positions
            </Button>
            <Button variant="outline" size="lg">
              Learn About Our Culture
            </Button>
          </div>
        </div>

        {/* Why Work With Us */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Work With Us?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <Icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                    <CardTitle className="text-lg">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{benefit.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Company Culture */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-center text-3xl">Our Culture</CardTitle>
            <CardDescription className="text-center text-lg">
              Compassion, integrity, and excellence guide everything we do
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-semibold mb-4">Our Values</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Heart className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Compassion</h4>
                      <p className="text-gray-600 text-sm">We approach every family with empathy and understanding</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Heart className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Integrity</h4>
                      <p className="text-gray-600 text-sm">We maintain the highest ethical standards in all our interactions</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Heart className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Excellence</h4>
                      <p className="text-gray-600 text-sm">We strive for the highest quality in everything we do</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Heart className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Respect</h4>
                      <p className="text-gray-600 text-sm">We honor the dignity of every person we serve</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">What We Offer</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Briefcase className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Competitive Compensation</h4>
                      <p className="text-gray-600 text-sm">Fair wages and comprehensive benefits package</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Users className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Supportive Team</h4>
                      <p className="text-gray-600 text-sm">Work with caring professionals who support each other</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Clock className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Flexible Scheduling</h4>
                      <p className="text-gray-600 text-sm">Work-life balance with flexible hours and time off</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Heart className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Meaningful Impact</h4>
                      <p className="text-gray-600 text-sm">Make a real difference in people's lives every day</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Open Positions */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Open Positions</h2>
          <div className="space-y-6">
            {openPositions.map((position, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{position.title}</CardTitle>
                      <CardDescription className="mt-2">
                        <div className="flex items-center space-x-4 text-sm">
                          <span className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {position.location}
                          </span>
                          <span className="flex items-center">
                            <Briefcase className="h-4 w-4 mr-1" />
                            {position.type}
                          </span>
                          <span className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {position.department}
                          </span>
                        </div>
                      </CardDescription>
                    </div>
                    <Button>Apply Now</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Job Description</h3>
                      <p className="text-gray-600">{position.description}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Requirements</h3>
                      <ul className="text-gray-600 space-y-1">
                        {position.requirements.map((req, reqIndex) => (
                          <li key={reqIndex}>• {req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Application Process */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-center text-3xl">Application Process</CardTitle>
            <CardDescription className="text-center text-lg">
              Simple steps to join our team
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                  1
                </div>
                <h3 className="font-semibold mb-2">Apply Online</h3>
                <p className="text-gray-600 text-sm">Submit your application and resume through our online portal</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                  2
                </div>
                <h3 className="font-semibold mb-2">Initial Review</h3>
                <p className="text-gray-600 text-sm">Our team reviews your application and qualifications</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                  3
                </div>
                <h3 className="font-semibold mb-2">Interview</h3>
                <p className="text-gray-600 text-sm">Meet with our team to discuss the role and your fit</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                  4
                </div>
                <h3 className="font-semibold mb-2">Welcome!</h3>
                <p className="text-gray-600 text-sm">Join our team and begin making a difference</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center text-3xl">Questions About Careers?</CardTitle>
            <CardDescription className="text-center text-lg">
              We'd love to hear from you
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-6">
              <p className="text-gray-600 max-w-2xl mx-auto">
                If you have questions about our open positions, company culture, or the application process, 
                please don't hesitate to reach out to our HR team.
              </p>
              <div className="space-y-2">
                <p className="text-lg font-semibold">Human Resources</p>
                <p className="text-gray-600">hr@atpeace.com</p>
                <p className="text-gray-600">(555) 123-4567 ext. 102</p>
              </div>
              <Button size="lg">
                <Send className="h-4 w-4 mr-2" />
                Contact HR Team
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
