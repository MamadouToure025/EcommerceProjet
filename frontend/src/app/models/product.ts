export interface ProductImage {
  imageUrl: string;
  colorCode: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  composition?: string;
  careInstructions?: string;
  basePrice: number;
  discountPrice?: number;
  quantity: number;
  discount?: string;
  category?: string;
  type?: string;
  imageUrl?: string;
  colors?: string[];
  sizes?: string[];
  images?: ProductImage[];
}
