import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions) as any

    if (!session?.user || !['ADMIN', 'STAFF'].includes(session.user.role)) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const supplierId = searchParams.get('supplierId')

    const orders = await prisma.supplierOrder.findMany({
      where: {
        ...(status && { status }),
        ...(supplierId && { supplierId })
      },
      include: {
        supplier: {
          select: {
            id: true,
            name: true,
            type: true,
            contactName: true,
            phone: true
          }
        },
        arrangement: {
          select: {
            id: true,
            serviceType: true,
            customer: {
              select: {
                name: true,
                email: true
              }
            }
          }
        },
        items: {
          include: {
            product: {
              select: {
                name: true,
                category: true,
                sku: true
              }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(orders)
  } catch (error) {
    console.error('Error fetching supplier orders:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions) as any

    if (!session?.user || !['ADMIN', 'STAFF'].includes(session.user.role)) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const {
      supplierId,
      arrangementId,
      items,
      deliveryDate,
      notes
    } = body

    // Validate required fields
    if (!supplierId || !arrangementId || !items || items.length === 0) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Calculate total amount
    let totalAmount = 0
    for (const item of items) {
      totalAmount += item.quantity * item.unitPrice
    }

    const order = await prisma.supplierOrder.create({
      data: {
        supplierId,
        arrangementId,
        totalAmount,
        deliveryDate: deliveryDate ? new Date(deliveryDate) : null,
        notes,
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalPrice: item.quantity * item.unitPrice,
            specialRequests: item.specialRequests
          }))
        }
      },
      include: {
        supplier: true,
        arrangement: {
          include: {
            customer: true
          }
        },
        items: {
          include: {
            product: true
          }
        }
      }
    })

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error('Error creating supplier order:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
