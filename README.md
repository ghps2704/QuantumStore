# 🛍️ Quantum Store - Projeto de E-commerce Front-End

![Status do Projeto](https://img.shields.io/badge/status-concluído-brightgreen?style=for-the-badge)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green?style=for-the-badge)

<br>

## 🚀 [Acesse a Demonstração Ao Vivo](https://quantum-store-psi.vercel.app/)

<br>

## 📝 Sobre o Projeto

**Quantum Store** é um projeto de e-commerce front-end completo, construído do zero para simular a jornada de compra de um usuário em uma loja virtual moderna. O objetivo foi criar uma aplicação de página única (SPA) rápida, responsiva e com uma experiência de usuário rica em interações e feedbacks visuais.

Este projeto serviu como um estudo aprofundado de gerenciamento de estado global em React, consumo de APIs, roteamento dinâmico e animações avançadas.

---

## ✨ Features Principais

- **Gerenciamento de Estado Global com Context API:** Todo o estado do carrinho de compras é gerenciado de forma centralizada, permitindo que componentes como a Navbar e a página do Carrinho reajam instantaneamente às ações do usuário.
- **Persistência do Carrinho:** O conteúdo do carrinho é salvo no `localStorage` do navegador, garantindo que o usuário não perca seus itens ao atualizar a página ou fechar a aba.
- **Roteamento Dinâmico:** Utilização do React Router DOM para criar páginas individuais para cada produto (`/produto/:id`), além das páginas principais da loja.
- **Busca, Filtro e Ordenação:** A página de produtos conta com uma interface interativa para buscar produtos por nome, filtrar por categoria e ordenar os resultados por preço ou avaliação.
- **Consumo de API Externa:** Todos os produtos e categorias são buscados em tempo real da `Fake Store API`.
- **Animações e Transições:**
  - Transições suaves de fade entre as páginas.
  - Animações de entrada para componentes usando `Framer Motion`.
  - Feedback visual animado ao adicionar itens ao carrinho.
- **UX Polida:**
  - **Skeleton Loading:** Exibição de "esqueletos" de layout enquanto os produtos são carregados, melhorando a percepção de performance.
  - **Toast Notifications:** Feedbacks não-intrusivos para ações como "item adicionado" ou "item removido".
  - **Zoom de Imagem:** Efeito de zoom ao passar o mouse sobre a imagem na página de detalhes do produto.
- **Design Totalmente Responsivo:** A interface se adapta perfeitamente a desktops, tablets e celulares.

---

## 🛠️ Tecnologias Utilizadas

- **React com TypeScript**
- **Vite**
- **Tailwind CSS**
- **Framer Motion** (para animações)
- **React Router DOM** (para roteamento)
- **React Icons** (para ícones)
- **React Hot Toast** (para notificações)
- **Vercel** (para o deploy)

---

## 🏁 Como Rodar Localmente

```bash
# 1. Clone este repositório
git clone https://github.com/ghps2704/QuantumStore

# 2. Navegue até a pasta do projeto
cd react-ecommerce

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```
