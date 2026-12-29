// Validation rules for the Lakeside Cycles practice contact form.
export const NAME_MIN = 2;
export const NAME_MAX = 80;
export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 1000;
export const SUBJECTS = ['repair', 'booking', 'shop', 'other'];
export const FIELDS = ['name', 'email', 'subject', 'message'];

export function checkName(value) {
  const name = String(value ?? '').trim();
  if (!name) return 'Enter your name';
  if (name.length < NAME_MIN) return `Your name needs at least ${NAME_MIN} characters`;
  if (name.length > NAME_MAX) return `Your name can have at most ${NAME_MAX} characters`;
  return '';
}

export function checkEmail(value) {
  const email = String(value ?? '').trim();
  if (!email) return 'Enter your email address';
  if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(email)) {
    return 'Enter an email address like name@example.com';
  }
  return '';
}

export function checkSubject(value) {
  return SUBJECTS.includes(String(value ?? '')) ? '' : 'Choose what your message is about';
}

export function checkMessage(value) {
  const message = String(value ?? '').trim();
  const length = message.length;
  if (length === 0) return 'Write your message';
  if (length < MESSAGE_MIN) return `Write at least ${MESSAGE_MIN} characters (you have ${length})`;
  if (length > MESSAGE_MAX) return `Make it ${MESSAGE_MAX} characters or fewer (you have ${length})`;
  return '';
}

export const CHECKS = { name: checkName, email: checkEmail, subject: checkSubject, message: checkMessage };

export function checkForm(values = {}) {
  const errors = {};
  for (const field of FIELDS) {
    const message = CHECKS[field](values[field] ?? '');
    if (message) errors[field] = message;
  }
  return errors;
}

export function summaryText(errors) {
  const count = Object.keys(errors).length;
  if (count === 0) return '';
  return count === 1 ? 'There is 1 problem with the form' : `There are ${count} problems with the form`;
}

export function charactersLeft(text, max) {
  const difference = max - String(text ?? '').trim().length;
  if (difference > 1) return `${difference} characters left`;
  if (difference === 1) return '1 character left';
  if (difference === 0) return '0 characters left';
  const tooMany = Math.abs(difference);
  return tooMany === 1 ? '1 character too many' : `${tooMany} characters too many`;
}
