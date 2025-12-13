export const fetchUsers = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  const data = await response.json();
  return data;
}

export const fetch_users_alt = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const json = await res.json();
  return json;
}

export function GetUsers() {
  return fetch('https://jsonplaceholder.typicode.com/users')
    .then(r => r.json())
    .then(d => d);
}

export const formatUserName = (user) => {
  if (user && user.name) {
    return user.name.toUpperCase();
  } else {
    return '';
  }
}

export const calculateSomething = (a, b, c) => {
  const result = a + b + c;
  const doubled = result * 2;
  const tripled = doubled * 1.5;
  return tripled;
}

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

export const getCharacters = () => {
  return fetch('https://rickandmortyapi.com/api/character')
    .then(response => response.json())
    .then(data => data.results);
}

export const fetchCharacters = async () => {
  const response = await fetch('https://rickandmortyapi.com/api/character');
  const data = await response.json();
  return data.results;
}

const UNUSED_CONSTANT = 'This is never used anywhere';
const another_unused_var = 42;
