import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions) as any

    if (!session?.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    let arrangements

    if (session.user.role === 'CUSTOMER') {
      // Customers can only see their own arrangements
      arrangements = await prisma.arrangement.findMany({
        where: {
          customerId: session.user.id
        },
        include: {
          services: true,
          memorialPage: true,
          invoices: true
        },
        orderBy: {
          createdAt: 'desc'
        }
      })
    } else {
      // Staff and admins can see all arrangements for their funeral home
      arrangements = await prisma.arrangement.findMany({
        where: {
          funeralHomeId: session.user.funeralHomeId
        },
        include: {
          customer: {
            select: {
              id: true,
              name: true,
              email: true
            }
          },
          services: true,
          memorialPage: true,
          invoices: true
        },
        orderBy: {
          createdAt: 'desc'
        }
      })
    }

    return NextResponse.json(arrangements)
  } catch (error) {
    console.error('Error fetching arrangements:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions) as any

    if (!session?.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const {
      serviceType,
      details,
      funeralHomeId
    } = body

    // Validate required fields
    if (!serviceType || !details) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create arrangement
    const arrangement = await prisma.arrangement.create({
      data: {
        customerId: session.user.id,
        funeralHomeId: funeralHomeId || session.user.funeralHomeId,
        serviceType,
        details,
        documents: '',
        status: 'PENDING',
        paymentStatus: 'PENDING',
        totalAmount: 0
      },
      include: {
        services: true,
        memorialPage: true,
        invoices: true
      }
    })

    return NextResponse.json(arrangement, { status: 201 })
  } catch (error) {
    console.error('Error creating arrangement:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
