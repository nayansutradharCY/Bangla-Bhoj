export interface MenuItem {
  id: string;
  name: string;
  category: 'Thalis' | 'Seafood' | 'Chicken' | 'Starters' | 'Bengali Classics' | 'Desserts' | 'Beverages' | 'Other';
  description: string;
  image: string;
  badge?: string;
  isSpecial?: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface ReviewItem {
  theme: string;
  comment: string;
  tag: string;
}
