
import React from 'react';
import { Store, StoreBrand } from '../types';
import ProductItem from './ProductItem';
import { MapPin } from 'lucide-react';

const BrandLogo: React.FC<{ brand: StoreBrand }> = ({ brand }) => {
  const brandInfo = {
    [StoreBrand.SEVEN_ELEVEN]: {
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/7-eleven_logo.svg/242px-7-eleven_logo.svg.png',
      alt: '7-Eleven Logo'
    },
    [StoreBrand.FAMILY_MART]: {
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/FamilyMart_logo.svg/440px-FamilyMart_logo.svg.png',
      alt: 'FamilyMart Logo'
    },
    [StoreBrand.HILIFE]: {
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Hi-Life_Logo.svg/440px-Hi-Life_Logo.svg.png',
      alt: 'Hi-Life Logo'
    },
    [StoreBrand.OK_MART]: {
      logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/OK_mart_logo.svg',
      alt: 'OK-Mart Logo'
    }
  };

  const info = brandInfo[brand];
  
  return (
    <img src={info.logo} alt={info.alt} className="w-12 h-12 object-contain" />
  );
};


const StoreCard: React.FC<{ store: Store }> = ({ store }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-lg transition-shadow duration-300 hover:shadow-2xl">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
           <div className="w-14 h-14 flex items-center justify-center bg-white p-1 rounded-lg shadow-sm">
             <BrandLogo brand={store.brand} />
           </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">{store.name}</h3>
            <p className="text-sm text-gray-500 flex items-center">
              <MapPin size={12} className="mr-1.5" />
              {store.location}
            </p>
          </div>
        </div>
      </div>
      
      {store.products.length > 0 ? (
        <div className="space-y-3">
          {store.products.map(product => (
            <ProductItem key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <p>No friendly time items available right now.</p>
        </div>
      )}
    </div>
  );
};

export default StoreCard;
