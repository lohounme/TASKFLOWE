import { NextRequest, NextResponse } from 'next/server'
import { getAuthenticatedUser } from '@/utils/auth'

export async function POST(request: NextRequest) {
  try {
    const user = getAuthenticatedUser(request)

    if (!user) {
      return NextResponse.json(
        { error: 'Non authentifié' },
        { status: 401 }
      )
    }

    // In a stateless JWT system, logout is typically handled client-side
    // by removing the token. If you need server-side token invalidation,
    // you would maintain a token blacklist in Redis or a database.

    return NextResponse.json(
      { message: 'Déconnexion réussie' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Logout error:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la déconnexion' },
      { status: 500 }
    )
  }
}
