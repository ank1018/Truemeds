import { baseApi } from '../../store/api/baseApi';
import type { Post } from './home.types';

export type Comment = {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
};

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';
const COMMENTS_URL = 'https://jsonplaceholder.typicode.com/comments?postId=1';
const REST_TTL_MS = 5 * 60 * 1000;

export const homeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPosts: builder.query<Post[], void>({
      query: () => ({
        type: 'REST' as const,
        url: POSTS_URL,
        ttl: REST_TTL_MS,
      }),
      providesTags: ['Posts'],
    }),
    getComments: builder.query<Comment[], void>({
      query: () => ({
        type: 'REST' as const,
        url: COMMENTS_URL,
        ttl: REST_TTL_MS,
      }),
      providesTags: ['Comments'],
    }),
  }),
});

export const { useGetPostsQuery, useGetCommentsQuery } = homeApi;
