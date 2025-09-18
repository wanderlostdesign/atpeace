'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, Plus, Calendar, DollarSign, Clock } from 'lucide-react'
import Link from 'next/link'

interface Arrangement {
  id: string
  serviceType: string
  status: string
  paymentStatus: string
  totalAmount: number
  createdAt: string
  details: any
  services: any[]
  invoices: any[]
}

export default function ArrangementsPage() {
  const [arrangements, setArrangements] = useState<Arrangement[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchArrangements()
  }, [])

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
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Arrangements</h1>
          <p className="text-gray-600">Manage your funeral arrangements and services</p>
        </div>
        <Link href="/customer/arrangements/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Arrangement
          </Button>
        </Link>
      </div>

      {/* Arrangements List */}
      {arrangements.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No arrangements yet</h3>
            <p className="text-gray-600 mb-4">
              Get started by creating your first funeral arrangement.
            </p>
            <Link href="/customer/arrangements/new">
              <Button>Create Arrangement</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {arrangements.map((arrangement) => (
            <Card key={arrangement.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">
                      {arrangement.details?.deceasedName || 'Arrangement'}
                    </CardTitle>
                    <CardDescription>
                      {arrangement.serviceType.replace('_', ' ')} • Created {new Date(arrangement.createdAt).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <div className="flex space-x-2">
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
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Service Date</p>
                      <p className="text-sm text-gray-600">
                        {arrangement.details?.serviceDate ? 
                          new Date(arrangement.details.serviceDate).toLocaleDateString() : 
                          'Not scheduled'
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Service Time</p>
                      <p className="text-sm text-gray-600">
                        {arrangement.details?.serviceTime || 'Not scheduled'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4 text-gray-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Total Amount</p>
                      <p className="text-sm text-gray-600">
                        ${arrangement.totalAmount.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
                
                {arrangement.details?.location && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-900">Location</p>
                    <p className="text-sm text-gray-600">{arrangement.details.location}</p>
                  </div>
                )}

                <div className="flex justify-end space-x-2">
                  <Link href={`/customer/arrangements/${arrangement.id}`}>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </Link>
                  {arrangement.status === 'PENDING' && (
                    <Button size="sm">
                      Continue Setup
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
