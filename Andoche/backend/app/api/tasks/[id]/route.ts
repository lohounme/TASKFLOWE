import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAuthenticatedUser } from '@/utils/auth'

// PATCH /api/tasks/:id - Modifier une tâche
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = getAuthenticatedUser(request)

    if (!user) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      )
    }

    const taskId = params.id
    const body = await request.json()
    const { title, description, completed } = body

    // Find task and verify ownership
    const existingTask = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId: user.userId,
      },
    })

    if (!existingTask) {
      return NextResponse.json(
        { error: 'Tâche non trouvée' },
        { status: 404 }
      )
    }

    // Prepare update data
    const updateData: {
      title?: string
      description?: string | null
      completed?: boolean
    } = {}

    if (title !== undefined) {
      if (!title || title.trim().length === 0) {
        return NextResponse.json(
          { error: 'Le titre ne peut pas être vide' },
          { status: 400 }
        )
      }
      updateData.title = title.trim()
    }

    if (description !== undefined) {
      updateData.description = description?.trim() || null
    }

    if (completed !== undefined) {
      updateData.completed = completed

      // If marking as completed, check if we need to enforce the 3-task limit
      // This allows completing tasks to free up slots
      if (completed === false) {
        const activeTasksCount = await prisma.task.count({
          where: {
            userId: user.userId,
            completed: false,
            id: { not: taskId }, // Exclude current task from count
          },
        })

        if (activeTasksCount >= 3) {
          return NextResponse.json(
            { error: 'Vous ne pouvez avoir que 3 tâches actives simultanément' },
            { status: 400 }
          )
        }
      }
    }

    // Update task
    const task = await prisma.task.update({
      where: { id: taskId },
      data: updateData,
    })

    return NextResponse.json({ task }, { status: 200 })
  } catch (error) {
    console.error('Update task error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la modification de la tâche' },
      { status: 500 }
    )
  }
}

// DELETE /api/tasks/:id - Supprimer une tâche
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = getAuthenticatedUser(request)

    if (!user) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      )
    }

    const taskId = params.id

    // Find task and verify ownership
    const existingTask = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId: user.userId,
      },
    })

    if (!existingTask) {
      return NextResponse.json(
        { error: 'Tâche non trouvée' },
        { status: 404 }
      )
    }

    // Delete task
    await prisma.task.delete({
      where: { id: taskId },
    })

    return NextResponse.json(
      { message: 'Tâche supprimée avec succès' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Delete task error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la suppression de la tâche' },
      { status: 500 }
    )
  }
}
