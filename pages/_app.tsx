import type { AppProps } from 'next/app';
import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Dashboard from '@/components/Dashboard';
import Categories from '@/components/Categories';
import ExportImport from '@/components/ExportImport';
import Settings from '@/components/Settings';
import '../src/app/globals.css';

export default function App({ }: AppProps) {
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration);
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
        });
    }
  }, []);

  const handleNavigateToCategory = (categoryId: string, subCategoryId: string) => {
    setActiveTab('categories');
    // Scroll to the specific subcategory after a short delay
    setTimeout(() => {
      const element = document.getElementById(`${categoryId}-${subCategoryId}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.classList.add('ring-2', 'ring-blue-500', 'ring-opacity-50');
        setTimeout(() => {
          element.classList.remove('ring-2', 'ring-blue-500', 'ring-opacity-50');
        }, 3000);
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="py-6">
        {activeTab === 'dashboard' && (
          <Dashboard onNavigateToCategory={handleNavigateToCategory} />
        )}
        {activeTab === 'categories' && <Categories />}
        {activeTab === 'export-import' && <ExportImport />}
        {activeTab === 'settings' && <Settings />}
      </main>
    </div>
  );
}
