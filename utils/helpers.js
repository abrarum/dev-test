// Messy helper functions with inconsistent naming

// snake_case naming
export const format_date = (dateString) => {
  return new Date(dateString).toLocaleDateString();
}

// camelCase naming
export const formatTime = (timeString) => {
  return new Date(timeString).toLocaleTimeString();
}

// PascalCase naming (inconsistent!)
export function FormatDateTime(dt) {
  return new Date(dt).toLocaleString();
}

// Overly complex function that could be simplified
export const getStatusColor = (status) => {
  let color;
  if (status === 'Alive' || status === 'alive') {
    color = '#00b300';
  } else {
    if (status === 'Dead' || status === 'dead') {
      color = '#cc0000';
    } else {
      if (status === 'Unknown' || status === 'unknown') {
        color = '#999';
      } else {
        color = '#ccc';
      }
    }
  }
  return color;
}

// Unused export
export const unusedHelper = () => {
  console.log('This function is never used');
  return null;
}

// Another messy function with nested ternaries
export const getStatusBadge = (status) => {
  return status === 'Alive' ? 'success' : status === 'Dead' ? 'danger' : status === 'Unknown' ? 'warning' : 'default';
}

// Copy-pasted logic from somewhere else
export const validateEmail = (email) => {
  if (email) {
    if (email.length > 0) {
      if (email.includes('@')) {
        if (email.includes('.')) {
          return true;
        }
      }
    }
  }
  return false;
}

// Inconsistent capitalization
export const TruncateString = (str, maxLength) => {
  if (str && str.length > maxLength) {
    return str.substring(0, maxLength) + '...';
  }
  return str;
}

// Unused constant
const MAX_ITEMS = 100;
const MIN_ITEMS = 10;
