import React from "react";
import { FiSend } from "react-icons/fi";
import toast from "react-hot-toast";

export default function NewsletterSignup() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const emailInput = event.currentTarget.elements.namedItem(
      "email"
    ) as HTMLInputElement;

    if (emailInput.value) {
      toast.success("Obrigado por se inscrever!");
      emailInput.value = "";
    } else {
      toast.error("Por favor, insira um e-mail válido.");
    }
  };

  return (
    <section className="bg-gray-800/50 border border-gray-700 rounded-lg p-8 md:p-12 my-16">
      <div className="text-center">
        <h2 className="text-3xl font-bold font-display text-brand-text">
          Fique por Dentro das Novidades
        </h2>
        <p className="text-brand-text-muted mt-2 max-w-xl mx-auto">
          Inscreva-se na nossa newsletter para receber as últimas promoções,
          novidades e artigos diretamente no seu e-mail.
        </p>
        <form
          onSubmit={handleSubmit}
          className="mt-6 max-w-md mx-auto flex flex-col sm:flex-row gap-3"
        >
          <input
            type="email"
            name="email"
            placeholder="Seu melhor e-mail"
            aria-label="Endereço de e-mail"
            required
            className="flex-grow w-full sm:w-auto px-4 py-3 border border-gray-700 bg-gray-900/50 text-brand-text rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent"
          />

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-violet-600 transition-colors shadow-lg shadow-violet-500/20 w-fit mx-auto sm:mx-0 flex-shrink-0"
          >
            <FiSend />
            Inscrever-se
          </button>
        </form>
      </div>
    </section>
  );
}
