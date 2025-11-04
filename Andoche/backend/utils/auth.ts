import { NextRequest } from 'next/server'
import { verifyToken, TokenPayload } from './jwt'

export function getAuthToken(request: NextRequest): string | null {
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }
  return authHeader.substring(7)
}

export function getAuthenticatedUser(request: NextRequest): TokenPayload | null {
  const token = getAuthToken(request)
  if (!token) {
    return null
  }
  return verifyToken(token)
}
