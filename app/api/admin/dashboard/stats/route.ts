import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions) as any

    if (!session?.user || session.user.role === 'CUSTOMER') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const funeralHomeId = session.user.funeralHomeId

    if (!funeralHomeId) {
      return NextResponse.json({ message: 'Funeral home not found' }, { status: 400 })
    }

    // Get current date range for monthly stats
    const now = new Date()
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0)

    // Get upcoming services (next 7 days)
    const nextWeek = new Date()
    nextWeek.setDate(nextWeek.getDate() + 7)

    // Parallel queries for better performance
    const [
      totalArrangements,
      pendingArrangements,
      completedArrangements,
      totalRevenue,
      monthlyRevenue,
      upcomingServices,
      lowStockItems,
      totalCustomers
    ] = await Promise.all([
      // Total arrangements
      prisma.arrangement.count({
        where: { funeralHomeId }
      }),

      // Pending arrangements
      prisma.arrangement.count({
        where: { 
          funeralHomeId,
          status: 'PENDING'
        }
      }),

      // Completed arrangements
      prisma.arrangement.count({
        where: { 
          funeralHomeId,
          status: 'COMPLETED'
        }
      }),

      // Total revenue
      prisma.arrangement.aggregate({
        where: { 
          funeralHomeId,
          paymentStatus: { in: ['PAID', 'PARTIAL'] }
        },
        _sum: { totalAmount: true }
      }),

      // Monthly revenue
      prisma.arrangement.aggregate({
        where: { 
          funeralHomeId,
          paymentStatus: { in: ['PAID', 'PARTIAL'] },
          createdAt: {
            gte: startOfMonth,
            lte: endOfMonth
          }
        },
        _sum: { totalAmount: true }
      }),

      // Upcoming services
      prisma.service.count({
        where: {
          arrangement: {
            funeralHomeId
          },
          date: {
            gte: now,
            lte: nextWeek
          }
        }
      }),

      // Low stock items
      prisma.inventoryItem.count({
        where: {
          funeralHomeId,
          stock: { lte: 5 },
          isActive: true
        }
      }),

      // Total customers
      prisma.user.count({
        where: {
          role: 'CUSTOMER',
          arrangements: {
            some: {
              funeralHomeId
            }
          }
        }
      })
    ])

    const stats = {
      totalArrangements,
      pendingArrangements,
      completedArrangements,
      totalRevenue: totalRevenue._sum.totalAmount || 0,
      monthlyRevenue: monthlyRevenue._sum.totalAmount || 0,
      upcomingServices,
      lowStockItems,
      totalCustomers
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error('Error fetching dashboard stats:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
