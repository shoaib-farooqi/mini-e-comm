'use client';

import React from 'react';
import Container from '@/components/Container';
import ProductBox from '@/components/ProductBox';

// define a type for the product (at least the fields you use)
type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

const RecentlyAdded = () => {
  const [products, setProducts] = React.useState<Product[]>([]);

  const getProducts = async () => {
    const response = await fetch('https://fakestoreapi.com/products?limit=5');
    const data: Product[] = await response.json();

    console.log(data);

    // API returns an array directly, NOT { products: [...] }
    setProducts(data);
  };

  React.useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="bg-gray-100 p-3">
      <Container>
        <h1 className="text-center text-3xl font-bold">
          Recently Added Products
        </h1>

        <div className="grid grid-cols-5 gap-4 mt-6">
          {products.map((prod) => (
            <ProductBox key={prod.id} product={prod} />
          ))}
        </div>
      </Container>
    </div>
  );
};

export default RecentlyAdded;
