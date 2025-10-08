
import { Store, Product, StoreBrand } from '../types';

const NTU_STORES = [
  { id: 's01', name: '7-ELEVEN 小福店', location: 'Activity Center', brand: StoreBrand.SEVEN_ELEVEN },
  { id: 's02', name: 'FamilyMart 新生南路店', location: 'Next to Main Gate', brand: StoreBrand.FAMILY_MART },
  { id: 's03', name: '7-ELEVEN 工學院店', location: 'College of Engineering', brand: StoreBrand.SEVEN_ELEVEN },
  { id: 's04', name: 'Hi-Life 鹿鳴堂', location: 'Lu-Ming Hall', brand: StoreBrand.HILIFE },
  { id: 's05', name: 'FamilyMart 第2活動中心', location: 'Second Student Activity Center', brand: StoreBrand.FAMILY_MART },
  { id: 's06', name: 'OK-Mart 長興舍區', location: 'Chang-Xing Dormitory', brand: StoreBrand.OK_MART },
];

const AVAILABLE_PRODUCTS = [
  { name: 'Onigiri - Tuna Mayo', basePrice: 35 },
  { name: 'Fresh Milk Sandwich', basePrice: 42 },
  { name: 'Chicken & Egg Bento', basePrice: 89 },
  { name: 'Sesame Noodle Salad', basePrice: 65 },
  { name: 'Chocolate Pudding', basePrice: 40 },
  { name: 'Oolong Tea (Sugar-free)', basePrice: 25 },
  { name: 'Spicy Chicken Drumstick', basePrice: 49 },
  { name: 'Banana', basePrice: 20 },
  { name: 'Yogurt Drink', basePrice: 30 },
  { name: 'Pork Floss Bun', basePrice: 38 },
];

const generateRandomProducts = (): Product[] => {
  const products: Product[] = [];
  const productCount = Math.floor(Math.random() * 5) + 1; // 1 to 5 products per store
  const shuffled = [...AVAILABLE_PRODUCTS].sort(() => 0.5 - Math.random());

  for (let i = 0; i < productCount; i++) {
    const productTemplate = shuffled[i];
    const minutesUntilExpiry = Math.floor(Math.random() * 120) + 5; // 5 to 125 minutes
    const expiryTime = new Date(Date.now() + minutesUntilExpiry * 60 * 1000);
    
    products.push({
      id: `p-${Date.now()}-${i}`,
      name: productTemplate.name,
      originalPrice: productTemplate.basePrice,
      discountPrice: Math.round(productTemplate.basePrice * 0.7),
      imageUrl: `https://picsum.photos/seed/${productTemplate.name.replace(/\s/g, '')}/200/200`,
      expiryTime,
      quantity: Math.floor(Math.random() * 5) + 1,
    });
  }
  return products;
};

export const mockFetchStores = (): Promise<Store[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      const storesWithProducts = NTU_STORES.map(store => ({
        ...store,
        products: generateRandomProducts(),
      })).filter(store => store.products.length > 0);
      resolve(storesWithProducts);
    }, 1000 + Math.random() * 500); // Simulate network delay
  });
};
