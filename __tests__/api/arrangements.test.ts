import { NextRequest } from 'next/server'
import { GET, POST } from '@/app/api/arrangements/route'
import { prisma } from '@/lib/prisma'

// Mock NextAuth
jest.mock('next-auth', () => ({
  getServerSession: jest.fn(),
}))

// Mock Prisma
jest.mock('@/lib/prisma', () => ({
  prisma: {
    arrangement: {
      findMany: jest.fn(),
      create: jest.fn(),
    },
  },
}))

const mockGetServerSession = require('next-auth').getServerSession

describe('/api/arrangements', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('GET', () => {
    it('should return 401 if user is not authenticated', async () => {
      mockGetServerSession.mockResolvedValue(null)

      const request = new NextRequest('http://localhost:3000/api/arrangements')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(401)
      expect(data.message).toBe('Unauthorized')
    })

    it('should return arrangements for authenticated customer', async () => {
      const mockSession = {
        user: {
          id: 'customer-1',
          role: 'CUSTOMER',
        },
      }

      const mockArrangements = [
        {
          id: 'arrangement-1',
          customerId: 'customer-1',
          serviceType: 'TRADITIONAL_FUNERAL',
          status: 'PENDING',
          totalAmount: 5000,
          createdAt: new Date(),
        },
      ]

      mockGetServerSession.mockResolvedValue(mockSession)
      ;(prisma.arrangement.findMany as jest.Mock).mockResolvedValue(mockArrangements)

      const request = new NextRequest('http://localhost:3000/api/arrangements')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data).toEqual(mockArrangements)
      expect(prisma.arrangement.findMany).toHaveBeenCalledWith({
        where: { customerId: 'customer-1' },
        include: {
          services: true,
          memorialPage: true,
          invoices: true,
        },
        orderBy: { createdAt: 'desc' },
      })
    })

    it('should return arrangements for staff/admin with funeral home filter', async () => {
      const mockSession = {
        user: {
          id: 'staff-1',
          role: 'STAFF',
          funeralHomeId: 'funeral-home-1',
        },
      }

      const mockArrangements = [
        {
          id: 'arrangement-1',
          funeralHomeId: 'funeral-home-1',
          serviceType: 'TRADITIONAL_FUNERAL',
          status: 'PENDING',
          totalAmount: 5000,
          createdAt: new Date(),
        },
      ]

      mockGetServerSession.mockResolvedValue(mockSession)
      ;(prisma.arrangement.findMany as jest.Mock).mockResolvedValue(mockArrangements)

      const request = new NextRequest('http://localhost:3000/api/arrangements')
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data).toEqual(mockArrangements)
      expect(prisma.arrangement.findMany).toHaveBeenCalledWith({
        where: { funeralHomeId: 'funeral-home-1' },
        include: {
          customer: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          services: true,
          memorialPage: true,
          invoices: true,
        },
        orderBy: { createdAt: 'desc' },
      })
    })
  })

  describe('POST', () => {
    it('should return 401 if user is not authenticated', async () => {
      mockGetServerSession.mockResolvedValue(null)

      const request = new NextRequest('http://localhost:3000/api/arrangements', {
        method: 'POST',
        body: JSON.stringify({
          serviceType: 'TRADITIONAL_FUNERAL',
          details: { deceasedName: 'John Doe' },
        }),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(401)
      expect(data.message).toBe('Unauthorized')
    })

    it('should create arrangement for authenticated user', async () => {
      const mockSession = {
        user: {
          id: 'customer-1',
          role: 'CUSTOMER',
          funeralHomeId: 'funeral-home-1',
        },
      }

      const mockArrangement = {
        id: 'arrangement-1',
        customerId: 'customer-1',
        funeralHomeId: 'funeral-home-1',
        serviceType: 'TRADITIONAL_FUNERAL',
        status: 'PENDING',
        paymentStatus: 'PENDING',
        totalAmount: 0,
        details: { deceasedName: 'John Doe' },
        createdAt: new Date(),
      }

      mockGetServerSession.mockResolvedValue(mockSession)
      ;(prisma.arrangement.create as jest.Mock).mockResolvedValue(mockArrangement)

      const request = new NextRequest('http://localhost:3000/api/arrangements', {
        method: 'POST',
        body: JSON.stringify({
          serviceType: 'TRADITIONAL_FUNERAL',
          details: { deceasedName: 'John Doe' },
        }),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data).toEqual(mockArrangement)
      expect(prisma.arrangement.create).toHaveBeenCalledWith({
        data: {
          customerId: 'customer-1',
          funeralHomeId: 'funeral-home-1',
          serviceType: 'TRADITIONAL_FUNERAL',
          details: { deceasedName: 'John Doe' },
          status: 'PENDING',
          paymentStatus: 'PENDING',
          totalAmount: 0,
        },
        include: {
          services: true,
          memorialPage: true,
          invoices: true,
        },
      })
    })

    it('should return 400 if required fields are missing', async () => {
      const mockSession = {
        user: {
          id: 'customer-1',
          role: 'CUSTOMER',
        },
      }

      mockGetServerSession.mockResolvedValue(mockSession)

      const request = new NextRequest('http://localhost:3000/api/arrangements', {
        method: 'POST',
        body: JSON.stringify({
          // Missing serviceType and details
        }),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(400)
      expect(data.message).toBe('Missing required fields')
    })
  })
})
