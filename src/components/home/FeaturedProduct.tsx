import Container from '../Container';
import ProductBox from '../ProductBox';

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

const FeaturedProduct = async () => {
  const response = await fetch('https://fakestoreapi.com/products?limit=5');
  const data: Product[] = await response.json();

  return (
    <div className="p-3">
      <Container>
        <h1 className="text-center text-3xl font-bold">
          Featured Products
        </h1>

        <div className="grid my-4 grid-cols-5 gap-3">
          {data.map((prod) => (
            <ProductBox key={prod.id} product={prod} />
          ))}
        </div>
      </Container>
    </div>
  );
};

export default FeaturedProduct;
