
import { users } from '../data/store';

export async function login(email, password) {
  const user = users.find(
    user =>
      user.email.toLowerCase() === email.toLowerCase() &&
      user.password === password
  );

  if (!user) {
    throw new Error('Invalid email or password');
  }

  if (user.status === 'suspended') {
    throw new Error('Your account is suspended. Please contact support.');
  }

  if (user.status === 'banned') {
    throw new Error('Your account has been banned.');
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    username: user.username,
    role: user.role,
    status: user.status
  };
}

export async function logout() {
  return true;
}
