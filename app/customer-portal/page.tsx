'use client'

import React, { useState } from 'react'
import { Phone, Heart, Clock, MapPin, Calendar, User, FileText, CreditCard, Home, HelpCircle, Shield, CheckCircle, Star, ArrowRight, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ProgressStepper } from '@/components/ProgressStepper'
import { FileUploader } from '@/components/FileUploader'
import { PricingSummary } from '@/components/PricingSummary'
import { ImageWithFallback } from '@/components/figma/ImageWithFallback'

type Screen = 'landing' | 'wizard' | 'products' | 'uploads' | 'review' | 'confirmation' | 'dashboard' | 'help'

interface ArrangementData {
  deceasedName: string
  serviceType: string
  date: string
  location: string
  status: 'planning' | 'confirmed' | 'completed'
  director: string
  items: any[]
}

const ARRANGEMENT_STEPS = [
  { title: 'Personal Details', subtitle: 'About your loved one' },
  { title: 'Service Type', subtitle: 'Burial or cremation' },
  { title: 'Date & Time', subtitle: 'When and where' },
  { title: 'Location', subtitle: 'Service location' },
  { title: 'Products', subtitle: 'Casket and merchandise' },
  { title: 'Personalization', subtitle: 'Flowers and tributes' },
  { title: 'Memorial', subtitle: 'Obituary and photos' },
  { title: 'Review', subtitle: 'Final details' },
  { title: 'Payment', subtitle: 'Payment and confirmation' }
]

const SAMPLE_ARRANGEMENTS: ArrangementData[] = [
  {
    deceasedName: 'Robert Johnson',
    serviceType: 'Traditional Burial',
    date: 'September 15, 2025',
    location: 'Peaceful Gardens Chapel',
    status: 'confirmed',
    director: 'Sarah Mitchell',
    items: []
  },
  {
    deceasedName: 'Mary Williams',
    serviceType: 'Cremation Memorial',
    date: 'September 20, 2025',
    location: 'Sunset Memorial Park',
    status: 'planning',
    director: 'Michael Chen',
    items: []
  }
]

const PRICING_ITEMS = [
  {
    id: '1',
    name: 'Basic Services Fee',
    description: 'Professional services of funeral director and staff',
    price: 2500,
    quantity: 1,
    isRequired: true,
    category: 'service' as const
  },
  {
    id: '2',
    name: 'Premium Hardwood Casket',
    description: 'Solid oak casket with bronze handles',
    price: 3200,
    quantity: 1,
    isRequired: false,
    category: 'merchandise' as const
  },
  {
    id: '3',
    name: 'Flower Arrangement',
    description: 'Standing spray with seasonal flowers',
    price: 185,
    quantity: 2,
    isRequired: false,
    category: 'merchandise' as const
  }
]

