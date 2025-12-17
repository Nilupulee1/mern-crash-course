import { ShoppingCart, Plus, Moon, Sun } from 'lucide-react';

export default function Header({ darkMode, setDarkMode, setCurrentPage, currentPage }) {
  return (
    <header className={`${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} bg-opacity-50 backdrop-blur-sm border-b transition-colors`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => setCurrentPage('home')}
        >
          <ShoppingCart className={darkMode ? 'text-cyan-400' : 'text-blue-600'} size={28} />
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-cyan-400' : 'text-blue-600'} tracking-wide`}>
            PRODUCT STORE
          </h1>
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={() => setCurrentPage('create')}
            className={`p-2 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} rounded-lg transition-colors ${currentPage === 'create' ? (darkMode ? 'bg-gray-700' : 'bg-gray-200') : ''}`}
            title="Create Product"
          >
            <Plus className={darkMode ? 'text-gray-300' : 'text-gray-700'} size={24} />
          </button>
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} rounded-lg transition-colors`}
            title="Toggle Theme"
          >
            {darkMode ? (
              <Sun className="text-gray-300" size={24} />
            ) : (
              <Moon className="text-gray-700" size={24} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}