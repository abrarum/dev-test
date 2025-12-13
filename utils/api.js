// Messy utility functions with inconsistent naming and unused code

// fetch users - duplicated logic!
export const fetchUsers = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  const data = await response.json();
  return data;
}

// fetch_users_alt - inconsistent naming with snake_case!
export const fetch_users_alt = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const json = await res.json();
  return json;
}

// GetUsers - inconsistent PascalCase!
export function GetUsers() {
  return fetch('https://jsonplaceholder.typicode.com/users')
    .then(r => r.json())
    .then(d => d);
}

// Unused function that's never imported anywhere
export const formatUserName = (user) => {
  if (user && user.name) {
    return user.name.toUpperCase();
  } else {
    return '';
  }
}

// Another unused function
export const calculateSomething = (a, b, c) => {
  const result = a + b + c;
  const doubled = result * 2;
  const tripled = doubled * 1.5;
  return tripled;
}

// Messy function with poor logic
export const checkUserStatus = (user) => {
  if (user) {
    if (user.id) {
      if (user.id > 0) {
        if (user.name) {
          if (user.name.length > 0) {
            return true;
          } else {
            return false;
          }
        } else {
          return false;
        }
      } else {
        return false;
      }
    } else {
      return false;
    }
  } else {
    return false;
  }
}

// Duplicate fetch logic - copy-pasted!
export const getCharacters = () => {
  return fetch('https://rickandmortyapi.com/api/character')
    .then(response => response.json())
    .then(data => data.results);
}

// Same logic but slightly different
export const fetchCharacters = async () => {
  const response = await fetch('https://rickandmortyapi.com/api/character');
  const data = await response.json();
  return data.results;
}

// Unused variable
const UNUSED_CONSTANT = 'This is never used anywhere';
const another_unused_var = 42;
