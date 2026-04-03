// Consolidated API utilities with consistent error handling

export const fetchUsers = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!response.ok) throw new Error('Failed to fetch users');
  return response.json();
};

export const fetchUser = async (id) => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (!response.ok) throw new Error('Failed to fetch user');
  return response.json();
};

export const fetchUserPosts = async (userId) => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
  if (!response.ok) throw new Error('Failed to fetch posts');
  return response.json();
};

export const fetchCharacters = async () => {
  const response = await fetch('https://rickandmortyapi.com/api/character');
  if (!response.ok) throw new Error('Failed to fetch characters');
  const data = await response.json();
  return data.results;
};

export const fetchStats = async () => {
  const response = await fetch('/api/stats');
  if (!response.ok) throw new Error('Failed to fetch stats');
  return response.json();
};

export const checkUserStatus = (user) => {
  return user?.id > 0 && user?.name?.length > 0;
};
