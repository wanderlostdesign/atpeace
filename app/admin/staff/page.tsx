'use client'

import { useSession } from 'next-auth/react'
import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Users, Plus, Edit, Trash2, Mail, Phone, Shield, UserCheck } from 'lucide-react'

interface StaffMember {
  id: string
  name: string
  email: string
  phone: string
  role: 'ADMIN' | 'STAFF' | 'MANAGER'
  status: 'active' | 'inactive' | 'pending'
  lastLogin: string
  permissions: string[]
  arrangementsHandled: number
}

export default function StaffPage() {
  const { data: session } = useSession()
  const [isAddingStaff, setIsAddingStaff] = useState(false)
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null)
  
  // Mock data
  const [staffMembers, setStaffMembers] = useState<StaffMember[]>([
    {
      id: '1',
      name: 'Sarah Mitchell',
      email: 'sarah@atpeace.com',
      phone: '(555) 123-4567',
      role: 'ADMIN',
      status: 'active',
      lastLogin: '2024-01-15',
      permissions: ['arrangements', 'billing', 'inventory', 'reports', 'staff'],
      arrangementsHandled: 45
    },
    {
      id: '2',
      name: 'Michael Chen',
      email: 'michael@atpeace.com',
      phone: '(555) 234-5678',
      role: 'MANAGER',
      status: 'active',
      lastLogin: '2024-01-14',
      permissions: ['arrangements', 'billing', 'inventory'],
      arrangementsHandled: 32
    },
    {
      id: '3',
      name: 'Lisa Rodriguez',
      email: 'lisa@atpeace.com',
      phone: '(555) 345-6789',
      role: 'STAFF',
      status: 'active',
      lastLogin: '2024-01-15',
      permissions: ['arrangements'],
      arrangementsHandled: 28
    },
    {
      id: '4',
      name: 'David Thompson',
      email: 'david@atpeace.com',
      phone: '(555) 456-7890',
      role: 'STAFF',
      status: 'pending',
      lastLogin: 'Never',
      permissions: ['arrangements'],
      arrangementsHandled: 0
    }
  ])

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return 'bg-red-100 text-red-800'
      case 'MANAGER':
        return 'bg-blue-100 text-blue-800'
      case 'STAFF':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-gray-100 text-gray-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handleAddStaff = () => {
    setIsAddingStaff(true)
  }

  const handleEditStaff = (staff: StaffMember) => {
    setEditingStaff(staff)
  }

  const handleDeleteStaff = (id: string) => {
    setStaffMembers(prev => prev.filter(staff => staff.id !== id))
  }

  const activeStaff = staffMembers.filter(staff => staff.status === 'active').length
  const totalArrangements = staffMembers.reduce((sum, staff) => sum + staff.arrangementsHandled, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Staff Management</h1>
          <p className="text-gray-600">Manage staff members, roles, and permissions</p>
        </div>
        <Button onClick={handleAddStaff}>
          <Plus className="h-4 w-4 mr-2" />
          Add Staff Member
        </Button>
      </div>

      {/* Staff Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Staff</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{staffMembers.length}</div>
            <p className="text-xs text-muted-foreground">
              Staff members
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Staff</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeStaff}</div>
            <p className="text-xs text-muted-foreground">
              Currently active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {staffMembers.filter(staff => staff.status === 'pending').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Awaiting activation
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Arrangements</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalArrangements}</div>
            <p className="text-xs text-muted-foreground">
              Handled by staff
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Staff List */}
      <Card>
        <CardHeader>
          <CardTitle>Staff Members</CardTitle>
          <CardDescription>
            Manage your team members and their access levels
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {staffMembers.map(staff => (
              <div key={staff.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-1">
                      <h3 className="font-medium">{staff.name}</h3>
                      <Badge className={getRoleColor(staff.role)}>
                        {staff.role}
                      </Badge>
                      <Badge className={getStatusColor(staff.status)}>
                        {staff.status}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-6 text-sm text-gray-600">
                      <span className="flex items-center">
                        <Mail className="h-4 w-4 mr-1" />
                        {staff.email}
                      </span>
                      <span className="flex items-center">
                        <Phone className="h-4 w-4 mr-1" />
                        {staff.phone}
                      </span>
                      <span>Last login: {staff.lastLogin}</span>
                      <span>{staff.arrangementsHandled} arrangements</span>
                    </div>
                    <div className="flex items-center space-x-2 mt-2">
                      {staff.permissions.map(permission => (
                        <Badge key={permission} variant="outline" className="text-xs">
                          {permission}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={() => handleEditStaff(staff)}>
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleDeleteStaff(staff.id)}>
                    <Trash2 className="h-4 w-4 mr-1" />
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add Staff Modal */}
      {isAddingStaff && (
        <Card className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Add Staff Member</CardTitle>
              <CardDescription>
                Create a new staff account
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="John Doe" />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="john@atpeace.com" />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="(555) 123-4567" />
              </div>
              <div>
                <Label htmlFor="role">Role</Label>
                <select
                  id="role"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="STAFF">Staff</option>
                  <option value="MANAGER">Manager</option>
                  <option value="ADMIN">Administrator</option>
                </select>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsAddingStaff(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsAddingStaff(false)}>
                  Add Staff Member
                </Button>
              </div>
            </CardContent>
          </Card>
        </Card>
      )}

      {/* Edit Staff Modal */}
      {editingStaff && (
        <Card className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Edit Staff Member</CardTitle>
              <CardDescription>
                Update {editingStaff.name}'s information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="edit-name">Full Name</Label>
                <Input id="edit-name" defaultValue={editingStaff.name} />
              </div>
              <div>
                <Label htmlFor="edit-email">Email Address</Label>
                <Input id="edit-email" type="email" defaultValue={editingStaff.email} />
              </div>
              <div>
                <Label htmlFor="edit-phone">Phone Number</Label>
                <Input id="edit-phone" type="tel" defaultValue={editingStaff.phone} />
              </div>
              <div>
                <Label htmlFor="edit-role">Role</Label>
                <select
                  id="edit-role"
                  defaultValue={editingStaff.role}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="STAFF">Staff</option>
                  <option value="MANAGER">Manager</option>
                  <option value="ADMIN">Administrator</option>
                </select>
              </div>
              <div>
                <Label htmlFor="edit-status">Status</Label>
                <select
                  id="edit-status"
                  defaultValue={editingStaff.status}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setEditingStaff(null)}>
                  Cancel
                </Button>
                <Button onClick={() => setEditingStaff(null)}>
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </Card>
      )}

      {/* Role Permissions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="h-5 w-5 mr-2" />
            Role Permissions
          </CardTitle>
          <CardDescription>
            Understand what each role can access
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-medium mb-3">Administrator</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Full system access</li>
                <li>• Manage all arrangements</li>
                <li>• Access billing and reports</li>
                <li>• Manage staff and permissions</li>
                <li>• System settings</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-3">Manager</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Manage arrangements</li>
                <li>• Access billing</li>
                <li>• View inventory</li>
                <li>• Generate reports</li>
                <li>• Limited staff management</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-3">Staff</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Create arrangements</li>
                <li>• View assigned arrangements</li>
                <li>• Basic customer management</li>
                <li>• Limited reporting</li>
                <li>• No admin functions</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
