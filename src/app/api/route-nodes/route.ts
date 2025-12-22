import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/prisma'

const createRouteNodeSchema = z.object({
  issueId: z.string().min(1),
  userId: z.string().min(1),
  location: z.string().min(1),
  description: z.string().optional(),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const issueId = searchParams.get('issueId')
    const userId = searchParams.get('userId')

    const where: any = {}
    if (issueId) where.issueId = issueId
    if (userId) where.userId = userId

    const routeNodes = await db.routeNode.findMany({
      where: Object.keys(where).length > 0 ? where : undefined,
      include: {
        issue: {
          select: {
            id: true,
            title: true,
            status: true,
          },
        },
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

    return NextResponse.json(routeNodes, { status: 200 })
  } catch (error) {
    console.error('Error fetching route nodes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch route nodes' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = createRouteNodeSchema.parse(body)

    const routeNode = await db.routeNode.create({
      data: validatedData,
      include: {
        issue: {
          select: {
            id: true,
            title: true,
            status: true,
          },
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    })

    return NextResponse.json(routeNode, { status: 201 })
  } catch (error) {
    console.error('Error creating route node:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create route node' },
      { status: 500 }
    )
  }
}