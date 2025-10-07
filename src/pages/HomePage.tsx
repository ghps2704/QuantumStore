import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import { FiArrowRight, FiTruck, FiLock, FiCreditCard } from "react-icons/fi";
import type { Product } from "../types/Product";
import NewsletterSignup from "../components/NewsletterSignup";

const categoryImages: { [key: string]: string } = {
  electronics:
    "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?q=80&w=1025",
  jewelery:
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8amV3ZWxyeXxlbnwwfHwwfHx8MA%3D%3D",
  "men's clothing":
    "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?q=80&w=987",
  "women's clothing":
    "https://images.unsplash.com/photo-1584998316204-3b1e3b1895ae?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d29tZW5zJTIwY2xvdGhpbmd8ZW58MHx8MHx8fDA%3D",
};

export default function HomePage() {
  const [categories, setCategories] = useState<string[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesResponse, productsResponse] = await Promise.all([
          fetch("https://fakestoreapi.com/products/categories"),
          fetch("https://fakestoreapi.com/products?limit=4"),
        ]);
        const categoriesData: string[] = await categoriesResponse.json();
        const productsData: Product[] = await productsResponse.json();
        setCategories(categoriesData);
        setFeaturedProducts(productsData);
      } catch (error) {
        console.error("Erro ao buscar dados da home:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <AnimatedPage>
      <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-8 md:p-20 text-center mb-16 flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-extrabold font-display text-brand-text mb-4">
          Bem-vindo à <span className="text-brand-primary">Quantum</span> Store
        </h1>
        <p className="text-lg md:text-xl text-brand-text-muted mb-8 max-w-2xl">
          Explore nossa coleção de produtos selecionados, construída com as
          tecnologias mais modernas da web.
        </p>
        <Link
          to="/produtos"
          className="inline-flex items-center gap-2 bg-brand-primary text-white font-bold py-3 px-8 rounded-full hover:bg-violet-600 transition-transform hover:scale-105 shadow-lg shadow-violet-500/20"
        >
          Explorar Produtos <FiArrowRight />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-16 border-y border-gray-700 py-8">
        <div className="flex flex-col items-center gap-2">
          <FiTruck className="text-brand-accent text-3xl" />
          <h3 className="font-bold text-brand-text">Entrega Rápida</h3>
          <p className="text-sm text-brand-text-muted">
            Receba seus produtos em tempo recorde.
          </p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <FiLock className="text-brand-accent text-3xl" />
          <h3 className="font-bold text-brand-text">Pagamento Seguro</h3>
          <p className="text-sm text-brand-text-muted">
            Seus dados protegidos do início ao fim.
          </p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <FiCreditCard className="text-brand-accent text-3xl" />
          <h3 className="font-bold text-brand-text">Parcelamento</h3>
          <p className="text-sm text-brand-text-muted">
            Parcele suas compras em até 10x.
          </p>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-bold font-display text-brand-text mb-8 text-center">
          Navegue por Categoria
        </h2>
        {loading ? (
          <p className="text-center text-brand-text-muted">
            Carregando categorias...
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/produtos?categoria=${encodeURIComponent(category)}`}
                className="group block rounded-lg overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-brand-primary/30 transition-shadow duration-300"
              >
                <div className="relative">
                  <img
                    src={
                      categoryImages[category] ||
                      "https://via.placeholder.com/400"
                    }
                    alt={category}
                    className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center group-hover:bg-opacity-60 transition-all">
                    <h3 className="text-white text-2xl font-bold font-display capitalize text-center p-2">
                      {category}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-3xl font-bold font-display text-brand-text mb-8 text-center">
          Produtos em Destaque
        </h2>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      <NewsletterSignup />
    </AnimatedPage>
  );
}
