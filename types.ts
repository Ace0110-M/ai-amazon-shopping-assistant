
export interface ProductRecommendation {
  name: string;
  description: string;
  reason: string;
  searchKeyword: string;
  price: string;
}

export interface SearchState {
  status: 'idle' | 'loading' | 'success' | 'error';
  data: ProductRecommendation[];
  error?: string;
}