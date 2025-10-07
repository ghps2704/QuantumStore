import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo"; 
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          "https://fakestoreapi.com/products/categories"
        );
        const data: string[] = await response.json();
        setCategories(data);
      } catch (error) {
        console.error("Erro ao buscar categorias para o footer:", error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <footer className="bg-gray-800/50 border-t border-gray-700/50 mt-auto text-brand-text-muted">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 text-sm">
              Um projeto de e-commerce fictício para demonstrar habilidades com
              React, TypeScript e Tailwind CSS.
            </p>
          </div>

          <div>
            <h3 className="font-bold font-display text-brand-text mb-4">
              Navegação
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="hover:text-brand-accent transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/produtos"
                  className="hover:text-brand-accent transition-colors"
                >
                  Produtos
                </Link>
              </li>
              <li>
                <Link
                  to="/carrinho"
                  className="hover:text-brand-accent transition-colors"
                >
                  Carrinho
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold font-display text-brand-text mb-4">
              Categorias
            </h3>
            <ul className="space-y-2 text-sm">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    to={`/produtos?categoria=${encodeURIComponent(category)}`}
                    className="capitalize hover:text-brand-accent transition-colors"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold font-display text-brand-text mb-4">
              Legal
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="#"
                  className="hover:text-brand-accent transition-colors"
                >
                  Termos de Serviço
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="hover:text-brand-accent transition-colors"
                >
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700/50 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Quantum. Desenvolvido por
            Guilherme Persuhn.
          </p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a
              href="https://instagram.com/gui_hps"
              aria-label="Instagram"
              className="hover:text-brand-accent transition-colors"
              target="_blank"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://github.com/ghps2704"
              aria-label="GitHub"
              className="hover:text-brand-accent transition-colors"
              target="_blank"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://linkedin.com/in/guilherme-henrique-2a1999218"
              aria-label="LinkedIn"
              className="hover:text-brand-accent transition-colors"
              target="_blank"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
