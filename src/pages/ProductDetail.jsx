import { useParams } from "react-router-dom";

import products from "../data/products";

function ProductDetail() {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  return (
    <div className="detail-page">
      <img src={product.image} alt={product.title} />

      <div>
        <h1>{product.title}</h1>

        <h2>${product.price}</h2>

        <p>Producto publicado en el marketplace.</p>
      </div>
    </div>
  );
}

export default ProductDetail;
