"use client";

import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Auth from './components/Auth';
import { supabase } from './utils/supabase';
import toast from 'react-hot-toast';
import { LogOut } from 'lucide-react';

function App() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [watchlist, setWatchlist] = useState<string[]>(['tv-1', 'movie-1']);

  useEffect(() => {
    // Obtener sesión actual
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // Escuchar cambios en el estado de autenticación
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Error al cerrar sesión");
    } else {
      toast.success("Sesión cerrada correctamente");
    }
  };

  const toggleWatchlist = (id: string) => {
    if (watchlist.includes(id)) {
      setWatchlist(watchlist.filter(item => item !== id));
      toast.success("Eliminado de tu lista");
    } else {
      setWatchlist([...watchlist, id]);
      toast.success("Añadido a tu lista");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl"></div>
          <div className="h-4 w-32 bg-gray-800 rounded"></div>
        </div>
      </div>
    );
  }

  // Si no hay sesión activa, mostramos la pantalla de Login/Registro
  if (!session) {
    return (
      <>
        <Toaster position="bottom-right" />
        <Auth onAuthSuccess={() => {}} />
      </>
    );
  }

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
      <footer className="mt-auto py-6 border-t border-gray-900 bg-gray-950 flex flex-col items-center gap-4">
        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-400">Sesión iniciada como: <strong className="text-blue-400">{session.user?.email}</strong></span>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600/10 hover:bg-red-600 text-red-400 hover:text-white rounded-lg text-xs font-semibold transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            Cerrar Sesión
          </button>
        </div>
        <div className="text-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} lat-d-go. Todos los derechos reservados.</p>
          <p className="mt-1 text-gray-600">Conectado a Supabase en tiempo real.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;