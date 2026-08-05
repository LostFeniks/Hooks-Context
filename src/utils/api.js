const BASE_URL = 'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data';

export const fetchUsers = async () => {
  const response = await fetch(`${BASE_URL}/users.json`);
  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }
  return response.json();
};

export const fetchUserDetails = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}.json`);
  if (!response.ok) {
    throw new Error('Failed to fetch user details');
  }
  return response.json();
};