
export function canManageUsers(role) {
  return role === 'admin';
}

export function canModerate(role) {
  return role === 'admin' || role === 'moderator';
}

export function canViewActivityLog(role) {
  return role === 'admin';
}
