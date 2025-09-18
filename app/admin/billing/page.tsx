'use client'

import { useSession } from 'next-auth/react'
import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { DollarSign, CreditCard, FileText, Download, Send, Clock, CheckCircle, AlertTriangle } from 'lucide-react'

interface Invoice {
  id: string
  customerName: string
  arrangementId: string
  amount: number
  status: 'pending' | 'paid' | 'overdue' | 'cancelled'
  dueDate: string
  createdDate: string
  paymentMethod?: string
  items: {
    name: string
    quantity: number
    price: number
  }[]
}

export default function BillingPage() {
  const { data: session } = useSession()
  const [selectedStatus, setSelectedStatus] = useState('all')
  
  // Mock data
  const invoices: Invoice[] = [
    {
      id: 'INV-001',
      customerName: 'Sarah Johnson',
      arrangementId: 'ARR-001',
      amount: 8500,
      status: 'paid',
      dueDate: '2024-01-15',
      createdDate: '2024-01-10',
      paymentMethod: 'Credit Card',
      items: [
        { name: 'Basic Services Fee', quantity: 1, price: 2500 },
        { name: 'Premium Oak Casket', quantity: 1, price: 3500 },
        { name: 'Flower Arrangement', quantity: 2, price: 240 },
        { name: 'Memorial Service', quantity: 1, price: 800 },
        { name: 'Transportation', quantity: 1, price: 300 }
      ]
    },
    {
      id: 'INV-002',
      customerName: 'Michael Williams',
      arrangementId: 'ARR-002',
      amount: 4200,
      status: 'pending',
      dueDate: '2024-01-20',
      createdDate: '2024-01-15',
      items: [
        { name: 'Basic Services Fee', quantity: 1, price: 2500 },
        { name: 'Cremation Service', quantity: 1, price: 1200 },
        { name: 'Memorial Urn', quantity: 1, price: 500 }
      ]
    },
    {
      id: 'INV-003',
      customerName: 'Lisa Rodriguez',
      arrangementId: 'ARR-003',
      amount: 6200,
      status: 'overdue',
      dueDate: '2024-01-05',
      createdDate: '2023-12-28',
      items: [
        { name: 'Basic Services Fee', quantity: 1, price: 2500 },
        { name: 'Traditional Casket', quantity: 1, price: 2800 },
        { name: 'Flower Arrangement', quantity: 3, price: 360 },
        { name: 'Transportation', quantity: 1, price: 300 }
      ]
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'overdue':
        return 'bg-red-100 text-red-800'
      case 'cancelled':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />
      case 'overdue':
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return null
    }
  }

  const filteredInvoices = selectedStatus === 'all' 
    ? invoices 
    : invoices.filter(invoice => invoice.status === selectedStatus)

  const totalRevenue = invoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0)
  const pendingAmount = invoices.filter(inv => inv.status === 'pending').reduce((sum, inv) => sum + inv.amount, 0)
  const overdueAmount = invoices.filter(inv => inv.status === 'overdue').reduce((sum, inv) => sum + inv.amount, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Billing & Invoices</h1>
          <p className="text-gray-600">Manage invoices, payments, and billing for arrangements</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Create Invoice
          </Button>
        </div>
      </div>

      {/* Billing Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Collected payments
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${pendingAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting payment
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${overdueAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Past due date
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invoices</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{invoices.length}</div>
            <p className="text-xs text-muted-foreground">
              All invoices
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium">Filter by status:</span>
            <div className="flex items-center space-x-2">
              <Button
                variant={selectedStatus === 'all' ? 'default' : 'outline'}
                onClick={() => setSelectedStatus('all')}
                size="sm"
              >
                All
              </Button>
              <Button
                variant={selectedStatus === 'pending' ? 'default' : 'outline'}
                onClick={() => setSelectedStatus('pending')}
                size="sm"
              >
                Pending
              </Button>
              <Button
                variant={selectedStatus === 'paid' ? 'default' : 'outline'}
                onClick={() => setSelectedStatus('paid')}
                size="sm"
              >
                Paid
              </Button>
              <Button
                variant={selectedStatus === 'overdue' ? 'default' : 'outline'}
                onClick={() => setSelectedStatus('overdue')}
                size="sm"
              >
                Overdue
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle>Invoices</CardTitle>
          <CardDescription>
            {filteredInvoices.length} invoices found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredInvoices.map(invoice => (
              <div key={invoice.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-1">
                      <h3 className="font-medium">{invoice.id}</h3>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(invoice.status)}
                        <Badge className={getStatusColor(invoice.status)}>
                          {invoice.status}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{invoice.customerName}</p>
                    <div className="flex items-center space-x-6 text-sm text-gray-500">
                      <span>Arrangement: {invoice.arrangementId}</span>
                      <span>Created: {new Date(invoice.createdDate).toLocaleDateString()}</span>
                      <span>Due: {new Date(invoice.dueDate).toLocaleDateString()}</span>
                      {invoice.paymentMethod && (
                        <span>Method: {invoice.paymentMethod}</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="text-lg font-medium">${invoice.amount.toLocaleString()}</div>
                    <div className="text-sm text-gray-500">{invoice.items.length} items</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      PDF
                    </Button>
                    {invoice.status === 'pending' && (
                      <Button variant="outline" size="sm">
                        <Send className="h-4 w-4 mr-1" />
                        Send
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <CreditCard className="h-5 w-5 mr-2" />
            Payment Methods
          </CardTitle>
          <CardDescription>
            Configure accepted payment methods and processing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <CreditCard className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="font-medium">Credit Cards</p>
                    <p className="text-sm text-gray-600">Visa, MasterCard, American Express</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800">Enabled</Badge>
              </div>
              
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <DollarSign className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="font-medium">Bank Transfer</p>
                    <p className="text-sm text-gray-600">Direct bank transfers</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800">Enabled</Badge>
              </div>
              
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="font-medium">Check</p>
                    <p className="text-sm text-gray-600">Physical check payments</p>
                  </div>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800">Manual</Badge>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-medium">Payment Settings</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Auto-send invoices</span>
                  <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Payment reminders</span>
                  <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Late fees</span>
                  <Badge className="bg-yellow-100 text-yellow-800">Manual</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Payment plans</span>
                  <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
