
export enum StoreBrand {
  SEVEN_ELEVEN = '7-ELEVEN',
  FAMILY_MART = 'FamilyMart',
  OK_MART = 'OK-Mart',
  HILIFE = 'Hi-Life',
}

export interface Product {
  id: string;
  name: string;
  originalPrice: number;
  discountPrice: number;
  imageUrl: string;
  expiryTime: Date;
  quantity: number;
}

export interface Store {
  id: string;
  name: string;
  location: string;
  brand: StoreBrand;
  products: Product[];
}
