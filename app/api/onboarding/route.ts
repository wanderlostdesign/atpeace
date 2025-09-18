import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions) as any

    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const {
      businessName,
      businessType,
      address,
      city,
      state,
      zipCode,
      phone,
      email,
      website,
      licenseNumber,
      staffMembers,
      services,
      stripePublishableKey,
      stripeSecretKey,
      bankAccount,
      taxId
    } = body

    // Validate required fields
    if (!businessName || !address || !city || !state || !zipCode || !phone || !email || !licenseNumber) {
      return NextResponse.json(
        { message: 'Missing required business information' },
        { status: 400 }
      )
    }

    // Start transaction
    const result = await prisma.$transaction(async (tx: any) => {
      // Update funeral home information
      const funeralHome = await tx.funeralHome.update({
        where: { id: session.user.funeralHomeId },
        data: {
          name: businessName,
          address: `${address}, ${city}, ${state} ${zipCode}`,
          phone,
          email,
          website,
          settings: JSON.stringify({
            businessType,
            licenseNumber,
            bankAccount,
            taxId,
            stripePublishableKey,
            stripeSecretKey
          })
        }
      })

      // Create staff members
      const createdStaff = []
      for (const staff of staffMembers) {
        if (staff.name && staff.email) {
          // Check if user already exists
          const existingUser = await tx.user.findUnique({
            where: { email: staff.email }
          })

          if (!existingUser) {
            const hashedPassword = await bcrypt.hash('tempPassword123', 12)
            
            const user = await tx.user.create({
              data: {
                name: staff.name,
                email: staff.email,
                passwordHash: hashedPassword,
                role: staff.role || 'STAFF',
                funeralHomeId: session.user.funeralHomeId
              }
            })
            createdStaff.push(user)
          }
        }
      }

      // Create inventory items from services
      const createdServices = []
      for (const service of services) {
        if (service.name && service.price) {
          const inventoryItem = await tx.inventoryItem.create({
            data: {
              funeralHomeId: session.user.funeralHomeId,
              name: service.name,
              category: service.category || 'SERVICE',
              price: service.price,
              stock: -1, // Unlimited stock for services
              description: `Service: ${service.name}`
            }
          })
          createdServices.push(inventoryItem)
        }
      }

      return {
        funeralHome,
        staff: createdStaff,
        services: createdServices
      }
    })

    // Send welcome emails to staff members
    // This would integrate with your email service
    // await sendWelcomeEmails(result.staff)

    return NextResponse.json({
      message: 'Onboarding completed successfully',
      data: result
    })
  } catch (error) {
    console.error('Onboarding error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
