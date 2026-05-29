import { useParams } from "react-router-dom";

import products from "../data/products";
import ProductCard from "../components/ProductCard";

function CategoryPage() {
  const { name } = useParams();
  console.log(name);
  const filteredProducts = products.filter(
    (product) => product.category === name,
  );
console.log(filteredProducts);
  return (
    <div>
      <h1>{name}</h1>

      <div className="products-container">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;
