import React, { useState } from 'react';
import { KeyRound, ShoppingBag } from 'lucide-react';

interface ApiKeyModalProps {
  onSubmit: (apiKey: string) => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ onSubmit }) => {
  const [apiKey, setApiKey] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim() === '') {
      setError('API Key cannot be empty.');
      return;
    }
    setError('');
    onSubmit(apiKey);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-4 font-sans">
      <div className="w-full max-w-md">
        <div className="bg-white shadow-2xl rounded-2xl p-8">
            <div className="flex flex-col items-center text-center mb-8">
                <div className="bg-ntu-blue p-3 rounded-xl mb-4">
                    <ShoppingBag className="text-white" size={32} />
                </div>
                <h1 className="text-2xl font-bold text-ntu-blue tracking-tight">
                    NTU Friendly Time Finder
                </h1>
                <p className="text-gray-500 mt-2">
                    Please enter your Gemini API Key to continue.
                </p>
            </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="apiKey" className="block text-sm font-medium text-gray-700 mb-2">
                Gemini API Key
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <KeyRound className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  id="apiKey"
                  type="password"
                  value={apiKey}
                  onChange={(e) => {
                    setApiKey(e.target.value);
                    if (error) setError('');
                  }}
                  className="block w-full rounded-lg border-gray-300 pl-10 shadow-sm focus:border-ntu-blue focus:ring-ntu-blue sm:text-sm py-3"
                  placeholder="Enter your API key"
                  required
                  aria-describedby="api-key-error"
                />
              </div>
              {error && <p id="api-key-error" className="mt-2 text-sm text-red-600">{error}</p>}
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-lg bg-ntu-blue px-4 py-3 text-sm font-semibold text-white shadow-md hover:bg-ntu-blue/90 focus:outline-none focus:ring-2 focus:ring-ntu-blue/50 focus:ring-offset-2 transition-all duration-200"
              >
                Save and Continue
              </button>
            </div>
          </form>
           <div className="mt-6 text-center text-xs text-gray-500">
              <p>Your API key is stored locally in your browser and never sent to our servers.</p>
               <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="font-medium text-ntu-blue hover:underline mt-1 inline-block">
                Get an API Key from Google AI Studio
              </a>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;
