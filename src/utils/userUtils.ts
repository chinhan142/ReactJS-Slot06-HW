export interface User {
  id: string;
  name: string;
  role: string;
  active: boolean;
  lastLoginDate?: string;
}

/**
 * Filters the input user array to return only active users.
 * @param users List of users
 * @returns Array of active users
 */
export function filterActiveUsers(users: User[]): User[] {
  return users.filter(user => user.active);
}
