import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST() {
  try {
    console.log('🏠 Creating test funeral home account...')

    // Create test funeral home
    const funeralHome = await prisma.funeralHome.create({
      data: {
        name: 'AtPeace Funeral Home',
        address: '123 Main Street, Anytown, CA 12345',
        phone: '(555) 123-4567',
        email: 'info@atpeace.com',
        website: 'https://www.atpeace.com',
        branding: JSON.stringify({
          primaryColor: '#1e40af',
          secondaryColor: '#64748b',
          logo: '/logo.png'
        }),
        settings: JSON.stringify({
          businessType: 'FUNERAL_HOME',
          licenseNumber: 'FH-12345',
          timezone: 'America/Los_Angeles'
        })
      }
    })

    console.log('✅ Created funeral home:', funeralHome.name)

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 12)
    const adminUser = await prisma.user.create({
      data: {
        name: 'Admin User',
        email: 'admin@atpeace.com',
        passwordHash: hashedPassword,
        role: 'ADMIN',
        funeralHomeId: funeralHome.id
      }
    })

    console.log('✅ Created admin user:', adminUser.email)

    // Create staff user
    const staffPassword = await bcrypt.hash('staff123', 12)
    const staffUser = await prisma.user.create({
      data: {
        name: 'Staff Member',
        email: 'staff@atpeace.com',
        passwordHash: staffPassword,
        role: 'STAFF',
        funeralHomeId: funeralHome.id
      }
    })

    console.log('✅ Created staff user:', staffUser.email)

    // Create sample inventory items
    const inventoryItems = [
      {
        name: 'Traditional Funeral Service',
        category: 'SERVICE',
        price: 5000.00,
        description: 'Complete traditional funeral service including viewing, ceremony, and burial coordination',
        stock: -1
      },
      {
        name: 'Cremation Service',
        category: 'SERVICE',
        price: 2500.00,
        description: 'Direct cremation service with basic urn',
        stock: -1
      },
      {
        name: 'Memorial Service',
        category: 'SERVICE',
        price: 2000.00,
        description: 'Memorial service without body present',
        stock: -1
      },
      {
        name: 'Oak Casket',
        category: 'CASKET',
        price: 3500.00,
        description: 'Solid oak casket with satin interior',
        stock: 5
      },
      {
        name: 'Ceramic Urn',
        category: 'URN',
        price: 150.00,
        description: 'Beautiful ceramic urn for ashes',
        stock: 10
      },
      {
        name: 'Floral Arrangement',
        category: 'FLOWERS',
        price: 200.00,
        description: 'Elegant floral arrangement for service',
        stock: 20
      }
    ]

    for (const item of inventoryItems) {
      await prisma.inventoryItem.create({
        data: {
          ...item,
          funeralHomeId: funeralHome.id
        }
      })
    }

    console.log('✅ Created inventory items')

    // Create sample supplier
    const supplier = await prisma.supplier.create({
      data: {
        name: 'Eternal Flowers',
        type: 'FLORAL',
        contactName: 'Sarah Johnson',
        email: 'orders@eternalflowers.com',
        phone: '(555) 987-6543',
        address: '456 Flower Lane, Garden City, CA 12346',
        website: 'https://www.eternalflowers.com'
      }
    })

    console.log('✅ Created sample supplier:', supplier.name)

    // Create sample supplier products
    const supplierProducts = [
      {
        name: 'Rose Arrangement',
        category: 'FLOWERS',
        price: 150.00,
        description: 'Beautiful rose arrangement in white and pink',
        sku: 'EF-ROSE-001'
      },
      {
        name: 'Lily Bouquet',
        category: 'FLOWERS',
        price: 120.00,
        description: 'Elegant lily bouquet with greenery',
        sku: 'EF-LILY-002'
      },
      {
        name: 'Casket Spray',
        category: 'FLOWERS',
        price: 300.00,
        description: 'Large casket spray with mixed flowers',
        sku: 'EF-CASKET-003'
      }
    ]

    for (const product of supplierProducts) {
      await prisma.supplierProduct.create({
        data: {
          ...product,
          supplierId: supplier.id
        }
      })
    }

    console.log('✅ Created supplier products')

    return NextResponse.json({
      success: true,
      message: 'Test account created successfully!',
      data: {
        funeralHome: {
          name: funeralHome.name,
          id: funeralHome.id
        },
        admin: {
          email: adminUser.email,
          password: 'admin123'
        },
        staff: {
          email: staffUser.email,
          password: 'staff123'
        },
        inventoryItems: inventoryItems.length,
        supplier: {
          name: supplier.name,
          products: supplierProducts.length
        }
      }
    })

  } catch (error) {
    console.error('❌ Error creating test account:', error)
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to create test account',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

