import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import AnimatedPage from "../components/AnimatedPage";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    clearCart();
    setIsSubmitted(true);
    toast.success("Compra finalizada com sucesso!");
  };

  if (cartItems.length === 0 && !isSubmitted) {
    return (
      <AnimatedPage>
        <div className="text-center py-20">
          <h1 className="text-3xl font-bold text-brand-text">
            Seu carrinho está vazio.
          </h1>
          <Link
            to="/produtos"
            className="mt-6 inline-block bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-violet-600 transition-colors"
          >
            Ir para Produtos
          </Link>
        </div>
      </AnimatedPage>
    );
  }

  if (isSubmitted) {
    return (
      <AnimatedPage>
        <div className="text-center py-20">
          <h1 className="text-3xl font-bold text-green-400">
            Obrigado pela sua compra!
          </h1>
          <p className="text-brand-text-muted mt-2">
            Seu pedido foi processado com sucesso.
          </p>
          <Link
            to="/produtos"
            className="mt-6 inline-block bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-violet-600 transition-colors"
          >
            Continuar Comprando
          </Link>
        </div>
      </AnimatedPage>
    );
  }

  return (
    <AnimatedPage>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="md:order-1">
          <h1 className="text-3xl font-bold font-display text-brand-text mb-6">
            Checkout
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-brand-text-muted"
              >
                Nome Completo
              </label>
              <input
                type="text"
                id="name"
                required
                className="mt-1 block w-full bg-gray-800/50 border border-gray-700 text-brand-text rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-brand-text-muted"
              >
                E-mail
              </label>
              <input
                type="email"
                id="email"
                required
                className="mt-1 block w-full bg-gray-800/50 border border-gray-700 text-brand-text rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent"
              />
            </div>
            <div>
              <label
                htmlFor="address"
                className="block text-sm font-medium text-brand-text-muted"
              >
                Endereço
              </label>
              <input
                type="text"
                id="address"
                required
                className="mt-1 block w-full bg-gray-800/50 border border-gray-700 text-brand-text rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-brand-primary text-white font-bold py-3 rounded-lg hover:bg-violet-600 transition-colors text-lg"
            >
              Finalizar Compra
            </button>
          </form>
        </div>

        <div className="bg-gray-800/50 border border-gray-700 p-6 rounded-lg h-fit">
          <h2 className="text-2xl font-bold font-display text-brand-text border-b border-gray-700 pb-4 mb-4">
            Resumo do Pedido
          </h2>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between text-brand-text-muted"
              >
                <span className="truncate pr-4">
                  {item.title} (x{item.quantity})
                </span>
                <span className="flex-shrink-0">
                  R$ {(item.price * item.quantity).toFixed(2).replace(".", ",")}
                </span>
              </div>
            ))}
          </div>
          <div className="flex justify-between font-bold text-xl text-brand-text mt-6 border-t border-gray-700 pt-4">
            <span>Total:</span>
            <span>R$ {totalPrice.toFixed(2).replace(".", ",")}</span>
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
}
