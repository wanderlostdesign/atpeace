'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Heart, ArrowLeft, Calendar, User, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function BlogPage() {
  const blogPosts = [
    {
      id: '1',
      title: 'Understanding Grief: A Guide for Families',
      excerpt: 'Learn about the grieving process and how to support yourself and your family during difficult times.',
      author: 'Dr. Sarah Mitchell',
      date: '2024-01-15',
      category: 'Grief Support',
      readTime: '5 min read',
      image: '/blog/grief-guide.jpg',
      featured: true
    },
    {
      id: '2',
      title: 'Pre-Planning Your Funeral: Why It Matters',
      excerpt: 'Discover the benefits of pre-planning your funeral arrangements and how it can ease the burden on your loved ones.',
      author: 'Michael Chen',
      date: '2024-01-12',
      category: 'Planning',
      readTime: '7 min read',
      image: '/blog/pre-planning.jpg',
      featured: false
    },
    {
      id: '3',
      title: 'Creating Meaningful Memorial Services',
      excerpt: 'Ideas and inspiration for creating personalized memorial services that truly honor your loved one\'s life.',
      author: 'Lisa Rodriguez',
      date: '2024-01-10',
      category: 'Memorial Services',
      readTime: '6 min read',
      image: '/blog/memorial-services.jpg',
      featured: false
    },
    {
      id: '4',
      title: 'Supporting Children Through Loss',
      excerpt: 'How to help children understand and cope with the loss of a loved one in age-appropriate ways.',
      author: 'Dr. Sarah Mitchell',
      date: '2024-01-08',
      category: 'Family Support',
      readTime: '8 min read',
      image: '/blog/children-grief.jpg',
      featured: false
    },
    {
      id: '5',
      title: 'The Benefits of Cremation Services',
      excerpt: 'Explore cremation options and how they can provide flexibility and personalization for memorial services.',
      author: 'Michael Chen',
      date: '2024-01-05',
      category: 'Services',
      readTime: '4 min read',
      image: '/blog/cremation.jpg',
      featured: false
    },
    {
      id: '6',
      title: 'Digital Memorial Pages: Honoring Lives Online',
      excerpt: 'Learn how online memorial pages can help families share memories and connect with loved ones.',
      author: 'Lisa Rodriguez',
      date: '2024-01-03',
      category: 'Technology',
      readTime: '5 min read',
      image: '/blog/digital-memorials.jpg',
      featured: false
    }
  ]

  const categories = [
    'All Posts',
    'Grief Support',
    'Planning',
    'Memorial Services',
    'Family Support',
    'Services',
    'Technology'
  ]

  const featuredPost = blogPosts.find(post => post.featured)
  const regularPosts = blogPosts.filter(post => !post.featured)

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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">AtPeace Blog</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Resources, insights, and support for families navigating loss and planning meaningful memorial services.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={index === 0 ? 'default' : 'outline'}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <Card className="mb-16 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="bg-gray-200 h-64 md:h-auto flex items-center justify-center">
                <Heart className="h-16 w-16 text-gray-400" />
              </div>
              <div className="p-8">
                <Badge className="mb-4">Featured</Badge>
                <CardTitle className="text-2xl mb-4">{featuredPost.title}</CardTitle>
                <CardDescription className="text-lg mb-6">
                  {featuredPost.excerpt}
                </CardDescription>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-6">
                  <span className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {featuredPost.author}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(featuredPost.date).toLocaleDateString()}
                  </span>
                  <span>{featuredPost.readTime}</span>
                </div>
                <Button>
                  Read More
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {regularPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden">
              <div className="bg-gray-200 h-48 flex items-center justify-center">
                <Heart className="h-12 w-12 text-gray-400" />
              </div>
              <CardHeader>
                <Badge variant="outline" className="w-fit mb-2">
                  {post.category}
                </Badge>
                <CardTitle className="text-lg">{post.title}</CardTitle>
                <CardDescription>
                  {post.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                  <span className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {post.author}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(post.date).toLocaleDateString()}
                  </span>
                  <span>{post.readTime}</span>
                </div>
                <Button variant="outline" className="w-full">
                  Read More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Signup */}
        <Card className="bg-primary-600 text-white">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Stay Updated</CardTitle>
            <CardDescription className="text-primary-100">
              Get the latest articles and resources delivered to your inbox
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="max-w-md mx-auto">
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 rounded-lg text-gray-900"
                />
                <Button variant="secondary">
                  Subscribe
                </Button>
              </div>
              <p className="text-sm text-primary-100 mt-2">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Popular Topics */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Popular Topics</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardHeader>
                <Heart className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <CardTitle>Grief Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4">
                  Resources and guidance for coping with loss
                </p>
                <Button variant="outline" size="sm">
                  Explore Articles
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Heart className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <CardTitle>Planning Ahead</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4">
                  Benefits and guidance for pre-planning
                </p>
                <Button variant="outline" size="sm">
                  Explore Articles
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Heart className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <CardTitle>Memorial Ideas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4">
                  Creative ways to honor your loved one
                </p>
                <Button variant="outline" size="sm">
                  Explore Articles
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Heart className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <CardTitle>Family Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4">
                  Supporting children and family through loss
                </p>
                <Button variant="outline" size="sm">
                  Explore Articles
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
