import { Link } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import Logo from "./Logo"; 

export default function Navbar() {
  const { cartItems, isItemAdded } = useCart();
  const controls = useAnimation();
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (isItemAdded) {
      controls.start({
        scale: [1, 1.3, 1],
        rotate: [0, 10, -10, 0],
        transition: { duration: 0.5, ease: "easeInOut" },
      });
    }
  }, [isItemAdded, totalItems, controls]);

  return (
    <nav className="bg-brand-bg/80 backdrop-blur-sm shadow-md sticky top-0 z-40 border-b border-gray-700/50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Logo />
        <div className="flex items-center space-x-8">
          <Link
            to="/"
            className="text-brand-text-muted hover:text-brand-accent transition-colors font-semibold"
          >
            Home
          </Link>
          <Link
            to="/produtos"
            className="text-brand-text-muted hover:text-brand-accent transition-colors font-semibold"
          >
            Produtos
          </Link>
          <motion.div animate={controls}>
            <Link to="/carrinho" className="relative">
              <FiShoppingCart className="text-2xl text-brand-text-muted hover:text-brand-accent transition-colors" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-3 bg-brand-primary text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </motion.div>
        </div>
      </div>
    </nav>
  );
}
