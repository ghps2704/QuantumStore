import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import type { Product } from "../types/Product";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import AnimatedPage from "../components/AnimatedPage";
import ProductCard from "../components/ProductCard";
import Breadcrumbs from "../components/Breadcrumbs";
import { motion, AnimatePresence } from "framer-motion";
import InnerImageZoom from "react-inner-image-zoom";
import "react-inner-image-zoom/lib/styles.min.css";

const fakeReviews = [
  {
    name: "Ana Alice",
    rating: 5,
    comment: "Produto excelente, superou minhas expectativas! Recomendo.",
  },
  {
    name: "Carlos Souza",
    rating: 4,
    comment: "Muito bom, material de qualidade. A entrega foi rápida.",
  },
  {
    name: "Mariana Costa",
    rating: 5,
    comment: "Adorei! Exatamente como na foto. Comprarei novamente.",
  },
];

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState("description");

  useEffect(() => {
    if (!id) return;
    const fetchProductData = async () => {
      setLoading(true);
      try {
        const productResponse = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );
        if (!productResponse.ok) {
          throw new Error("Produto não encontrado");
        }
        const productData: Product = await productResponse.json();
        setProduct(productData);
        if (productData.category) {
          const relatedResponse = await fetch(
            `https://fakestoreapi.com/products/category/${productData.category}?limit=5`
          );
          let relatedData: Product[] = await relatedResponse.json();
          relatedData = relatedData
            .filter((p) => p.id !== productData.id)
            .slice(0, 4);
          setRelatedProducts(relatedData);
        }
      } catch (error) {
        console.error("Erro ao buscar dados do produto:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProductData();
    setQuantity(1);
    setActiveTab("description");
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  if (loading) {
    return (
      <AnimatedPage>
        <div>Carregando...</div>
      </AnimatedPage>
    );
  }
  if (!product) {
    return (
      <AnimatedPage>
        <div className="text-center py-20 text-brand-text">
          Produto não encontrado.
        </div>
      </AnimatedPage>
    );
  }

  return (
    <AnimatedPage>
      <Breadcrumbs product={product} />
      <div className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <InnerImageZoom
              src={product.image}
              imgAttributes={{
                alt: product.title,
                className: "max-h-96 object-contain mx-auto",
              }}
              zoomType="hover"
              zoomScale={1.5}
              hideHint={true}
            />
          </div>

          <div className="flex flex-col h-full">
            <h1 className="text-3xl md:text-4xl font-bold font-display text-brand-text my-2">
              {product.title}
            </h1>
            <div className="flex items-center mb-4">
              <span className="text-yellow-500">
                {"★".repeat(Math.round(product.rating.rate))}
              </span>
              <span className="text-brand-text-muted ml-2">
                ({product.rating.count} avaliações)
              </span>
            </div>
            <div className="my-6">
              <div className="border-b border-gray-700">
                <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                  <button
                    onClick={() => setActiveTab("description")}
                    className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === "description"
                        ? "border-brand-accent text-brand-accent"
                        : "border-transparent text-brand-text-muted hover:border-gray-500 hover:text-brand-text"
                    }`}
                  >
                    Descrição
                  </button>
                  <button
                    onClick={() => setActiveTab("reviews")}
                    className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === "reviews"
                        ? "border-brand-accent text-brand-accent"
                        : "border-transparent text-brand-text-muted hover:border-gray-500 hover:text-brand-text"
                    }`}
                  >
                    Avaliações ({product.rating.count})
                  </button>
                </nav>
              </div>
              <div className="pt-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeTab === "description" ? (
                      <p className="text-brand-text-muted leading-relaxed">
                        {product.description}
                      </p>
                    ) : (
                      <div className="space-y-6">
                        {fakeReviews.map((review, index) => (
                          <div
                            key={index}
                            className="border-b border-gray-800 pb-4"
                          >
                            <div className="flex items-center mb-2">
                              <span className="font-bold text-brand-text">
                                {review.name}
                              </span>
                              <span className="text-yellow-500 ml-4">
                                {"★".repeat(review.rating)}
                              </span>
                            </div>
                            <p className="text-brand-text-muted">
                              {review.comment}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <div className="mt-auto pt-6">
              <p className="text-4xl font-black text-brand-accent mb-6">
                R$ {product.price.toFixed(2).replace(".", ",")}
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="flex items-center bg-gray-800/50 border border-gray-700 rounded-md">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-4 py-3 text-lg font-bold text-brand-text-muted hover:text-brand-accent rounded-l-md"
                  >
                    -
                  </button>
                  <span className="px-4 py-3 font-semibold text-brand-text text-lg">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-4 py-3 text-lg font-bold text-brand-text-muted hover:text-brand-accent rounded-r-md"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="w-full sm:w-auto flex-grow bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-violet-600 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20 text-lg"
                >
                  <FiShoppingCart /> Adicionar ao Carrinho
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-3xl font-bold font-display text-brand-text mb-8 border-t border-gray-700 pt-12">
            Produtos Relacionados
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </div>
      )}
    </AnimatedPage>
  );
}
