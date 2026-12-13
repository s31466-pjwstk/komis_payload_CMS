import type { Access, FieldAccess } from 'payload'

type UserWithRole = {
  role?: 'admin' | 'staff' | null
}

const getRole = (user: unknown): 'admin' | 'staff' | undefined => {
  if (!user || typeof user !== 'object') return undefined
  return (user as UserWithRole).role ?? undefined
}

export const isAdmin: Access = ({ req: { user } }) => {
  return getRole(user) === 'admin'
}

export const isAdminOrStaff: Access = ({ req: { user } }) => {
  const role = getRole(user)
  return role === 'admin' || role === 'staff'
}

export const isAdminFieldLevel: FieldAccess = ({ req: { user } }) => {
  return getRole(user) === 'admin'
}