import { useState } from 'react';
import { useProductStore } from '../store/product';

export default function EditModal({ product, onClose, darkMode }) {
  const [formData, setFormData] = useState({
    name: product.name,
    price: product.price,
    image: product.image
  });
  const { updateProduct } = useProductStore();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async () => {
    if (!formData.name || !formData.price || !formData.image) {
      alert('Please fill in all fields');
      return;
    }

    const result = await updateProduct(product._id, formData);
    if (result.success) {
      alert('Product updated successfully!');
      onClose();
    } else {
      alert(result.message || 'Failed to update product');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div 
        className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-2xl shadow-2xl border p-8 max-w-2xl w-full`}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className={`text-3xl font-bold text-center ${darkMode ? 'text-white' : 'text-gray-900'} mb-8`}>
          Update Product
        </h2>

        <div className="space-y-6">
          <div>
            <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
              Product Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Product Name"
              className={`w-full px-4 py-3 ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'} border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
              Price
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Price"
              step="0.01"
              min="0"
              className={`w-full px-4 py-3 ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'} border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
              Image URL
            </label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Image URL"
              className={`w-full px-4 py-3 ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'} border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all`}
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleUpdate}
              className={`flex-1 py-3 ${darkMode ? 'bg-cyan-500 hover:bg-cyan-600' : 'bg-blue-600 hover:bg-blue-700'} text-white font-semibold rounded-lg transition-all transform hover:scale-105 active:scale-95`}
            >
              Update Product
            </button>
            <button
              onClick={onClose}
              className={`flex-1 py-3 ${darkMode ? 'bg-gray-600 hover:bg-gray-700' : 'bg-gray-400 hover:bg-gray-500'} text-white font-semibold rounded-lg transition-all transform hover:scale-105 active:scale-95`}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}