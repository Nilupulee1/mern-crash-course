import { useState, useEffect } from 'react';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CreatePage from './pages/CreatePage';
import { useProductStore } from './store/product';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [darkMode, setDarkMode] = useState(true);
  const { fetchProducts } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className={darkMode ? 'min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50'}>
      <Header 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
      />
      
      <main>
        {currentPage === 'home' && <HomePage darkMode={darkMode} />}
        {currentPage === 'create' && <CreatePage setCurrentPage={setCurrentPage} darkMode={darkMode} />}
      </main>
    </div>
  );
}

export default App;