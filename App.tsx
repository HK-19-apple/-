import React, { useState, useEffect, useCallback } from 'react';
import { Store } from './types';
import { mockFetchStores } from './services/mockApiService';
import StoreCard from './components/StoreCard';
import Header from './components/Header';
import ApiKeyModal from './components/ApiKeyModal';
import { RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [stores, setStores] = useState<Store[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    const savedKey = localStorage.getItem('gemini-api-key');
    if (savedKey) {
      setApiKey(savedKey);
    } else {
      setIsLoading(false); // No key, so not loading data.
    }
  }, []);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    const fetchedStores = await mockFetchStores();
    setStores(fetchedStores);
    setLastUpdated(new Date());
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (apiKey) {
      fetchData();
    }
  }, [apiKey, fetchData]);

  const handleRefresh = () => {
    fetchData();
  };

  const handleApiKeySubmit = (key: string) => {
    localStorage.setItem('gemini-api-key', key);
    setApiKey(key);
  };
  
  const handleClearApiKey = () => {
    localStorage.removeItem('gemini-api-key');
    setApiKey(null);
  };

  const getTimeAgo = (date: Date | null): string => {
    if (!date) return 'never';
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 5) return 'just now';
    if (seconds < 60) return `${seconds} seconds ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  };

  if (!apiKey) {
    return <ApiKeyModal onSubmit={handleApiKeySubmit} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header onClearApiKey={handleClearApiKey} />
      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Campus Stores
          </h2>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-500 hidden sm:block">
              Last updated: {getTimeAgo(lastUpdated)}
            </div>
            <button
              onClick={handleRefresh}
              disabled={isLoading}
              className="flex items-center px-4 py-2 bg-ntu-blue text-white rounded-lg shadow-md hover:bg-ntu-blue/90 focus:outline-none focus:ring-2 focus:ring-ntu-blue/50 focus:ring-offset-2 transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              <RefreshCw size={18} className={`mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              {isLoading ? 'Updating...' : 'Refresh'}
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => <StoreCardSkeleton key={i} />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {stores.length > 0 ? (
              stores.map(store => <StoreCard key={store.id} store={store} />)
            ) : (
              <div className="lg:col-span-2 text-center py-16 text-gray-500 bg-white rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold mb-2">No "Friendly Time" items found.</h3>
                <p>All stores are currently stocked with fresh items, or data is unavailable.</p>
                <p>Try refreshing in a bit!</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};


const StoreCardSkeleton: React.FC = () => (
  <div className="bg-white p-6 rounded-xl shadow-lg animate-pulse">
    <div className="flex items-center mb-4">
      <div className="w-12 h-12 bg-gray-200 rounded-lg mr-4"></div>
      <div>
        <div className="h-6 w-40 bg-gray-300 rounded mb-2"></div>
        <div className="h-4 w-24 bg-gray-200 rounded"></div>
      </div>
    </div>
    <div className="space-y-3">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
          <div className="w-16 h-16 bg-gray-200 rounded-md"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 w-3/4 bg-gray-300 rounded"></div>
            <div className="h-4 w-1/2 bg-gray-200 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);


export default App;
