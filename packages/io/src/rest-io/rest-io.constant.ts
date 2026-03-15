/** HTTP methods for REST IO. */
export const RestMethod = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  DELETE: 'DELETE',
  PATCH: 'PATCH',
} as const;

export type RestMethodType = (typeof RestMethod)[keyof typeof RestMethod];
