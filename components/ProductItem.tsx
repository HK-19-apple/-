
import React, { useState, useEffect } from 'react';
import { Product } from '../types';

const Countdown: React.FC<{ expiryTime: Date }> = ({ expiryTime }) => {
  const calculateTimeLeft = () => {
    const difference = +expiryTime - +new Date();
    let timeLeft = {
      minutes: 0,
      seconds: 0,
    };

    if (difference > 0) {
      timeLeft = {
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expiryTime]);

  const { minutes, seconds } = timeLeft;
  const isLowTime = minutes < 10;
  const isExpired = minutes <= 0 && seconds <= 0;

  const timerColor = isExpired ? 'text-gray-500' : isLowTime ? 'text-red-500' : 'text-amber-500';

  return (
    <div className={`text-sm font-semibold whitespace-nowrap ${timerColor}`}>
      {isExpired ? (
        'Expired'
      ) : (
        <>
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')} left
        </>
      )}
    </div>
  );
};

const ProductItem: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg transition-colors duration-200 hover:bg-emerald-50">
      <img 
        src={product.imageUrl} 
        alt={product.name} 
        className="w-16 h-16 object-cover rounded-md shadow-sm flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <p className="text-md font-semibold text-gray-800 truncate">{product.name}</p>
        <div className="flex items-baseline space-x-2 mt-1">
          <p className="text-lg font-bold text-friendly-green">NT${product.discountPrice}</p>
          <p className="text-sm text-gray-400 line-through">NT${product.originalPrice}</p>
        </div>
      </div>
      <div className="flex flex-col items-end text-right ml-2">
        <Countdown expiryTime={product.expiryTime} />
        <p className="text-xs text-gray-500 mt-1">Qty: {product.quantity}</p>
      </div>
    </div>
  );
};

export default ProductItem;
