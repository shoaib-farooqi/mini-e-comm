import Container from '@/components/Container';
import { getProductById, Product } from '@/library';
import styles from '@/styles/product-details/ProductDetail.module.css';

type ProductDetailsPageProps = {
  params: Promise<{
    product_id: string;
  }>;
};

export default async function ProductDetails(props: ProductDetailsPageProps) {
  // 👇 THIS is the important part
  const { product_id } = await props.params;

  const product = (await getProductById(product_id)) as Product | null;

  if (!product) {
    return (
      <Container>
        <div className="py-12 px-4">
          <p className="text-center text-red-500">Product not found.</p>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="py-12 px-4">
        <div className="flex flex-col md:flex-row items-start bg-white rounded-lg shadow-md">
          {/* Product Image */}
          <img
            src={product.image}
            alt={product.title}
            className={`${styles.productImage} w-full md:w-1/2 object-cover`}
          />

          {/* Product Details */}
          <div className="p-6 md:w-1/2">
            <h1 className="text-3xl font-semibold text-gray-800 mb-4">
              {product.title}
            </h1>

            <p className="text-gray-600 mb-4">{product.description}</p>

            <p className="text-lg font-semibold text-gray-900 mb-4">
              Price: ${product.price}
            </p>

            {product.discount && (
              <p className="text-md text-red-500 mb-4">
                Discount: {product.discount}% off
              </p>
            )}

            <ul className="text-gray-700 space-y-1">
              {product.brand && (
                <li>
                  <strong>Brand:</strong> {product.brand}
                </li>
              )}
              {product.model && (
                <li>
                  <strong>Model:</strong> {product.model}
                </li>
              )}
              {product.color && (
                <li>
                  <strong>Color:</strong> {product.color}
                </li>
              )}
              <li>
                <strong>Category:</strong> {product.category}
              </li>
            </ul>

            <button className="mt-6 px-6 py-3 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600 transition">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </Container>
  );
}

