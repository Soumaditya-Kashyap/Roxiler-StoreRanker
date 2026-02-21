export function validateName(name) {
  if (!name) return 'Name is required.';
  if (name.length < 20) return 'Name must be at least 20 characters.';
  if (name.length > 60) return 'Name must be at most 60 characters.';
  return '';
}

export function validateEmail(email) {
  if (!email) return 'Email is required.';
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(email)) return 'Invalid email format.';
  return '';
}

export function validatePassword(password) {
  if (!password) return 'Password is required.';
  if (password.length < 8 || password.length > 16) return 'Password must be 8-16 characters.';
  if (!/[A-Z]/.test(password)) return 'Password must include an uppercase letter.';
  if (!/[^a-zA-Z0-9]/.test(password)) return 'Password must include a special character.';
  return '';
}

export function validateAddress(address) {
  if (!address) return 'Address is required.';
  if (address.length > 400) return 'Address must be at most 400 characters.';
  return '';
}
