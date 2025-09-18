import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Create funeral home
  const funeralHome = await prisma.funeralHome.create({
    data: {
      name: 'AtPeace Funeral Home',
      address: '123 Memorial Drive, Peaceful Valley, CA 90210',
      phone: '(555) 123-4567',
      email: 'info@atpeace.com',
      website: 'https://atpeace.com',
      branding: JSON.stringify({
        primaryColor: '#64748b',
        secondaryColor: '#facc15',
        logo: '/logo.png'
      }),
      settings: JSON.stringify({
        timezone: 'America/Los_Angeles',
        currency: 'USD',
        defaultServiceType: 'TRADITIONAL_FUNERAL'
      })
    }
  })

  console.log('✅ Created funeral home:', funeralHome.name)

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12)
  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@atpeace.com',
      passwordHash: adminPassword,
      role: 'ADMIN',
      funeralHomeId: funeralHome.id
    }
  })

  console.log('✅ Created admin user:', admin.email)

  // Create staff user
  const staffPassword = await bcrypt.hash('staff123', 12)
  const staff = await prisma.user.create({
    data: {
      name: 'Staff Member',
      email: 'staff@atpeace.com',
      passwordHash: staffPassword,
      role: 'STAFF',
      funeralHomeId: funeralHome.id
    }
  })

  console.log('✅ Created staff user:', staff.email)

  // Create customer user
  const customerPassword = await bcrypt.hash('customer123', 12)
  const customer = await prisma.user.create({
    data: {
      name: 'John Smith',
      email: 'john.smith@email.com',
      passwordHash: customerPassword,
      role: 'CUSTOMER'
    }
  })

  console.log('✅ Created customer user:', customer.email)

  // Create inventory items
  const inventoryItems = [
    {
      name: 'Oak Traditional Casket',
      category: 'CASKET',
      description: 'Beautiful oak casket with brass handles',
      price: 3500.00,
      stock: 5
    },
    {
      name: 'Cherry Wood Casket',
      category: 'CASKET',
      description: 'Premium cherry wood casket',
      price: 4500.00,
      stock: 3
    },
    {
      name: 'Ceramic Memorial Urn',
      category: 'URN',
      description: 'Handcrafted ceramic urn with personalized engraving',
      price: 250.00,
      stock: 10
    },
    {
      name: 'Bronze Memorial Urn',
      category: 'URN',
      description: 'Elegant bronze urn with custom inscription',
      price: 450.00,
      stock: 8
    },
    {
      name: 'Sympathy Flower Arrangement',
      category: 'FLOWERS',
      description: 'Beautiful mixed flower arrangement',
      price: 150.00,
      stock: 20
    },
    {
      name: 'Memorial Service Program',
      category: 'STATIONERY',
      description: 'Custom printed memorial service programs',
      price: 2.50,
      stock: 1000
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

  // Create sample arrangement
  const arrangement = await prisma.arrangement.create({
    data: {
      customerId: customer.id,
      funeralHomeId: funeralHome.id,
      serviceType: 'TRADITIONAL_FUNERAL',
      status: 'IN_PROGRESS',
      paymentStatus: 'PARTIAL',
      totalAmount: 8500.00,
      details: JSON.stringify({
        deceasedName: 'Jane Smith',
        dateOfBirth: '1950-03-15',
        dateOfDeath: '2024-01-15',
        serviceDate: '2024-01-25',
        serviceTime: '14:00',
        location: 'AtPeace Funeral Home Chapel',
        specialRequests: 'Please include her favorite flowers - roses',
        familyContact: {
          name: 'John Smith',
          phone: '(555) 987-6543',
          email: 'john.smith@email.com'
        }
      }),
      documents: 'death-certificate.pdf,obituary-draft.pdf'
    }
  })

  console.log('✅ Created sample arrangement')

  // Create service for the arrangement
  await prisma.service.create({
    data: {
      arrangementId: arrangement.id,
      type: 'TRADITIONAL_FUNERAL',
      date: new Date('2024-01-25T14:00:00Z'),
      location: 'AtPeace Funeral Home Chapel',
      description: 'Traditional funeral service for Jane Smith'
    }
  })

  console.log('✅ Created service')

  // Create memorial page
  await prisma.memorialPage.create({
    data: {
      arrangementId: arrangement.id,
      title: 'In Loving Memory of Jane Smith',
      slug: 'jane-smith-1950-2024',
      content: `<p>Jane Smith was a beloved mother, grandmother, and friend who touched the lives of everyone she met.</p><p>Born on March 15, 1950, Jane dedicated her life to her family and community. She was known for her warm smile, kind heart, and delicious homemade pies.</p><p>Jane is survived by her loving husband John, her three children, and seven grandchildren who will miss her dearly.</p><p>Her memory will live on in the hearts of all who knew and loved her.</p>`,
      photos: 'jane-smith-1.jpg,jane-smith-2.jpg',
      guestbookEntries: JSON.stringify([
        {
          name: 'Mary Johnson',
          message: 'Jane was such a wonderful person. She will be deeply missed.',
          date: '2024-01-16T10:30:00Z'
        },
        {
          name: 'Robert Davis',
          message: 'My deepest condolences to the family. Jane was a true friend.',
          date: '2024-01-16T14:20:00Z'
        }
      ]),
      isPublic: true
    }
  })

  console.log('✅ Created memorial page')

  // Create invoice
  await prisma.invoice.create({
    data: {
      arrangementId: arrangement.id,
      amount: 8500.00,
      status: 'PENDING',
      dueDate: new Date('2024-02-15T00:00:00Z')
    }
  })

  console.log('✅ Created invoice')

  console.log('🎉 Seed completed successfully!')
  console.log('\n📋 Test Accounts:')
  console.log('Admin: admin@atpeace.com / admin123')
  console.log('Staff: staff@atpeace.com / staff123')
  console.log('Customer: john.smith@email.com / customer123')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
