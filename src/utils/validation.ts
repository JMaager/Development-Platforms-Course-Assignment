// Email validation helper
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password validation helper
export const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};

// Check if required fields are present
export const validateRequired = (fields: Record<string, any>): string | null => {
  for (const [key, value] of Object.entries(fields)) {
    if (!value) {
      const fieldName = key.charAt(0).toUpperCase() + key.slice(1);
      return `${fieldName} is required`;
    }
  }
  return null;
};

// Validate minimum length
export const validateMinLength = (
  value: string, 
  minLength: number, 
  fieldName: string
): string | null => {
  if (value.trim().length < minLength) {
    return `${fieldName} must be at least ${minLength} characters long`;
  }
  return null;
};
