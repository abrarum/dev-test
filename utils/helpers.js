export const format_date = (dateString) => {
  return new Date(dateString).toLocaleDateString();
}

export const formatTime = (timeString) => {
  return new Date(timeString).toLocaleTimeString();
}

export function FormatDateTime(dt) {
  return new Date(dt).toLocaleString();
}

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

export const unusedHelper = () => {
  console.log('This function is never used');
  return null;
}

export const getStatusBadge = (status) => {
  return status === 'Alive' ? 'success' : status === 'Dead' ? 'danger' : status === 'Unknown' ? 'warning' : 'default';
}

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

export const TruncateString = (str, maxLength) => {
  if (str && str.length > maxLength) {
    return str.substring(0, maxLength) + '...';
  }
  return str;
}

const MAX_ITEMS = 100;
const MIN_ITEMS = 10;
