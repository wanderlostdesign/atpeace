'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { HelpCircle, MessageCircle, Phone, Mail, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function HelpPage() {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactForm),
      })

      if (response.ok) {
        toast.success('Message sent successfully! We\'ll get back to you soon.')
        setContactForm({ name: '', email: '', subject: '', message: '' })
      } else {
        toast.error('Failed to send message. Please try again.')
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    })
  }

  const faqs = [
    {
      question: "How do I create a new funeral arrangement?",
      answer: "Click on 'New Arrangement' in your dashboard or the arrangements page. Fill out the form with the required information about your loved one and the type of service you'd like."
    },
    {
      question: "Can I modify an arrangement after it's been created?",
      answer: "Yes, you can modify arrangements that are still in 'Pending' status. Once they're in progress or completed, changes may require contacting our staff directly."
    },
    {
      question: "How do I make payments for my arrangement?",
      answer: "You can make payments through the arrangement details page. We accept all major credit cards and offer payment plans for larger amounts."
    },
    {
      question: "What is a memorial page?",
      answer: "A memorial page is a beautiful online tribute to your loved one where family and friends can share memories, photos, and condolences. It can be shared publicly or kept private."
    },
    {
      question: "How do I upload documents?",
      answer: "You can upload documents like death certificates and obituaries through the arrangement details page. Simply click 'Upload Documents' and select your files."
    },
    {
      question: "Can I schedule multiple services?",
      answer: "Yes, you can schedule multiple services for the same arrangement, such as a viewing, funeral service, and graveside service."
    }
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Help & Support</h1>
        <p className="text-lg text-gray-600">
          We're here to help you through this difficult time. Find answers to common questions or contact us directly.
        </p>
      </div>

      {/* Contact Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="text-center">
            <Phone className="h-8 w-8 text-primary-600 mx-auto mb-2" />
            <CardTitle>Phone Support</CardTitle>
            <CardDescription>
              Call us for immediate assistance
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-lg font-semibold text-gray-900">(555) 123-4567</p>
            <p className="text-sm text-gray-600">Mon-Fri 8AM-6PM</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="text-center">
            <Mail className="h-8 w-8 text-primary-600 mx-auto mb-2" />
            <CardTitle>Email Support</CardTitle>
            <CardDescription>
              Send us an email anytime
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-lg font-semibold text-gray-900">support@atpeace.com</p>
            <p className="text-sm text-gray-600">Response within 24 hours</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="text-center">
            <MessageCircle className="h-8 w-8 text-primary-600 mx-auto mb-2" />
            <CardTitle>Live Chat</CardTitle>
            <CardDescription>
              Chat with us in real-time
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button className="w-full">
              Start Chat
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* FAQ Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <HelpCircle className="h-5 w-5 mr-2" />
            Frequently Asked Questions
          </CardTitle>
          <CardDescription>
            Find answers to common questions about our services
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Contact Form */}
      <Card>
        <CardHeader>
          <CardTitle>Send us a Message</CardTitle>
          <CardDescription>
            Can't find what you're looking for? Send us a message and we'll get back to you as soon as possible.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Your Name *</Label>
                <Input
                  id="name"
                  name="name"
                  value={contactForm.name}
                  onChange={handleContactChange}
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={contactForm.email}
                  onChange={handleContactChange}
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="subject">Subject *</Label>
              <Input
                id="subject"
                name="subject"
                value={contactForm.subject}
                onChange={handleContactChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="message">Message *</Label>
              <textarea
                id="message"
                name="message"
                value={contactForm.message}
                onChange={handleContactChange}
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-vertical"
                required
              />
            </div>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Emergency Contact */}
      <Card className="border-red-200 bg-red-50">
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
  )
}
