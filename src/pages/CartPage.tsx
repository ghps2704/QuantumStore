import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { FiTrash2 } from "react-icons/fi";
import AnimatedPage from "../components/AnimatedPage";
import toast from "react-hot-toast";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <AnimatedPage>
        <div className="text-center py-20">
          <h1 className="text-3xl font-bold text-brand-text">
            Seu carrinho está vazio.
          </h1>
          <p className="text-brand-text-muted mt-2">
            Que tal adicionar alguns produtos?
          </p>
          <Link
            to="/produtos"
            className="mt-6 inline-block bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-violet-600 transition-colors"
          >
            Ver Produtos
          </Link>
        </div>
      </AnimatedPage>
    );
  }

  return (
    <AnimatedPage>
      <div>
        <h1 className="text-3xl font-bold font-display text-brand-text mb-8">
          Seu Carrinho
        </h1>

        <div className="hidden md:grid grid-cols-6 gap-4 font-bold text-brand-text-muted border-b border-gray-700 pb-2 mb-4">
          <div className="col-span-3">Produto</div>
          <div className="col-span-1 text-center">Quantidade</div>
          <div className="col-span-1 text-right">Total</div>
          <div className="col-span-1"></div>
        </div>

        <div className="space-y-6">
          {cartItems.map((item) => (
            <div key={item.id} className="border-b border-gray-800 pb-6">
              <div className="hidden md:grid grid-cols-6 gap-4 items-center">
                <div className="col-span-3 flex items-center gap-4">
                  <div className="bg-white p-1 rounded-md">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="font-bold text-lg text-brand-text">
                      {item.title}
                    </h2>
                    <p className="text-brand-text-muted">
                      R$ {item.price.toFixed(2).replace(".", ",")}
                    </p>
                  </div>
                </div>
                <div className="col-span-1 flex items-center justify-center bg-gray-800/50 border border-gray-700 rounded-md">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="px-3 py-1 text-lg font-bold text-brand-text-muted hover:text-brand-accent rounded-l-md"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 font-semibold text-brand-text">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-3 py-1 text-lg font-bold text-brand-text-muted hover:text-brand-accent rounded-r-md"
                  >
                    +
                  </button>
                </div>
                <p className="col-span-1 font-bold text-lg w-full text-right text-brand-text">
                  R$ {(item.price * item.quantity).toFixed(2).replace(".", ",")}
                </p>
                <div className="col-span-1 flex justify-end">
                  <button
                    onClick={() => {
                      removeFromCart(item.id);
                      toast.error("Item removido.");
                    }}
                    className="text-gray-500 hover:text-red-500 transition-colors"
                    aria-label="Remover item"
                  >
                    <FiTrash2 size={20} />
                  </button>
                </div>
              </div>

              <div className="md:hidden flex flex-col gap-4">
                <div className="flex items-start gap-4">
                  <div className="bg-white p-1 rounded-md flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-24 h-24 object-contain"
                    />
                  </div>
                  <div className="flex-grow">
                    <h2 className="font-bold text-brand-text">{item.title}</h2>
                    <p className="text-brand-text-muted text-sm">
                      R$ {item.price.toFixed(2).replace(".", ",")}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      removeFromCart(item.id);
                      toast.error("Item removido.");
                    }}
                    className="text-gray-500 hover:text-red-500 transition-colors"
                    aria-label="Remover item"
                  >
                    <FiTrash2 size={20} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center bg-gray-800/50 border border-gray-700 rounded-md">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1 text-lg font-bold text-brand-text-muted hover:text-brand-accent rounded-l-md"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 font-semibold text-brand-text">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1 text-lg font-bold text-brand-text-muted hover:text-brand-accent rounded-r-md"
                    >
                      +
                    </button>
                  </div>
                  <p className="font-bold text-lg text-right text-brand-text">
                    R${" "}
                    {(item.price * item.quantity).toFixed(2).replace(".", ",")}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-end gap-8">
          <div className="w-full md:max-w-sm bg-gray-800/50 border border-gray-700 p-6 rounded-lg">
            <div className="flex justify-between font-bold text-2xl text-brand-text mb-4">
              <span>Total:</span>
              <span>R$ {totalPrice.toFixed(2).replace(".", ",")}</span>
            </div>
            <Link
              to="/checkout"
              className="block text-center w-full bg-brand-primary text-white font-bold py-3 rounded-lg hover:bg-violet-600 transition-colors text-lg"
            >
              Finalizar Compra
            </Link>
          </div>
          <Link
            to="/produtos"
            className="text-brand-accent font-semibold hover:underline"
          >
            &larr; Continuar Comprando
          </Link>
        </div>
      </div>
    </AnimatedPage>
  );
}
