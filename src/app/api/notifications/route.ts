import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/prisma'
import { NotificationType } from '@prisma/client'

const createNotificationSchema = z.object({
  userId: z.string().min(1),
  message: z.string().min(1).max(500),
  type: z.nativeEnum(NotificationType).default(NotificationType.GENERAL),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const read = searchParams.get('read')
    const type = searchParams.get('type')

    const where: any = {}
    if (userId) where.userId = userId
    if (read !== null) where.read = read === 'true'
    if (type) where.type = type

    const notifications = await db.notification.findMany({
      where: Object.keys(where).length > 0 ? where : undefined,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(notifications, { status: 200 })
  } catch (error) {
    console.error('Error fetching notifications:', error)
    return NextResponse.json(
      { error: 'Failed to fetch notifications' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = createNotificationSchema.parse(body)

    const notification = await db.notification.create({
      data: validatedData,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    })

    return NextResponse.json(notification, { status: 201 })
  } catch (error) {
    console.error('Error creating notification:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create notification' },
      { status: 500 }
    )
  }
}