export default function CustomerPortal() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing')
  const [wizardStep, setWizardStep] = useState(0)
  const [formData, setFormData] = useState({
    deceasedName: '',
    relationship: '',
    serviceType: '',
    serviceDate: '',
    serviceTime: '',
    location: '',
    obituary: ''
  })

  const LandingScreen = () => (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-[var(--panel-background)] border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[var(--primary-brand)] rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-medium text-[var(--text-main)]">AtPeace</span>
            </div>
            <div className="flex items-center gap-6">
              <nav className="hidden md:flex items-center gap-6">
                <a href="#services" className="text-[var(--text-sub)] hover:text-[var(--primary-brand)] transition-colors">Services</a>
                <a href="#planning" className="text-[var(--text-sub)] hover:text-[var(--primary-brand)] transition-colors">Planning</a>
                <a href="#support" className="text-[var(--text-sub)] hover:text-[var(--primary-brand)] transition-colors">Support</a>
                <div className="flex items-center gap-2 text-[var(--primary-brand)]">
                  <Phone className="w-4 h-4" />
                  <span className="font-medium">(555) 123-4567</span>
                </div>
              </nav>
              <Button 
                variant="ghost" 
                onClick={() => setCurrentScreen('dashboard')}
                className="text-[var(--primary-brand)]"
              >
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[var(--soft-background)] to-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[var(--primary-brand)]/10 px-4 py-2 rounded-full text-[var(--primary-brand)] text-sm font-medium mb-6">
                <Shield className="w-4 h-4" />
                Trusted by 10,000+ families
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6 text-[var(--text-main)]">
                Peace of mind during difficult times
              </h1>
              <p className="text-lg md:text-xl text-[var(--text-sub)] mb-8 max-w-lg">
                AtPeace simplifies funeral planning with compassionate guidance, transparent pricing, and personalized memorial services that honor your loved one's life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  onClick={() => setCurrentScreen('wizard')}
                  className="bg-[var(--primary-brand)] hover:opacity-90 text-white px-8 py-4 text-lg h-auto"
                >
                  Start Your Arrangement
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  variant="outline"
                  size="lg"
                  className="px-8 py-4 text-lg h-auto"
                >
                  Plan Ahead
                </Button>
              </div>
              <div className="flex items-center gap-6 mt-8 pt-8 border-t">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-8 h-8 bg-[var(--accent-neutral)] rounded-full border-2 border-white"></div>
                    ))}
                  </div>
                  <span className="text-sm text-[var(--text-sub)]">Joined by 500+ families this month</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1544862870-a4d5e74dc313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMGdhcmRlbiUyMHNlcmVuZSUyMG5hdHVyZXxlbnwxfHx8fDE3NTc2MjYxNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Peaceful garden with serene natural beauty"
                  className="w-full h-[600px] object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-lg shadow-lg border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[var(--success-color)] rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Arrangement Complete</p>
                    <p className="text-xs text-[var(--text-sub)]">Johnson Family - 2 hours ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="services" className="py-20 bg-[var(--panel-background)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Everything you need, when you need it</h2>
            <p className="text-lg text-[var(--text-sub)] max-w-2xl mx-auto">
              Our comprehensive platform handles every aspect of funeral planning with transparency and care.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center border-0 shadow-lg">
              <div className="w-16 h-16 bg-[var(--primary-brand)]/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-[var(--primary-brand)]" />
              </div>
              <h3 className="text-xl font-medium mb-4">24/7 Support</h3>
              <p className="text-[var(--text-sub)] mb-6">
                Our compassionate team is available around the clock to provide guidance and support when you need it most.
              </p>
              <Button variant="outline" className="w-full">
                Call (555) 123-4567
              </Button>
            </Card>
            <Card className="p-8 text-center border-0 shadow-lg">
              <div className="w-16 h-16 bg-[var(--secondary-brand)]/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                <FileText className="w-8 h-8 text-[var(--secondary-brand)]" />
              </div>
              <h3 className="text-xl font-medium mb-4">Transparent Pricing</h3>
              <p className="text-[var(--text-sub)] mb-6">
                No hidden fees or surprises. See exactly what you're paying for with itemized pricing and flexible payment options.
              </p>
              <Button variant="outline" className="w-full">
                View Pricing
              </Button>
            </Card>
            <Card className="p-8 text-center border-0 shadow-lg">
              <div className="w-16 h-16 bg-[var(--success-color)]/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-[var(--success-color)]" />
              </div>
              <h3 className="text-xl font-medium mb-4">Personal Touch</h3>
              <p className="text-[var(--text-sub)] mb-6">
                Create meaningful tributes with photo slideshows, memorial pages, and personalized service options.
              </p>
              <Button variant="outline" className="w-full">
                Learn More
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[var(--soft-background)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Simple, guided process</h2>
            <p className="text-lg text-[var(--text-sub)] max-w-2xl mx-auto">
              Our step-by-step approach makes funeral planning manageable during a difficult time.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Share Details", desc: "Tell us about your loved one and service preferences" },
              { step: "2", title: "Choose Options", desc: "Select from our curated products and services" },
              { step: "3", title: "Review & Confirm", desc: "Review everything with your assigned funeral director" },
              { step: "4", title: "Honor Their Life", desc: "Create lasting memories with personalized tributes" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-[var(--primary-brand)] text-white rounded-full flex items-center justify-center mx-auto mb-4 font-medium text-lg">
                  {item.step}
                </div>
                <h3 className="text-lg font-medium mb-2">{item.title}</h3>
                <p className="text-sm text-[var(--text-sub)]">{item.desc}</p>
                {index < 3 && (
                  <ChevronRight className="w-6 h-6 text-[var(--text-sub)] mx-auto mt-4 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[var(--panel-background)]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Trusted by families nationwide</h2>
            <div className="flex items-center justify-center gap-1 mb-4">
              {[1,2,3,4,5].map(i => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="ml-2 text-[var(--text-sub)]">4.9/5 from 2,500+ reviews</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", review: "AtPeace made an incredibly difficult time manageable. The transparent pricing and caring staff helped us honor my father beautifully.", location: "Seattle, WA" },
              { name: "Michael Chen", review: "The online planning tools saved us so much stress. Our funeral director was compassionate and handled every detail perfectly.", location: "Austin, TX" },
              { name: "Lisa Rodriguez", review: "Being able to create a memorial page and slideshow meant everything to our family. The whole process was handled with such care.", location: "Miami, FL" }
            ].map((testimonial, index) => (
              <Card key={index} className="p-6 border-0 shadow-lg">
                <div className="flex items-center gap-1 mb-4">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-[var(--text-sub)] mb-4">"{testimonial.review}"</p>
                <div>
                  <p className="font-medium">{testimonial.name}</p>
                  <p className="text-sm text-[var(--text-sub)]">{testimonial.location}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[var(--primary-brand)] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl mb-4">Ready to get started?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of families who've found peace of mind with our compassionate funeral planning services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => setCurrentScreen('wizard')}
              className="bg-white text-[var(--primary-brand)] hover:bg-gray-50 px-8 py-4 text-lg h-auto"
            >
              Start Your Arrangement
            </Button>
            <Button 
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-[var(--primary-brand)] px-8 py-4 text-lg h-auto"
            >
              Schedule a Call
            </Button>
          </div>
          <p className="text-sm opacity-75 mt-6">Questions? Call us 24/7 at (555) 123-4567</p>
        </div>
      </section>
    </div>
  )

  const WizardScreen = () => (
    <div className="min-h-screen bg-[var(--soft-background)]">
      <header className="bg-[var(--panel-background)] border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={() => setCurrentScreen('landing')} className="text-gray-600">
              ← Back to Home
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-[var(--primary-brand)] rounded flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-medium">AtPeace - Arrangement Wizard</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" className="text-gray-600">
                Save & Email Link
              </Button>
              <Button variant="outline" className="text-gray-600">
                (555) 123-4567
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <ProgressStepper 
          steps={ARRANGEMENT_STEPS} 
          currentStep={wizardStep} 
          className="mb-8"
        />

        <Card className="p-8">
          <CardHeader>
            <CardTitle>{ARRANGEMENT_STEPS[wizardStep].title}</CardTitle>
            <p className="text-[var(--text-sub)]">{ARRANGEMENT_STEPS[wizardStep].subtitle}</p>
          </CardHeader>
          <CardContent>
            {wizardStep === 0 && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Deceased Name *</label>
                    <Input 
                      value={formData.deceasedName}
                      onChange={(e) => setFormData({...formData, deceasedName: e.target.value})}
                      placeholder="Full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Relationship *</label>
                    <Select onValueChange={(value) => setFormData({...formData, relationship: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select relationship" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="spouse">Spouse</SelectItem>
                        <SelectItem value="child">Child</SelectItem>
                        <SelectItem value="parent">Parent</SelectItem>
                        <SelectItem value="sibling">Sibling</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Tell us about your loved one</label>
                  <Textarea 
                    value={formData.obituary}
                    onChange={(e) => setFormData({...formData, obituary: e.target.value})}
                    placeholder="Share memories, achievements, or special qualities..."
                    rows={4}
                  />
                </div>
              </div>
            )}

            {wizardStep === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-4">Service Type *</label>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Card className={`p-6 cursor-pointer border-2 transition-colors ${formData.serviceType === 'burial' ? 'border-[var(--primary-brand)] bg-[var(--primary-brand)]/5' : 'border-gray-200 hover:border-gray-300'}`} onClick={() => setFormData({...formData, serviceType: 'burial'})}>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-[var(--primary-brand)]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                          <MapPin className="w-6 h-6 text-[var(--primary-brand)]" />
                        </div>
                        <h3 className="font-medium mb-2">Traditional Burial</h3>
                        <p className="text-sm text-[var(--text-sub)]">Complete funeral service with burial</p>
                      </div>
                    </Card>
                    <Card className={`p-6 cursor-pointer border-2 transition-colors ${formData.serviceType === 'cremation' ? 'border-[var(--primary-brand)] bg-[var(--primary-brand)]/5' : 'border-gray-200 hover:border-gray-300'}`} onClick={() => setFormData({...formData, serviceType: 'cremation'})}>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-[var(--secondary-brand)]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                          <Heart className="w-6 h-6 text-[var(--secondary-brand)]" />
                        </div>
                        <h3 className="font-medium mb-2">Cremation Memorial</h3>
                        <p className="text-sm text-[var(--text-sub)]">Memorial service with cremation</p>
                      </div>
                    </Card>
                  </div>
                </div>
              </div>
            )}

            {wizardStep === 2 && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Service Date *</label>
                    <Input 
                      type="date"
                      value={formData.serviceDate}
                      onChange={(e) => setFormData({...formData, serviceDate: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Service Time *</label>
                    <Input 
                      type="time"
                      value={formData.serviceTime}
                      onChange={(e) => setFormData({...formData, serviceTime: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Service Location *</label>
                  <Input 
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    placeholder="Church, funeral home, or other venue"
                  />
                </div>
              </div>
            )}

            {wizardStep === 3 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-4">Service Location *</label>
                  <div className="grid gap-4">
                    <Card className={`p-6 cursor-pointer border-2 transition-colors ${formData.location === 'chapel' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`} onClick={() => setFormData({...formData, location: 'chapel'})}>
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-lg mb-2">AtPeace Memorial Chapel</h3>
                          <p className="text-gray-600 mb-2">Our beautiful, modern chapel accommodates up to 200 guests</p>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <MapPin className="w-4 h-4 text-red-500" />
                            <span>123 Memorial Drive, Your City, State 12345</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                    
                    <Card className={`p-6 cursor-pointer border-2 transition-colors ${formData.location === 'worship' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`} onClick={() => setFormData({...formData, location: 'worship'})}>
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Heart className="w-6 h-6 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-lg mb-2">Place of Worship</h3>
                          <p className="text-gray-600">Host the service at your family's church, synagogue, mosque, or other religious venue</p>
                        </div>
                      </div>
                    </Card>
                    
                    <Card className={`p-6 cursor-pointer border-2 transition-colors ${formData.location === 'graveside' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`} onClick={() => setFormData({...formData, location: 'graveside'})}>
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-6 h-6 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-lg mb-2">Graveside Only</h3>
                          <p className="text-gray-600">Simple graveside service at the cemetery</p>
                        </div>
                      </div>
                    </Card>
                    
                    <Card className={`p-6 cursor-pointer border-2 transition-colors ${formData.location === 'other' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`} onClick={() => setFormData({...formData, location: 'other'})}>
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-6 h-6 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-lg mb-2">Other Location</h3>
                          <p className="text-gray-600">Specify a different venue for the service</p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>
              </div>
            )}

            {wizardStep >= 4 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[var(--primary-brand)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-[var(--primary-brand)]" />
                </div>
                <h3 className="text-xl font-medium mb-2">Coming Soon</h3>
                <p className="text-[var(--text-sub)] mb-6">This step will be available in the full implementation.</p>
                <Button onClick={() => setCurrentScreen('products')}>
                  Continue to Products
                </Button>
              </div>
            )}

            <div className="flex justify-between mt-8 pt-6 border-t">
              <Button 
                variant="outline" 
                onClick={() => wizardStep > 0 ? setWizardStep(wizardStep - 1) : setCurrentScreen('landing')}
              >
                {wizardStep === 0 ? 'Back to Home' : 'Previous'}
              </Button>
              <Button 
                onClick={() => {
                  if (wizardStep < ARRANGEMENT_STEPS.length - 1) {
                    setWizardStep(wizardStep + 1)
                  } else {
                    setCurrentScreen('products')
                  }
                }}
                disabled={wizardStep === 0 && (!formData.deceasedName || !formData.relationship)}
                className="bg-[var(--primary-brand)] hover:opacity-90 text-white"
              >
                {wizardStep === ARRANGEMENT_STEPS.length - 1 ? 'Continue to Products' : 'Next'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const ProductsScreen = () => (
    <div className="min-h-screen bg-[var(--soft-background)]">
      <header className="bg-[var(--panel-background)] border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-[var(--primary-brand)] rounded flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-medium">AtPeace - Products & Services</h1>
            </div>
            <Button variant="outline" onClick={() => setCurrentScreen('wizard')}>
              Back to Wizard
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Tabs defaultValue="caskets" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="caskets">Caskets</TabsTrigger>
                <TabsTrigger value="flowers">Flowers</TabsTrigger>
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="memorial">Memorial</TabsTrigger>
              </TabsList>

              <TabsContent value="caskets" className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    { name: "Premium Hardwood Casket", price: 3200, description: "Solid oak casket with bronze handles" },
                    { name: "Traditional Wood Casket", price: 1800, description: "Cherry wood with silver hardware" },
                    { name: "Eco-Friendly Casket", price: 1200, description: "Bamboo construction, biodegradable" },
                    { name: "Budget Wood Casket", price: 800, description: "Pine construction, simple design" }
                  ].map((item, index) => (
                    <Card key={index} className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-medium">{item.name}</h3>
                          <p className="text-sm text-[var(--text-sub)]">{item.description}</p>
                        </div>
                        <Badge variant="outline">${item.price}</Badge>
                      </div>
                      <Button className="w-full">Add to Arrangement</Button>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="flowers" className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    { name: "Standing Spray", price: 185, description: "Seasonal flowers in elegant arrangement" },
                    { name: "Casket Spray", price: 250, description: "Beautiful arrangement for casket" },
                    { name: "Memorial Wreath", price: 120, description: "Traditional circular arrangement" },
                    { name: "Custom Bouquet", price: 95, description: "Personalized flower selection" }
                  ].map((item, index) => (
                    <Card key={index} className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-medium">{item.name}</h3>
                          <p className="text-sm text-[var(--text-sub)]">{item.description}</p>
                        </div>
                        <Badge variant="outline">${item.price}</Badge>
                      </div>
                      <Button className="w-full">Add to Arrangement</Button>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="services" className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    { name: "Basic Services Fee", price: 2500, description: "Professional services of funeral director", required: true },
                    { name: "Transportation", price: 300, description: "Vehicle and staff for transportation" },
                    { name: "Preparation Services", price: 500, description: "Embalming and preparation" },
                    { name: "Memorial Service", price: 800, description: "Additional memorial service coordination" }
                  ].map((item, index) => (
                    <Card key={index} className={`p-6 ${item.required ? 'border-[var(--primary-brand)] bg-[var(--primary-brand)]/5' : ''}`}>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-medium">{item.name}</h3>
                          <p className="text-sm text-[var(--text-sub)]">{item.description}</p>
                          {item.required && <Badge className="mt-2 bg-[var(--primary-brand)]">Required</Badge>}
                        </div>
                        <Badge variant="outline">${item.price}</Badge>
                      </div>
                      <Button className="w-full" disabled={item.required}>
                        {item.required ? 'Included' : 'Add to Arrangement'}
                      </Button>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="memorial" className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    { name: "Memorial Website", price: 150, description: "Online memorial page with photos and tributes" },
                    { name: "Photo Slideshow", price: 200, description: "Digital slideshow for service" },
                    { name: "Memorial Cards", price: 75, description: "Printed memorial cards (100 count)" },
                    { name: "Video Tribute", price: 300, description: "Professional video tribute creation" }
                  ].map((item, index) => (
                    <Card key={index} className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-medium">{item.name}</h3>
                          <p className="text-sm text-[var(--text-sub)]">{item.description}</p>
                        </div>
                        <Badge variant="outline">${item.price}</Badge>
                      </div>
                      <Button className="w-full">Add to Arrangement</Button>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-6">
            <PricingSummary 
              items={PRICING_ITEMS} 
              subtotal={PRICING_ITEMS.reduce((sum, item) => sum + (item.price * item.quantity), 0)}
              tax={PRICING_ITEMS.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.08}
              total={PRICING_ITEMS.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.08}
            />
            
            <Card className="p-6">
              <h3 className="font-medium mb-4">Need Help?</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Funeral Director
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <HelpCircle className="w-4 h-4 mr-2" />
                  Live Chat Support
                </Button>
              </div>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setCurrentScreen('wizard')}>
                Back
              </Button>
              <Button className="flex-1 bg-[var(--primary-brand)] hover:opacity-90 text-white" onClick={() => setCurrentScreen('uploads')}>
                Continue to Uploads
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const UploadsScreen = () => (
    <div className="min-h-screen bg-[var(--soft-background)]">
      <header className="bg-[var(--panel-background)] border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-[var(--primary-brand)] rounded flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-medium">AtPeace - Upload Photos & Documents</h1>
            </div>
            <Button variant="outline" onClick={() => setCurrentScreen('products')}>
              Back to Products
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <Card className="p-8">
          <CardHeader>
            <CardTitle>Share Memories</CardTitle>
            <p className="text-[var(--text-sub)]">Upload photos and documents to personalize your arrangement</p>
          </CardHeader>
          <CardContent className="space-y-8">
            <div>
              <h3 className="font-medium mb-4">Photos for Memorial</h3>
              <FileUploader 
                acceptedTypes={["image/*"]}
                maxFiles={20}
                maxSizeInMB={5}
                onFilesChange={(files) => console.log('Photos uploaded:', files)}
              />
            </div>

            <div>
              <h3 className="font-medium mb-4">Important Documents</h3>
              <FileUploader 
                acceptedTypes={[".pdf", ".doc", ".docx"]}
                maxFiles={10}
                maxSizeInMB={10}
                onFilesChange={(files) => console.log('Documents uploaded:', files)}
              />
            </div>

            <div>
              <h3 className="font-medium mb-4">Music Files</h3>
              <FileUploader 
                acceptedTypes={["audio/*"]}
                maxFiles={5}
                maxSizeInMB={20}
                onFilesChange={(files) => console.log('Music uploaded:', files)}
              />
            </div>

            <div className="flex justify-between pt-6 border-t">
              <Button variant="outline" onClick={() => setCurrentScreen('products')}>
                Back
              </Button>
              <Button onClick={() => setCurrentScreen('review')}>
                Continue to Review
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const ReviewScreen = () => (
    <div className="min-h-screen bg-[var(--soft-background)]">
      <header className="bg-[var(--panel-background)] border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-[var(--primary-brand)] rounded flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-medium">AtPeace - Review Your Arrangement</h1>
            </div>
            <Button variant="outline" onClick={() => setCurrentScreen('uploads')}>
              Back to Uploads
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="space-y-8">
          <Card className="p-6">
            <CardHeader>
              <CardTitle>Service Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-[var(--text-sub)]">Deceased Name</label>
                  <p className="font-medium">{formData.deceasedName || 'Not provided'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-[var(--text-sub)]">Service Type</label>
                  <p className="font-medium">{formData.serviceType || 'Not selected'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-[var(--text-sub)]">Service Date</label>
                  <p className="font-medium">{formData.serviceDate || 'Not selected'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-[var(--text-sub)]">Service Time</label>
                  <p className="font-medium">{formData.serviceTime || 'Not selected'}</p>
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-[var(--text-sub)]">Location</label>
                  <p className="font-medium">{formData.location || 'Not provided'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <PricingSummary 
            items={PRICING_ITEMS} 
            subtotal={PRICING_ITEMS.reduce((sum, item) => sum + (item.price * item.quantity), 0)}
            tax={PRICING_ITEMS.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.08}
            total={PRICING_ITEMS.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.08}
          />

          <Card className="p-6">
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[var(--primary-brand)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-medium">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Review with Funeral Director</h4>
                    <p className="text-sm text-[var(--text-sub)]">Your assigned director will contact you within 24 hours to review all details.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[var(--primary-brand)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-medium">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Final Confirmation</h4>
                    <p className="text-sm text-[var(--text-sub)]">Once approved, you'll receive a confirmation with all service details.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[var(--primary-brand)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-medium">3</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Service Day</h4>
                    <p className="text-sm text-[var(--text-sub)]">Our team will handle all arrangements on the day of service.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setCurrentScreen('uploads')}>
              Back
            </Button>
            <Button onClick={() => setCurrentScreen('confirmation')} className="bg-[var(--primary-brand)] hover:opacity-90 text-white">
              Submit Arrangement
            </Button>
          </div>
        </div>
      </div>
    </div>
  )

  const ConfirmationScreen = () => (
    <div className="min-h-screen bg-[var(--soft-background)]">
      <header className="bg-[var(--panel-background)] border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-[var(--primary-brand)] rounded flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-medium">AtPeace - Arrangement Confirmed</h1>
            </div>
            <Button variant="outline" onClick={() => setCurrentScreen('dashboard')}>
              Go to Dashboard
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-[var(--success-color)] rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-medium mb-4">Arrangement Submitted Successfully</h2>
          <p className="text-lg text-[var(--text-sub)] max-w-2xl mx-auto">
            Thank you for trusting AtPeace with your arrangement. Your funeral director will contact you within 24 hours to review all details.
          </p>
        </div>

        <Card className="p-8 mb-8">
          <CardHeader>
            <CardTitle>What Happens Next?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[var(--primary-brand)] rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-medium mb-2">Director Contact</h3>
                  <p className="text-[var(--text-sub)]">Sarah Mitchell will call you within 24 hours at the number you provided to review your arrangement.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[var(--secondary-brand)] rounded-full flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-medium mb-2">Confirmation Email</h3>
                  <p className="text-[var(--text-sub)]">You'll receive a detailed confirmation email with all service details and next steps.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[var(--success-color)] rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-medium mb-2">Service Preparation</h3>
                  <p className="text-[var(--text-sub)]">Our team will begin preparing for the service and coordinate with all vendors.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <h3 className="font-medium mb-4">Need Immediate Help?</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[var(--primary-brand)]" />
                <div>
                  <p className="font-medium">24/7 Support Line</p>
                  <p className="text-[var(--primary-brand)]">(555) 123-4567</p>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                Call Now
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-medium mb-4">Access Your Arrangement</h3>
            <p className="text-sm text-[var(--text-sub)] mb-4">View and manage your arrangement details anytime.</p>
            <Button className="w-full bg-[var(--primary-brand)] hover:opacity-90 text-white" onClick={() => setCurrentScreen('dashboard')}>
              Go to Dashboard
            </Button>
          </Card>
        </div>

        <div className="text-center">
          <Button variant="outline" onClick={() => setCurrentScreen('landing')}>
            Return to Home
          </Button>
        </div>
      </div>
    </div>
  )

  const HelpScreen = () => (
    <div className="min-h-screen bg-[var(--soft-background)]">
      <header className="bg-[var(--panel-background)] border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-[var(--primary-brand)] rounded flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-medium">AtPeace - Help & Support</h1>
            </div>
            <Button variant="outline" onClick={() => setCurrentScreen('dashboard')}>
              Back to Dashboard
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-medium mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {[
                  {
                    question: "How long does the arrangement process take?",
                    answer: "Most arrangements can be completed in 1-2 hours online, with final confirmation within 24 hours."
                  },
                  {
                    question: "Can I make changes after submitting?",
                    answer: "Yes, you can make changes up to 48 hours before the service. Contact your funeral director for assistance."
                  },
                  {
                    question: "What payment methods do you accept?",
                    answer: "We accept all major credit cards, bank transfers, and offer flexible payment plans."
                  },
                  {
                    question: "Do you offer pre-planning services?",
                    answer: "Yes, we offer comprehensive pre-planning services to help you prepare in advance."
                  }
                ].map((faq, index) => (
                  <Card key={index} className="p-6">
                    <h3 className="font-medium mb-2">{faq.question}</h3>
                    <p className="text-[var(--text-sub)]">{faq.answer}</p>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-medium mb-6">Grief Resources</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <div className="w-12 h-12 bg-[var(--primary-brand)]/10 rounded-lg flex items-center justify-center mb-4">
                    <Heart className="w-6 h-6 text-[var(--primary-brand)]" />
                  </div>
                  <h3 className="font-medium mb-2">Grief Counseling</h3>
                  <p className="text-sm text-[var(--text-sub)] mb-4">Professional counseling services available 24/7</p>
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Card>
                <Card className="p-6">
                  <div className="w-12 h-12 bg-[var(--secondary-brand)]/10 rounded-lg flex items-center justify-center mb-4">
                    <User className="w-6 h-6 text-[var(--secondary-brand)]" />
                  </div>
                  <h3 className="font-medium mb-2">Support Groups</h3>
                  <p className="text-sm text-[var(--text-sub)] mb-4">Connect with others who understand your journey</p>
                  <Button variant="outline" className="w-full">Find Groups</Button>
                </Card>
                <Card className="p-6">
                  <div className="w-12 h-12 bg-[var(--success-color)]/10 rounded-lg flex items-center justify-center mb-4">
                    <FileText className="w-6 h-6 text-[var(--success-color)]" />
                  </div>
                  <h3 className="font-medium mb-2">Resource Library</h3>
                  <p className="text-sm text-[var(--text-sub)] mb-4">Articles, guides, and helpful resources</p>
                  <Button variant="outline" className="w-full">Browse Library</Button>
                </Card>
                <Card className="p-6">
                  <div className="w-12 h-12 bg-[var(--warning-color)]/10 rounded-lg flex items-center justify-center mb-4">
                    <Phone className="w-6 h-6 text-[var(--warning-color)]" />
                  </div>
                  <h3 className="font-medium mb-2">Crisis Support</h3>
                  <p className="text-sm text-[var(--text-sub)] mb-4">Immediate support for crisis situations</p>
                  <Button variant="outline" className="w-full">Get Help Now</Button>
                </Card>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-medium mb-4">Contact Support</h3>
              <div className="space-y-4">
                <div className="p-4 bg-[var(--soft-background)] rounded border">
                  <div className="flex items-center gap-3 mb-2">
                    <Phone className="w-4 h-4 text-[var(--primary-brand)]" />
                    <span className="font-medium">24/7 Support Line</span>
                  </div>
                  <p className="text-[var(--primary-brand)] font-medium">(555) 123-4567</p>
                </div>
                <Button variant="outline" className="w-full">
                  Start Live Chat
                </Button>
                <Button variant="outline" className="w-full">
                  Send Email
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-medium mb-4">Emergency Contacts</h3>
              <div className="space-y-3">
                <div className="p-3 bg-red-50 border border-red-200 rounded">
                  <p className="font-medium text-red-800">Crisis Hotline</p>
                  <p className="text-red-600 font-medium">988</p>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                  <p className="font-medium text-blue-800">National Grief Support</p>
                  <p className="text-blue-600 font-medium">1-800-GRIEF-1</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-medium mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={() => setCurrentScreen('wizard')}>
                  <FileText className="w-4 h-4 mr-2" />
                  Start New Arrangement
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => setCurrentScreen('dashboard')}>
                  <Home className="w-4 h-4 mr-2" />
                  View Dashboard
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )

  // Continue with other screens...
  const DashboardScreen = () => (
    <div className="min-h-screen bg-[var(--soft-background)]">
      <header className="bg-[var(--panel-background)] border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-[var(--primary-brand)] rounded flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-medium">AtPeace - Your Arrangements</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" onClick={() => setCurrentScreen('help')}>
                <HelpCircle className="w-4 h-4 mr-2" />
                Help & Support
              </Button>
              <Button onClick={() => setCurrentScreen('wizard')}>
                New Arrangement
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="mb-4">Recent Arrangements</h2>
              <div className="space-y-4">
                {SAMPLE_ARRANGEMENTS.map((arrangement, index) => (
                  <Card key={index} className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-medium">{arrangement.deceasedName}</h3>
                          <Badge 
                            variant={arrangement.status === 'confirmed' ? 'default' : 'secondary'}
                            className={arrangement.status === 'confirmed' ? 'bg-[var(--success-color)]' : ''}
                          >
                            {arrangement.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-[var(--text-sub)] mb-1">{arrangement.serviceType}</p>
                        <p className="text-sm text-[var(--text-sub)] mb-3">{arrangement.date} • {arrangement.location}</p>
                        <p className="text-sm">
                          <strong>Director:</strong> {arrangement.director}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">View Details</Button>
                        <Button variant="outline" size="sm">Contact Director</Button>
                      </div>
                    </div>
                    {arrangement.status === 'planning' && (
                      <div className="mt-4 pt-4 border-t">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-[var(--text-sub)]">Progress: 75% Complete</span>
                          <Button size="sm" variant="outline">Continue Setup</Button>
                        </div>
                        <Progress value={75} className="mt-2" />
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-medium mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Your Director
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  View Memorial Pages
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Manage Payments
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-medium mb-4">Support Resources</h3>
              <div className="space-y-3">
                <div className="p-3 bg-[var(--soft-background)] rounded border">
                  <p className="font-medium text-sm">24/7 Support Line</p>
                  <p className="text-[var(--primary-brand)]">(555) 123-4567</p>
                </div>
                <Button variant="outline" className="w-full justify-start" onClick={() => setCurrentScreen('help')}>
                  <HelpCircle className="w-4 h-4 mr-2" />
                  Grief Resources
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="font-sans">
      {currentScreen === 'landing' && <LandingScreen />}
      {currentScreen === 'wizard' && <WizardScreen />}
      {currentScreen === 'products' && <ProductsScreen />}
      {currentScreen === 'uploads' && <UploadsScreen />}
      {currentScreen === 'review' && <ReviewScreen />}
      {currentScreen === 'confirmation' && <ConfirmationScreen />}
      {currentScreen === 'dashboard' && <DashboardScreen />}
      {currentScreen === 'help' && <HelpScreen />}
    </div>
  )
}
