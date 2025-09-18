'use client'

import { useSession } from 'next-auth/react'
import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { DollarSign, Plus, Edit, Trash2, Package } from 'lucide-react'

interface PricingItem {
  id: string
  name: string
  category: 'service' | 'merchandise' | 'addon'
  description: string
  cost: number
  price: number
  markup: number
  isActive: boolean
}

export default function PricingPage() {
  const { data: session } = useSession()
  const [isEditing, setIsEditing] = useState(false)
  const [editingItem, setEditingItem] = useState<PricingItem | null>(null)
  
  // Mock data
  const [pricingItems, setPricingItems] = useState<PricingItem[]>([
    {
      id: '1',
      name: 'Basic Services Fee',
      category: 'service',
      description: 'Professional services of funeral director and staff',
      cost: 2000,
      price: 2500,
      markup: 25,
      isActive: true
    },
    {
      id: '2',
      name: 'Premium Oak Casket',
      category: 'merchandise',
      description: 'Solid oak casket with bronze handles',
      cost: 2500,
      price: 3500,
      markup: 40,
      isActive: true
    },
    {
      id: '3',
      name: 'Flower Arrangement',
      category: 'merchandise',
      description: 'Standing spray with seasonal flowers',
      cost: 80,
      price: 120,
      markup: 50,
      isActive: true
    },
    {
      id: '4',
      name: 'Memorial Service',
      category: 'service',
      description: 'Additional memorial service coordination',
      cost: 600,
      price: 800,
      markup: 33,
      isActive: false
    }
  ])

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'service':
        return 'bg-blue-100 text-blue-800'
      case 'merchandise':
        return 'bg-green-100 text-green-800'
      case 'addon':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handleEdit = (item: PricingItem) => {
    setEditingItem(item)
    setIsEditing(true)
  }

  const handleSave = () => {
    // Save logic here
    setIsEditing(false)
    setEditingItem(null)
  }

  const handleDelete = (id: string) => {
    setPricingItems(prev => prev.filter(item => item.id !== id))
  }

  const totalRevenue = pricingItems.reduce((sum, item) => sum + item.price, 0)
  const totalCost = pricingItems.reduce((sum, item) => sum + item.cost, 0)
  const averageMarkup = pricingItems.length > 0 ? 
    pricingItems.reduce((sum, item) => sum + item.markup, 0) / pricingItems.length : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pricing Management</h1>
          <p className="text-gray-600">Set prices for services, merchandise, and add-ons</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Pricing Item
        </Button>
      </div>

      {/* Pricing Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pricingItems.length}</div>
            <p className="text-xs text-muted-foreground">
              Pricing items
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Potential revenue
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Cost</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalCost.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Total cost
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Markup</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageMarkup.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              Average markup
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Pricing Items */}
      <Card>
        <CardHeader>
          <CardTitle>Pricing Items</CardTitle>
          <CardDescription>
            Manage your service and merchandise pricing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pricingItems.map(item => (
              <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Package className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-1">
                      <h3 className="font-medium">{item.name}</h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(item.category)}`}>
                        {item.category}
                      </span>
                      {!item.isActive && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          Inactive
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                    <div className="flex items-center space-x-6 text-sm">
                      <span className="text-gray-500">Cost: <span className="font-medium">${item.cost.toLocaleString()}</span></span>
                      <span className="text-gray-500">Price: <span className="font-medium">${item.price.toLocaleString()}</span></span>
                      <span className="text-gray-500">Markup: <span className="font-medium">{item.markup}%</span></span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(item)}>
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleDelete(item.id)}>
                    <Trash2 className="h-4 w-4 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Edit Modal */}
      {isEditing && editingItem && (
        <Card className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Edit Pricing Item</CardTitle>
              <CardDescription>
                Update the pricing details for {editingItem.name}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Item Name</Label>
                <Input
                  id="name"
                  defaultValue={editingItem.name}
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  defaultValue={editingItem.description}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cost">Cost</Label>
                  <Input
                    id="cost"
                    type="number"
                    defaultValue={editingItem.cost}
                  />
                </div>
                <div>
                  <Label htmlFor="price">Price</Label>
                  <Input
                    id="price"
                    type="number"
                    defaultValue={editingItem.price}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  defaultValue={editingItem.category}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="service">Service</option>
                  <option value="merchandise">Merchandise</option>
                  <option value="addon">Add-on</option>
                </select>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSave}>
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </Card>
      )}

      {/* Pricing Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle>Pricing Guidelines</CardTitle>
          <CardDescription>
            Best practices for funeral home pricing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium mb-2">Service Pricing</h3>
              <p className="text-sm text-gray-600">
                Services typically have lower markup percentages (20-30%) as they represent your core expertise and labor costs.
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-2">Merchandise Pricing</h3>
              <p className="text-sm text-gray-600">
                Merchandise like caskets and urns can have higher markup percentages (40-60%) to account for storage, handling, and profit margins.
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-2">Add-on Services</h3>
              <p className="text-sm text-gray-600">
                Add-on services like flower arrangements and memorial products typically have moderate markup percentages (30-50%).
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
