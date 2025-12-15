import { categories as localCategories, products as localProducts } from '../data';

const DEFAULT_LOCAL_API = 'http://localhost:5000/api';

const getApiUrl = () => {
    // Prefer an explicit environment variable
    if (process.env.REACT_APP_API_URL) {
        return process.env.REACT_APP_API_URL.replace(/\/$/, '');
    }

    // When running in the browser, use the current origin unless we're on the CRA dev server
    if (typeof window !== 'undefined') {
        const origin = window.location.origin.replace(/\/$/, '');
        if (origin.includes('localhost:3000')) {
            return DEFAULT_LOCAL_API;
        }
        return `${origin}/api`;
    }

    // Node/testing fallback
    return DEFAULT_LOCAL_API;
};

const API_URL = getApiUrl();

export const fetchCategories = async () => {
    try {
        const response = await fetch(`${API_URL}/categories`);
        if (!response.ok) throw new Error('Failed to fetch categories');
        return await response.json();
    } catch (error) {
        console.error('Error fetching categories:', error);
        return localCategories;
    }
};

export const fetchProducts = async (category = '') => {
    try {
        let url = `${API_URL}/products`;
        if (category) {
            url += `?category=${category}`;
        }
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch products');
        return await response.json();
    } catch (error) {
        console.error('Error fetching products:', error);
        const filtered = category
            ? localProducts.filter((p) => p.categoryId === category)
            : localProducts;
        return filtered;
    }
};

export const fetchProductById = async (id) => {
    try {
        const response = await fetch(`${API_URL}/products/${id}`);
        if (!response.ok) throw new Error('Failed to fetch product');
        return await response.json();
    } catch (error) {
        console.error('Error fetching product:', error);
        return localProducts.find((p) => p.id === Number(id)) || null;
    }
};
