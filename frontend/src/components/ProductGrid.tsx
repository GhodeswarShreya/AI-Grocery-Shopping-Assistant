import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { getProducts } from "../services/productService";

type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  stock: number;
};

type ProductGridProps = {
  onAddToCart:
    (productName: string)
      => void;

  searchTerm: string;
};

function ProductGrid({
  onAddToCart,
  searchTerm,
}: ProductGridProps) {

  const [products, setProducts] =
    useState<Product[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const fetchProducts =
      async () => {

        try {

          const data =
            await getProducts();

          setProducts(data);

        } catch (error) {

          console.error(
            "Failed to fetch products:",
            error
          );

        } finally {

          setLoading(false);

        }

      };

    fetchProducts();

  }, []);

  if (loading) {

    return (
      <div className="product-grid">
        Loading products...
      </div>
    );

  }

  return (

  <div className="product-grid">

    {products
      .filter((product) =>
        product.name
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          )
      )
      .map((product) => (

        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={
            onAddToCart
          }
        />

      ))}

  </div>

);
}

export default ProductGrid;