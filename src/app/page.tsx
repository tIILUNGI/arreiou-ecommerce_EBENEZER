'use client';

import Image from 'next/image';
import Link from 'next/link';
import { categories, banners, getFeaturedProducts } from '../data/mockData';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import { 
  ArrowRightIcon,
  StarIcon,
  TruckIcon,
  ShieldCheckIcon,
  CurrencyDollarIcon,
  PhoneIcon
} from '@heroicons/react/24/outline';

export default function Home() {
  const { products } = useProducts();
  const featuredProducts = products.filter(p => p.featured).slice(0, 8);

  return (
    <div className="flex flex-col space-y-16 pb-20">
      {/* Hero Section with Banner Carousel */}
      <section className="relative h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-arreiou-red)]/90 to-[var(--color-arreiou-yellow)]/80 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1920&q=80')" }}
        />
        <div className="relative z-20 text-center space-y-6 px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
            TUDO PARA SI AO <br />
            <span className="text-[var(--color-arreiou-yellow)]">MELHOR PREÇO!</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto font-medium text-white/90">
            Proximidade e qualidade ao melhor preço para a sua família. 
            Entrega rápida em Luanda.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link href="/produtos" className="bg-white text-[var(--color-arreiou-red)] font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg text-lg">
              Ver Produtos
            </Link>
            <Link href="/#categories" className="bg-transparent border-2 border-white text-white font-bold px-8 py-4 rounded-full hover:bg-white/10 transition-all text-lg">
              Explorar Categorias
            </Link>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowRightIcon className="h-6 w-6 text-white rotate-90" />
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-arreiou-red/10 rounded-full">
                <TruckIcon className="h-6 w-6 text-arreiou-red" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Entrega Grátis</h3>
                <p className="text-sm text-gray-500">Em compras +10.000 Kz</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-arreiou-red/10 rounded-full">
                <ShieldCheckIcon className="h-6 w-6 text-arreiou-red" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Qualidade Garantida</h3>
                <p className="text-sm text-gray-500">Produtos selecionados</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-arreiou-red/10 rounded-full">
                <CurrencyDollarIcon className="h-6 w-6 text-arreiou-red" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Melhor Preço</h3>
                <p className="text-sm text-gray-500">Sempre o melhor negócio</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-arreiou-red/10 rounded-full">
                <PhoneIcon className="h-6 w-6 text-arreiou-red" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Suporte 24/7</h3>
                <p className="text-sm text-gray-500">Estamos sempre disponíveis</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Nossas Categorias</h2>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-gray-500">
            Escolha o que precisa entre as nossas diversas categorias de produtos.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Link 
              key={category.name} 
              href={`/categories/${category.slug}`}
              className="group relative aspect-square rounded-xl overflow-hidden shadow-md transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-3">
                <h3 className="text-sm font-bold text-white">{category.name}</h3>
                <span className="text-xs text-gray-300">{category.productCount} produtos</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/produtos" className="inline-flex items-center text-arreiou-red font-semibold hover:underline">
            Ver todos os produtos <ArrowRightIcon className="h-4 w-4 ml-1" />
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Produtos em Destaque</h2>
            <p className="text-gray-500 mt-1">Os melhores produtos selecionados para si</p>
          </div>
          <Link href="/produtos?featured=true" className="hidden sm:flex items-center text-arreiou-red font-semibold hover:underline">
            Ver todos <ArrowRightIcon className="h-4 w-4 ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-arreiou-red py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <span className="bg-arreiou-yellow text-arreiou-dark px-3 py-1 rounded-full text-sm font-bold">
                PROMOÇÃO
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold mt-4 mb-4">
                Frete Grátis em Compras Acima de 10.000 Kz
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Aproveite a entrega gratuita para toda a Luanda. 
                Compre mais e poupe mais com a Arreiou!
              </p>
              <Link href="/produtos" className="inline-flex items-center bg-white text-arreiou-red font-bold px-6 py-3 rounded-full hover:bg-gray-100 transition-colors">
                Comprar Agora
              </Link>
            </div>
            <div className="relative h-64 md:h-80 lg:h-96">
              <Image
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80"
                alt="Promoção"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Por Que Escolher a Arreiou?</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-arreiou-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <TruckIcon className="h-8 w-8 text-arreiou-red" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Entrega Rápida</h3>
            <p className="text-gray-600">Entregamos em toda a Luanda dentro de 24-48 horas após o seu pedido.</p>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-arreiou-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheckIcon className="h-8 w-8 text-arreiou-red" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Produtos de Qualidade</h3>
            <p className="text-gray-600">Todos os nossos produtos são selecionados e verificados para garantir a melhor qualidade.</p>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-arreiou-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CurrencyDollarIcon className="h-8 w-8 text-arreiou-red" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Preços Acessíveis</h3>
            <p className="text-gray-600">Trabalhamos todos os dias para oferecer os melhores preços do mercado.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-arreiou-red to-arreiou-dark py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <span className="text-4xl md:text-5xl font-extrabold">+4000</span>
              <p className="text-lg font-medium">Colaboradores</p>
            </div>
            <div className="space-y-2">
              <span className="text-4xl md:text-5xl font-extrabold">50+</span>
              <p className="text-lg font-medium">Lojas</p>
            </div>
            <div className="space-y-2">
              <span className="text-4xl md:text-5xl font-extrabold">4</span>
              <p className="text-lg font-medium">Centros Logísticos</p>
            </div>
            <div className="space-y-2">
              <span className="text-4xl md:text-5xl font-extrabold">Líder</span>
              <p className="text-lg font-medium">Em Proximidade</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80"
            alt="Equipa Arreiou"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">Quem Somos</h2>
          <p className="text-lg text-gray-600">
            O nosso compromisso é criar oportunidades, especialmente para jovens recém-formados e pessoas à procura do primeiro emprego, contribuindo para a redução do desemprego e promover o desenvolvimento e a inclusão social.
          </p>
          <p className="text-lg text-gray-600">
            A cada nova loja inaugurada, contribuímos para o desenvolvimento local e facilitamos o acesso a produtos de qualidade ao preço mais baixo.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <StarIcon className="h-5 w-5 text-arreiou-yellow" />
              <span className="font-medium">Mais de 50 lojas</span>
            </div>
            <div className="flex items-center gap-2">
              <StarIcon className="h-5 w-5 text-arreiou-yellow" />
              <span className="font-medium">4 centros logísticos</span>
            </div>
            <div className="flex items-center gap-2">
              <StarIcon className="h-5 w-5 text-arreiou-yellow" />
              <span className="font-medium">+4000 colaboradores</span>
            </div>
          </div>
          <Link href="/contact" className="btn-primary inline-block text-lg px-8 py-3">
            Fale Connosco
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Receba as Nossas Ofertas</h2>
          <p className="text-gray-600 mb-8">
            Subscreva a nossa newsletter e receba as melhores promoções directamente no seu email.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="O seu email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-arreiou-red focus:border-transparent outline-none"
            />
            <button type="submit" className="btn-primary px-8 py-3 font-bold">
              Subscrever
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
