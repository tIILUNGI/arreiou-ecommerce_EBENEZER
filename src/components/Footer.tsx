import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[var(--color-arreiou-dark)] text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-[var(--color-arreiou-red)] mb-4">ARREIOU</h3>
            <p className="text-sm text-gray-400">
              Tudo para si ao melhor preço! Proximidade e qualidade para a sua família.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-[var(--color-arreiou-yellow)] mb-4">Links Úteis</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Início</Link></li>
              <li><Link href="/#about" className="text-gray-400 hover:text-white transition-colors">Quem Somos</Link></li>
              <li><Link href="/#categories" className="text-gray-400 hover:text-white transition-colors">Nossas Marcas</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contacto</Link></li>
              <li><Link href="/admin/login" className="text-gray-400 hover:text-white transition-colors">Área Admin</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-[var(--color-arreiou-yellow)] mb-4">Contacto</h4>
            <p className="text-gray-400 text-sm mb-2">geral@arreiou.com</p>
            <p className="text-gray-400 text-sm mb-2">+244 923 309 054</p>
            <p className="text-gray-400 text-sm">Rua D. Moisés Alves de Pinho, Bairro Palanca, Luanda</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-[var(--color-arreiou-yellow)] mb-4">Redes Sociais</h4>
            <div className="flex space-x-4">
              <a href="https://web.facebook.com/Arreiouoficial" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">Facebook</a>
              <a href="https://www.instagram.com/arreiou_tabarato/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">Instagram</a>
              <a href="https://www.linkedin.com/in/arreiou/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          © 2026 Global Education Estagio. Todos os direitos reservados. Coração Ebenezer vilola
        </div>
      </div>
    </footer>
  );
}
