
import { users } from '../data/store';

export async function getUsers() {
  return users;
}

export async function getUserById(id) {
  return users.find(user => user.id === Number(id)) || null;
}

export async function updateUser(id, fields) {
  const user = users.find(user => user.id === Number(id));

  if (!user) {
    throw new Error('User not found');
  }

  Object.assign(user, fields);

  return user;
}

export async function updateRole(id, role) {
  const allowedRoles = ['user', 'creator', 'moderator', 'admin'];

  if (!allowedRoles.includes(role)) {
    throw new Error('Invalid role');
  }

  return updateUser(id, { role });
}

export async function updateStatus(id, status) {
  const allowedStatuses = ['active', 'suspended', 'banned'];

  if (!allowedStatuses.includes(status)) {
    throw new Error('Invalid status');
  }

  return updateUser(id, { status });
}
