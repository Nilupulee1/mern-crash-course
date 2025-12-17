import { create } from 'zustand';

export const useProductStore = create((set) => ({
  products: [],
  loading: false,
  
  setProducts: (products) => set({ products }),
  
  fetchProducts: async () => {
    set({ loading: true });
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      if (data.success) {
        set({ products: data.data, loading: false });
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      set({ loading: false });
    }
  },
  
  createProduct: async (newProduct) => {
    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      return { success: false, message: 'Please fill in all fields' };
    }
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newProduct),
      });
      const data = await res.json();
      if (data.success) {
        set((state) => ({ products: [...state.products, data.data] }));
      }
      return data;
    } catch (error) {
      console.error('Error creating product:', error);
      return { success: false, message: 'Failed to create product' };
    }
  },
  
  deleteProduct: async (id) => {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        set((state) => ({ products: state.products.filter((product) => product._id !== id) }));
      }
      return data;
    } catch (error) {
      console.error('Error deleting product:', error);
      return { success: false, message: 'Failed to delete product' };
    }
  },
  
  updateProduct: async (id, updatedProduct) => {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedProduct),
      });
      const data = await res.json();
      if (data.success) {
        set((state) => ({
          products: state.products.map((product) =>
            product._id === id ? data.data : product
          ),
        }));
      }
      return data;
    } catch (error) {
      console.error('Error updating product:', error);
      return { success: false, message: 'Failed to update product' };
    }
  },
}));