export type HomeProduct = {
  id: string;
  title: string;
  price?: number | null;
};

export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export type HomeState = {
  lastVisitedAt: number | null;
  products: HomeProduct[];
  posts: Post[];
  loading: boolean;
  error: string | null;
  /** Last value read from storage during "Test storage" (for testing Storage IO). */
  storageTestValue: string | null;
};
