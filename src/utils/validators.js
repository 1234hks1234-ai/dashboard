
// Check if email format is valid
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Check if phone number is valid
export function isValidPhone(phone) {
  return /^\d{10,15}$/.test(phone);
}

// Username: letters, digits, underscore, 3–20 characters
export function isValidUsername(username) {
  return /^[a-zA-Z0-9_]{3,20}$/.test(username);
}

// Check if a value is not empty
export function isNotEmpty(value) {
  return String(value ?? '').trim().length > 0;
}

// Validate all user form fields
export function validateUserForm(values) {
  const errors = {};

  if (!isNotEmpty(values.name)) {
    errors.name = 'Name is required';
  }

  if (!isValidEmail(values.email || '')) {
    errors.email = 'Enter a valid email address';
  }

  if (!isValidUsername(values.username || '')) {
    errors.username = 'Username must be 3–20 characters (letters, numbers, underscores)';
  }

  if (!isValidPhone(values.phone || '')) {
    errors.phone = 'Phone must contain 10–15 digits';
  }

  return errors;
}
