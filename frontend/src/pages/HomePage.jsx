import { useState } from 'react';
import { useProductStore } from '../store/product';
import ProductCard from '../components/ProductCard';
import EditModal from '../components/EditModal';

export default function HomePage({ darkMode }) {
  const [editingProduct, setEditingProduct] = useState(null);
  const { products, loading, deleteProduct } = useProductStore();

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    const result = await deleteProduct(id);
    if (result.success) {
      alert('Product deleted successfully!');
    } else {
      alert(result.message || 'Failed to delete product');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className={`text-2xl ${darkMode ? 'text-gray-300' : 'text-gray-700'} animate-pulse`}>
          Loading products...
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-8 text-center`}>
        Current Products 🚀
      </h2>

      {products.length === 0 ? (
        <div className={`text-center py-16 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          <p className="text-xl mb-4">No products found 😢</p>
          <p>Create your first product to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onDelete={handleDelete}
              onEdit={setEditingProduct}
              darkMode={darkMode}
            />
          ))}
        </div>
      )}

      {editingProduct && (
        <EditModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          darkMode={darkMode}
        />
      )}
    </div>
  );
}