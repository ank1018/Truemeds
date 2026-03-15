export type CartItem = {
  productId: string;
  quantity: number;
  title?: string;
  price?: number;
};

export type CartState = {
  items: CartItem[];
  itemCount: number;
};
