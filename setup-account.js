const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: "postgresql://postgres:postgres@localhost:5432/atpeace_db"
    }
  }
})

async function main() {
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

    console.log('\n🎉 Test account setup complete!')
    console.log('\n📋 Test Account Details:')
    console.log('Funeral Home:', funeralHome.name)
    console.log('Admin Email:', adminUser.email)
    console.log('Admin Password: admin123')
    console.log('Staff Email:', staffUser.email)
    console.log('Staff Password: staff123')
    console.log('\n🌐 Access the application at: http://localhost:3000')

  } catch (error) {
    console.error('❌ Error creating test account:', error)
  } finally {
    await prisma.$disconnect()
  }
}

main()

