# 🛒 Arreiou E-commerce

Supermercado online Arreiou - Tudo para si ao melhor preço!

## 🚀 Deploy no Vercel

### Passo a Passo:

1. **Prepare o projeto:**
   ```bash
   npm run build
   ```

2. **Deploy no Vercel:**
   - Vá para [vercel.com](https://vercel.com)
   - Clique em "New Project"
   - Importe seu repositório Git
   - Clique em "Deploy"

   Ou use a CLI:
   ```bash
   npm i -g vercel
   vercel
   ```

## 🚀 Deploy no Netlify

### Passo a Passo:

1. **Prepare o projeto:**
   ```bash
   npm run build
   ```

2. **Deploy no Netlify:**
   - Vá para [netlify.com](https://netlify.com)
   - Arraste a pasta `.next` para o campo de deploy
   - Ou conecte ao Git e configure:
     - Build command: `npm run build`
     - Publish directory: `.next`

   Ou use a CLI:
   ```bash
   npm i -g netlify-cli
   netlify deploy --prod
   ```

## 🔐 Credenciais Admin

- **Email:** admin@arreiou.com
- **Password:** admin123

## 📱 Funcionalidades

### Cliente
- 🛒 Carrinho de compras
- 🔍 Pesquisa de produtos
- 📂 Categorias
- 👤 Conta do cliente
- 📦 Histórico de pedidos

### Administrador
- 📊 Dashboard com estatísticas
- 📦 Gestão de produtos (CRUD)
- 📋 Gestão de pedidos
- 👥 Gestão de clientes
- 💬 Mensagens de contacto
- 📈 Estatísticas

## 🛠️ Tecnologias

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Heroicons
- LocalStorage (dados persistentes)

## 📦 Instalação Local

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse: http://localhost:3000

## 📁 Estrutura

```
src/
├── app/                    # Páginas Next.js
│   ├── admin/             # Painel admin
│   ├── cart/              # Carrinho
│   ├── checkout/          # Checkout
│   ├── contact/           # Contacto
│   └── produtos/          # Produtos
├── components/            # Componentes React
├── context/               # Contextos (Auth, Cart, Order, Product)
├── data/                  # Dados mock
└── types/                 # Tipos TypeScript
```

## ⚠️ Nota

Este é um projeto MVP (Minimum Viable Product). Os dados são armazenados no LocalStorage do navegador. Para produção, considere integrar com um backend real (API, banco de dados, autenticação).

---

Feito com ❤️ para Arreiou Supermercado - Angola 🇦🇴
