'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { 
  Heart, 
  User, 
  Settings, 
  LogOut, 
  Calendar, 
  FileText, 
  HelpCircle,
  BarChart3,
  Package,
  DollarSign,
  Users,
  Bell
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { signOut } from 'next-auth/react'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'loading') return

    if (!session) {
      router.push('/auth/signin')
      return
    }
    if (!session?.user) {
      router.push('/auth/login')
      return
    }
    
    if ((session?.user as any)?.role === 'CUSTOMER') {
      router.push('/customer');
      return;
    }
  }, [session, status, router])

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!session || (session.user as any)?.role === 'CUSTOMER') {
    return null
  }

  const handleSignOut = () => {
    signOut({ callbackUrl: '/' })
  }

  const isAdmin = (session?.user as any)?.role === "ADMIN";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Heart className="h-8 w-8 text-primary-600 mr-2" />
              <span className="text-2xl font-bold text-primary-900">AtPeace</span>
              <span className="ml-4 text-sm text-gray-500">Admin Portal</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <span className="text-sm text-gray-600">Welcome, {session.user?.name || 'User'}</span>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <nav className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/admin"
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100"
                  >
                    <BarChart3 className="h-5 w-5 mr-3" />
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin/arrangements"
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100"
                  >
                    <FileText className="h-5 w-5 mr-3" />
                    Arrangements
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin/calendar"
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100"
                  >
                    <Calendar className="h-5 w-5 mr-3" />
                    Calendar
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin/inventory"
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100"
                  >
                    <Package className="h-5 w-5 mr-3" />
                    Inventory
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin/pricing"
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100"
                  >
                    <DollarSign className="h-5 w-5 mr-3" />
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin/billing"
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100"
                  >
                    <DollarSign className="h-5 w-5 mr-3" />
                    Billing & Invoices
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin/reports"
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100"
                  >
                    <BarChart3 className="h-5 w-5 mr-3" />
                    Reports
                  </Link>
                </li>
                {isAdmin && (
                  <>
                    <li>
                      <Link
                        href="/admin/staff"
                        className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100"
                      >
                        <Users className="h-5 w-5 mr-3" />
                        Staff Management
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/admin/settings"
                        className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100"
                      >
                        <Settings className="h-5 w-5 mr-3" />
                        Settings
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </nav>

          {/* Main Content */}
          <main className="flex-1">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
