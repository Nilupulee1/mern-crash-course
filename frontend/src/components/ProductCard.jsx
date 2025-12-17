import { Edit2, Trash2 } from 'lucide-react';

export default function ProductCard({ product, onDelete, onEdit, darkMode }) {
  return (
    <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-lg overflow-hidden border transition-all duration-300 hover:shadow-2xl hover:scale-105`}>
      <div className="h-48 overflow-hidden bg-gray-700">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
          }}
        />
      </div>
      
      <div className="p-5">
        <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-2 truncate`}>
          {product.name}
        </h3>
        <p className={`text-2xl font-bold ${darkMode ? 'text-cyan-400' : 'text-blue-600'} mb-4`}>
          ${product.price}
        </p>
        
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(product)}
            className={`flex-1 py-2 ${darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white rounded-lg transition-colors flex items-center justify-center gap-2 font-medium`}
          >
            <Edit2 size={16} />
            Edit
          </button>
          <button
            onClick={() => onDelete(product._id)}
            className={`flex-1 py-2 ${darkMode ? 'bg-red-600 hover:bg-red-700' : 'bg-red-500 hover:bg-red-600'} text-white rounded-lg transition-colors flex items-center justify-center gap-2 font-medium`}
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}