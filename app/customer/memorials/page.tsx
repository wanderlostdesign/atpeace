'use client'

import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Heart, Plus, Calendar, Users, Share2, Edit, Trash2 } from 'lucide-react'
import Link from 'next/link'

interface Memorial {
  id: string
  deceasedName: string
  birthDate: string
  deathDate: string
  photo: string
  obituary: string
  isPublic: boolean
  createdAt: string
  visitors: number
}

export default function MemorialsPage() {
  const { data: session } = useSession()
  const [memorials, setMemorials] = useState<Memorial[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (session?.user) {
      fetchMemorials()
    }
  }, [session])

  const fetchMemorials = async () => {
    try {
      // Mock data for now
      setMemorials([
        {
          id: '1',
          deceasedName: 'Robert Johnson',
          birthDate: '1950-03-15',
          deathDate: '2024-01-20',
          photo: '/placeholder-memorial.jpg',
          obituary: 'Robert was a loving father, husband, and grandfather who dedicated his life to his family and community.',
          isPublic: true,
          createdAt: '2024-01-21',
          visitors: 45
        },
        {
          id: '2',
          deceasedName: 'Mary Williams',
          birthDate: '1945-07-22',
          deathDate: '2024-02-10',
          photo: '/placeholder-memorial.jpg',
          obituary: 'Mary was a devoted teacher who touched the lives of countless students over her 30-year career.',
          isPublic: false,
          createdAt: '2024-02-11',
          visitors: 12
        }
      ])
    } catch (error) {
      console.error('Failed to fetch memorials:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Memorial Pages</h1>
          <p className="text-gray-600">Create and manage memorial pages for your loved ones</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Memorial
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Memorials</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{memorials.length}</div>
            <p className="text-xs text-muted-foreground">
              Memorial pages created
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Public Memorials</CardTitle>
            <Share2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {memorials.filter(m => m.isPublic).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Shared with family and friends
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Visitors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {memorials.reduce((sum, m) => sum + m.visitors, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Across all memorial pages
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Memorials List */}
      <Card>
        <CardHeader>
          <CardTitle>Your Memorial Pages</CardTitle>
          <CardDescription>
            Manage and share memorial pages for your loved ones
          </CardDescription>
        </CardHeader>
        <CardContent>
          {memorials.length === 0 ? (
            <div className="text-center py-8">
              <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No memorial pages yet</h3>
              <p className="text-gray-600 mb-4">
                Create a beautiful memorial page to honor your loved one's memory.
              </p>
              <Button>Create Your First Memorial</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {memorials.map((memorial) => (
                <div
                  key={memorial.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                      <Heart className="h-8 w-8 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{memorial.deceasedName}</h3>
                      <p className="text-sm text-gray-600">
                        {new Date(memorial.birthDate).toLocaleDateString()} - {new Date(memorial.deathDate).toLocaleDateString()}
                      </p>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          memorial.isPublic 
                            ? 'text-green-600 bg-green-100' 
                            : 'text-gray-600 bg-gray-100'
                        }`}>
                          {memorial.isPublic ? 'Public' : 'Private'}
                        </span>
                        <span className="text-xs text-gray-500">
                          {memorial.visitors} visitors
                        </span>
                        <span className="text-xs text-gray-500">
                          Created {new Date(memorial.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4 mr-1" />
                      Share
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Help Section */}
      <Card>
        <CardHeader>
          <CardTitle>About Memorial Pages</CardTitle>
          <CardDescription>
            Learn more about creating meaningful memorial tributes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium mb-2">What is a Memorial Page?</h3>
              <p className="text-sm text-gray-600 mb-4">
                A memorial page is a beautiful online tribute where family and friends can share memories, 
                photos, and condolences. It serves as a lasting digital memorial for your loved one.
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-2">Features Include:</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Photo galleries and slideshows</li>
                <li>• Guestbook for condolences</li>
                <li>• Timeline of life events</li>
                <li>• Shareable with family and friends</li>
                <li>• Mobile-friendly design</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
