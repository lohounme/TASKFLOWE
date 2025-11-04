import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAuthenticatedUser } from '@/utils/auth'

// GET /api/tasks - Récupérer les tâches de l'utilisateur
export async function GET(request: NextRequest) {
  try {
    const user = getAuthenticatedUser(request)

    if (!user) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      )
    }

    const tasks = await prisma.task.findMany({
      where: {
        userId: user.userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json({ tasks }, { status: 200 })
  } catch (error) {
    console.error('Get tasks error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des tâches' },
      { status: 500 }
    )
  }
}

// POST /api/tasks - Créer une tâche (maximum 3 tâches actives)
export async function POST(request: NextRequest) {
  try {
    const user = getAuthenticatedUser(request)

    if (!user) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { title, description } = body

    // Validation
    if (!title || title.trim().length === 0) {
      return NextResponse.json(
        { error: 'Le titre est requis' },
        { status: 400 }
      )
    }

    // Check number of active tasks (non-completed)
    const activeTasksCount = await prisma.task.count({
      where: {
        userId: user.userId,
        completed: false,
      },
    })

    if (activeTasksCount >= 3) {
      return NextResponse.json(
        { error: 'Vous ne pouvez avoir que 3 tâches actives simultanément' },
        { status: 400 }
      )
    }

    // Create task
    const task = await prisma.task.create({
      data: {
        title: title.trim(),
        description: description?.trim() || null,
        userId: user.userId,
      },
    })

    return NextResponse.json({ task }, { status: 201 })
  } catch (error) {
    console.error('Create task error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la création de la tâche' },
      { status: 500 }
    )
  }
}
