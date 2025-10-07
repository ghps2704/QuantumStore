import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type { Product } from "../types/Product";
import ProductCard from "../components/ProductCard";
import AnimatedPage from "../components/AnimatedPage";
import SkeletonCard from "../components/SkeletonCard";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [sortOrder, setSortOrder] = useState("default");

  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("categoria");

  useEffect(() => {
    setSelectedCategory(categoryFromUrl);

    const fetchProductsAndCategories = async () => {
      try {
        const [productsResponse, categoriesResponse] = await Promise.all([
          fetch("https://fakestoreapi.com/products"),
          fetch("https://fakestoreapi.com/products/categories"),
        ]);
        const productsData: Product[] = await productsResponse.json();
        const categoriesData: string[] = await categoriesResponse.json();
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Erro ao buscar dados:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProductsAndCategories();
  }, [searchParams, categoryFromUrl]);

  const displayedProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesCategory = selectedCategory
        ? product.category === selectedCategory
        : true;
      const matchesSearch = product.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
    const sorted = [...filtered];
    switch (sortOrder) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        sorted.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      default:
        break;
    }
    return sorted;
  }, [products, searchTerm, selectedCategory, sortOrder]);

  if (loading) {
    return (
      <AnimatedPage>
        <div>
          <h1 className="text-3xl font-bold font-display text-brand-text mb-8">
            Nossos Produtos
          </h1>
          <div className="mb-8 flex flex-col md:flex-row gap-4 items-center">
            <div className="w-full md:w-1/3 h-10 bg-gray-700 rounded-lg animate-pulse"></div>
            <div className="w-full md:w-auto h-10 bg-gray-700 rounded-lg animate-pulse flex-grow"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        </div>
      </AnimatedPage>
    );
  }

  return (
    <AnimatedPage>
      <div>
        <h1 className="text-3xl font-bold font-display text-brand-text mb-4">
          Nossos Produtos
        </h1>

        <div className="mb-8 flex flex-col md:flex-row gap-4 items-center">
          <input
            type="text"
            placeholder="Buscar produto..."
            className="w-full md:w-1/3 px-4 py-2 border border-gray-700 bg-gray-800/50 text-brand-text rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="w-full md:w-auto px-4 py-2 border border-gray-700 bg-gray-800/50 text-brand-text rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="default">Ordenar por Padrão</option>
            <option value="price-asc">Preço: Menor para Maior</option>
            <option value="price-desc">Preço: Maior para Menor</option>
            <option value="rating-desc">Melhores Avaliados</option>
          </select>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              selectedCategory === null
                ? "bg-brand-primary text-white"
                : "bg-gray-800 text-brand-text-muted hover:bg-gray-700"
            }`}
          >
            Todos
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors capitalize ${
                selectedCategory === category
                  ? "bg-brand-primary text-white"
                  : "bg-gray-800 text-brand-text-muted hover:bg-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {displayedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-brand-text-muted">
              Nenhum produto encontrado com esses filtros.
            </p>
          </div>
        )}
      </div>
    </AnimatedPage>
  );
}
