"use client";

import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import toast from 'react-hot-toast';

function App() {
  const [activeTab, setActiveTab] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [watchlist, setWatchlist] = useState<string[]>(['tv-1', 'movie-1']); // Pre-populate with some favorites

  const toggleWatchlist = (id: string) => {
    if (watchlist.includes(id)) {
      setWatchlist(watchlist.filter(item => item !== id));
      toast.success("Eliminado de tu lista");
    } else {
      setWatchlist([...watchlist, id]);
      toast.success("Añadido a tu lista");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col">
      {/* Toast Notifications */}
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1f2937',
            color: '#fff',
            border: '1px solid #374151',
          },
        }}
      />

      {/* Navigation */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSearchQuery(''); // Clear search when changing tabs
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        watchlistCount={watchlist.length}
      />

      {/* Main Content */}
      <Home 
        activeTab={activeTab}
        searchQuery={searchQuery}
        watchlist={watchlist}
        toggleWatchlist={toggleWatchlist}
      />

      {/* Footer */}
      <footer className="mt-auto py-6 border-t border-gray-900 bg-gray-950 text-center text-xs text-gray-500">
        <p>© {new Date().getFullYear()} lat-d-go. Todos los derechos reservados.</p>
        <p className="mt-1 text-gray-600">Desarrollado con React, Tailwind CSS y Lucide Icons.</p>
      </footer>
    </div>
  );
}

export default App;