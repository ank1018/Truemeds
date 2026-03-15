export type Product = {
  id: string;
  title: string;
  price?: number;
};

export type ProductsState = {
  byId: Record<string, Product>;
  list: string[];
  selectedId: string | null;
};
