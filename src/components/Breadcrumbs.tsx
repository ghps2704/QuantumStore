import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";
import type { Product } from "../types/Product";

interface BreadcrumbsProps {
  product: Product;
}

export default function Breadcrumbs({ product }: BreadcrumbsProps) {
  return (
    <nav className="flex items-center text-sm text-brand-text-muted mb-6">
      <Link to="/" className="hover:text-brand-accent transition-colors">
        Home
      </Link>
      <FiChevronRight className="mx-2" />
      <Link
        to="/produtos"
        className="hover:text-brand-accent transition-colors"
      >
        Produtos
      </Link>
      <FiChevronRight className="mx-2" />
      <Link
        to={`/produtos?categoria=${encodeURIComponent(product.category)}`}
        className="capitalize hover:text-brand-accent transition-colors"
      >
        {product.category}
      </Link>
      <FiChevronRight className="mx-2" />
      <span className="truncate text-brand-text font-semibold">
        {product.title}
      </span>
    </nav>
  );
}
