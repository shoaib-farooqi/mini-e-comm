// src/library.ts

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;

  brand?: string;
  model?: string;
  color?: string;
  discount?: number;
};

export const getCategories = async (): Promise<string[]> => {
  const response = await fetch('https://fakestoreapi.com/products/categories');
  const data = (await response.json()) as string[];
  return data;
};

export const getProducts = async (): Promise<Product[]> => {
  try {
    const API = 'https://fakestoreapi.com/products';
    const response = await fetch(API);
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    const data = (await response.json()) as Product[];
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const getProductById = async (
  product_id: string | number
): Promise<Product | null> => {
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${product_id}`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      console.error('Failed to fetch product. Status:', res.status);
      return null;
    }

    const data = (await res.json()) as Product;
    return data;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
};