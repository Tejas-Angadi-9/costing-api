export type ProductStatus = 'draft' | 'approved';

export interface Product {
  id: number;
  name: string;
  category: string;
  season: string;
  status: ProductStatus;
}
