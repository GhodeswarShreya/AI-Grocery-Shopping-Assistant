type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  stock: number;
};

type ProductCardProps = {
  product: Product;

  onAddToCart: (
    productName: string
  ) => void;
};

function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {

  return (

    <div className="product-card">

      <h3>
        {product.name}
      </h3>

      <p className="category">
        {product.category}
      </p>

      <p className="description">
        {product.description}
      </p>

      <p className="price">
        ₹{product.price}
      </p>

      <p className="stock">
        Stock: {product.stock}
      </p>

      <button
        disabled={
          product.stock === 0
        }
        onClick={() =>
          onAddToCart(
            product.name
          )
        }
      >
        {
          product.stock === 0
            ? "Out of Stock"
            : "Add To Cart"
        }
      </button>

    </div>

  );

}

export default ProductCard;