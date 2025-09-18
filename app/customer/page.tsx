'use client'

import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, FileText, Heart, DollarSign, Clock, CheckCircle, HelpCircle } from 'lucide-react'
import Link from 'next/link'

interface Arrangement {
  id: string
  serviceType: string
  status: string
  paymentStatus: string
  totalAmount: number
  createdAt: string
  details: any
}

export default function CustomerDashboard() {
  const { data: session } = useSession()
  const [arrangements, setArrangements] = useState<Arrangement[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (session?.user) {
      fetchArrangements()
    }
  }, [session])

  const fetchArrangements = async () => {
    try {
      const response = await fetch('/api/arrangements')
      if (response.ok) {
        const data = await response.json()
        setArrangements(data)
      }
    } catch (error) {
      console.error('Failed to fetch arrangements:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return 'text-green-600 bg-green-100'
      case 'IN_PROGRESS':
        return 'text-blue-600 bg-blue-100'
      case 'PENDING':
        return 'text-yellow-600 bg-yellow-100'
      case 'CANCELLED':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'PAID':
        return 'text-green-600 bg-green-100'
      case 'PARTIAL':
        return 'text-yellow-600 bg-yellow-100'
      case 'PENDING':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-gray-600 bg-gray-100'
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
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome back, {session?.user?.name}
        </h1>
        <p className="text-gray-600">
          Here's an overview of your funeral arrangements and memorial services.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Arrangements</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{arrangements.length}</div>
            <p className="text-xs text-muted-foreground">
              Active funeral arrangements
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Services</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {arrangements.filter(a => a.status === 'IN_PROGRESS').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Services in progress
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Memorial Pages</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {arrangements.filter(a => a.status === 'COMPLETED').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Published memorial pages
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Arrangements */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Arrangements</CardTitle>
              <CardDescription>
                Your latest funeral arrangements and their current status
              </CardDescription>
            </div>
            <Link href="/customer/arrangements/new">
              <Button>
                <FileText className="h-4 w-4 mr-2" />
                New Arrangement
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {arrangements.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No arrangements yet</h3>
              <p className="text-gray-600 mb-4">
                Get started by creating your first funeral arrangement.
              </p>
              <Link href="/customer/arrangements/new">
                <Button>Create Arrangement</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {arrangements.slice(0, 5).map((arrangement) => (
                <div
                  key={arrangement.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-4">
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {arrangement.details?.deceasedName || 'Arrangement'}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {arrangement.serviceType.replace('_', ' ')}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">
                        ${arrangement.totalAmount.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(arrangement.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex flex-col space-y-1">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                          arrangement.status
                        )}`}
                      >
                        {arrangement.status.replace('_', ' ')}
                      </span>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPaymentStatusColor(
                          arrangement.paymentStatus
                        )}`}
                      >
                        {arrangement.paymentStatus.replace('_', ' ')}
                      </span>
                    </div>
                    <Link href={`/customer/arrangements/${arrangement.id}`}>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Heart className="h-5 w-5 mr-2" />
              Memorial Pages
            </CardTitle>
            <CardDescription>
              Create and manage memorial pages for your loved ones
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/customer/memorials">
              <Button className="w-full">View Memorial Pages</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <HelpCircle className="h-5 w-5 mr-2" />
              Need Help?
            </CardTitle>
            <CardDescription>
              Get support and find answers to common questions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/customer/help">
              <Button variant="outline" className="w-full">Get Support</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
