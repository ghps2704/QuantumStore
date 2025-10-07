import { Link } from "react-router-dom";
import type { Product } from "../types/Product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/produto/${product.id}`}
      className="bg-gray-800/50 border border-gray-700 rounded-lg overflow-hidden group flex flex-col transition-all duration-300 hover:border-brand-accent hover:shadow-2xl hover:shadow-brand-primary/20"
    >
      <div className="w-full h-64 flex items-center justify-center p-4 bg-white overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300 ease-in-out"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <p className="text-sm text-brand-text-muted mb-1 capitalize">
          {product.category}
        </p>
        <h3 className="text-lg font-bold text-brand-text mb-2 flex-grow">
          {product.title}
        </h3>
        <p className="text-2xl font-black text-brand-accent mt-auto">
          R$ {product.price.toFixed(2).replace(".", ",")}
        </p>
      </div>
    </Link>
  );
}
