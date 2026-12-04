import type { Access, FieldAccess } from 'payload'

type Role = 'admin' | 'editor'
type MaybeUser = { roles?: Role[] | null } | null | undefined

const hasRole = (user: MaybeUser, role: Role) => Boolean(user?.roles?.includes(role))

/** Any signed-in studio user (admin or editor). */
export const loggedIn: Access = ({ req }) => Boolean(req.user)

/** Only admins: user management, settings that can break the site. */
export const adminOnly: Access = ({ req }) => hasRole(req.user as MaybeUser, 'admin')

export const adminOnlyField: FieldAccess = ({ req }) => hasRole(req.user as MaybeUser, 'admin')

/** Public sees published documents only; studio users see drafts too. */
export const publishedOrLoggedIn: Access = ({ req }) => {
  if (req.user) return true
  return { _status: { equals: 'published' } }
}

/** Admins see everyone; editors only see themselves. */
export const adminOrSelf: Access = ({ req }) => {
  const user = req.user as (MaybeUser & { id: number | string }) | null
  if (!user) return false
  if (hasRole(user, 'admin')) return true
  return { id: { equals: user.id } }
}
