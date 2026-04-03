// Consolidated helper utilities with consistent naming and simplified logic

export const formatDateTime = (dateString) => {
  return new Date(dateString).toLocaleString();
};

export const getStatusColor = (status) => {
  const normalizedStatus = status?.toLowerCase();

  switch (normalizedStatus) {
    case 'alive':
      return '#00b300';
    case 'dead':
      return '#cc0000';
    case 'unknown':
      return '#999';
    default:
      return '#ccc';
  }
};

export const validateEmail = (email) => {
  return email?.includes('@') && email?.includes('.');
};

export const truncateString = (str, maxLength) => {
  if (str && str.length > maxLength) {
    return str.substring(0, maxLength) + '...';
  }
  return str;
};
