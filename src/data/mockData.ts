import { Product, Category, User, Order, ContactMessage, Banner, OrderStatus } from '../types';

// Extended Categories with images
export const categories: { name: Category; image: string; description: string; slug: string; productCount: number }[] = [
  { name: 'Bebidas', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=400&q=80', description: 'Águas, sumos, refrigerantes e muito mais.', slug: 'bebidas', productCount: 12 },
  { name: 'Cesta Básica', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80', description: 'Produtos essenciais para a sua casa.', slug: 'cesta-basica', productCount: 15 },
  { name: 'Lacticínios', image: 'https://images.unsplash.com/photo-1563636619-e91000f21fca?auto=format&fit=crop&w=400&q=80', description: 'Leite, queijos, iogurtes fresquinhos.', slug: 'lacticinios', productCount: 10 },
  { name: 'Padaria', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80', description: 'Pão quente e pastelaria variada.', slug: 'padaria', productCount: 8 },
  { name: 'Congelados', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80', description: 'Peixe, carne e legumes congelados.', slug: 'congelados', productCount: 10 },
  { name: 'Higiene', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=400&q=80', description: 'Tudo para a sua limpeza e cuidado pessoal.', slug: 'higiene', productCount: 12 },
  { name: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=400&q=80', description: 'Frutas e legumes frescos selecionados.', slug: 'frutas-legumes', productCount: 20 },
  { name: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=400&q=80', description: 'Carnes frescas e peixes do dia.', slug: 'carnes-peixes', productCount: 15 },
  { name: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=400&q=80', description: 'Snacks, chocolates e guloseimas.', slug: 'snacks-doces', productCount: 18 },
  { name: 'Casa e Bazar', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=400&q=80', description: 'Utensílios para o lar e decoração.', slug: 'casa-bazar', productCount: 14 },
  { name: 'Farmácia', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=400&q=80', description: 'Medicamentos e produtos de saúde.', slug: 'farmacia', productCount: 10 },
  { name: 'Pet Shop', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=400&q=80', description: 'Tudo para o seu animal de estimação.', slug: 'pet-shop', productCount: 12 },
  { name: 'Tecnologias', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80', description: 'Telemóveis, computadores, acessórios e muito mais.', slug: 'tecnologias', productCount: 25 },
];

// Extended Products with more variety
export const products: Product[] = [
  // Bebidas
  { id: '1', name: 'Água Mineral 1.5L', price: 150, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&w=300&q=80', description: 'Água mineral natural.', stock: 100, featured: true, brand: 'Nova Água' },
  { id: '2', name: 'Sumo de Laranja 1L', price: 450, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&w=300&q=80', description: 'Sumo de laranja 100% natural.', stock: 50, brand: 'SucoFresh' },
  { id: 'b1', name: 'Refrigerante Cola 350ml', price: 250, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=300&q=80', description: 'Refrigerante de cola gaseificado.', stock: 80, brand: 'CocaCola' },
  { id: 'b2', name: 'Água com Gás 500ml', price: 200, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=300&q=80', description: 'Água mineral com gás.', stock: 60, brand: 'S. Pellegrino' },
  { id: 'b3', name: 'Sumo de Manga 1L', price: 500, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=300&q=80', description: 'Sumo de manga natural.', stock: 45, brand: 'Tropica' },
  { id: 'b4', name: 'Cerveja Lager 330ml', price: 350, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=300&q=80', description: 'Cerveja lager premium.', stock: 100, brand: 'Cuca' },
  { id: 'b5', name: 'Chá Verde 500ml', price: 400, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=300&q=80', description: 'Chá verde natural.', stock: 40, brand: 'Lipton' },
  { id: 'b6', name: 'Bebida Energética 250ml', price: 600, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?auto=format&fit=crop&w=300&q=80', description: 'Bebida energética para desporto.', stock: 70, brand: 'Red Bull' },
  { id: 'b7', name: 'Leite de Soja 1L', price: 550, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=300&q=80', description: 'Leite de soja natural.', stock: 35, brand: 'Alpro' },
  { id: 'b8', name: 'Smoothie de Frutos Vermelhos', price: 650, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=300&q=80', description: 'Smoothie de frutos vermelhos.', stock: 30, brand: 'Innocent' },
  { id: 'b9', name: 'Café Expresso 250g', price: 1200, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=300&q=80', description: 'Café moído para espresso.', stock: 55, brand: 'Nescafé' },
  { id: 'b10', name: 'Sumo de Ananás 1L', price: 480, category: 'Bebidas', image: 'https://images.unsplash.com/photo-1553522991-71439aa62779?auto=format&fit=crop&w=300&q=80', description: 'Sumo de ananás natural.', stock: 40, brand: 'Del Monte' },

  // Cesta Básica
  { id: '3', name: 'Arroz Branco 1kg', price: 600, category: 'Cesta Básica', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=300&q=80', description: 'Arroz agulha de alta qualidade.', stock: 200, featured: true, brand: 'Ricos' },
  { id: '4', name: 'Feijão Preto 1kg', price: 800, category: 'Cesta Básica', image: 'https://images.unsplash.com/photo-1551462147-3a830026365c?auto=format&fit=crop&w=300&q=80', description: 'Feijão preto selecionado.', stock: 150, brand: 'Kibbutz' },
  { id: 'c1', name: 'Massa Espaguete 500g', price: 350, category: 'Cesta Básica', image: 'https://images.unsplash.com/photo-1551462147-0e830b68b560?auto=format&fit=crop&w=300&q=80', description: 'Massa espaguete italiana.', stock: 120, brand: 'Penne' },
  { id: 'c2', name: 'Azeite Extra Virgem 500ml', price: 2500, category: 'Cesta Básica', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=300&q=80', description: 'Azeite extra virgem de oliveira.', stock: 40, brand: 'Oliva' },
  { id: 'c3', name: 'Óleo de Soja 900ml', price: 550, category: 'Cesta Básica', image: 'https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?auto=format&fit=crop&w=300&q=80', description: 'Óleo de soja refinado.', stock: 180, brand: 'Soya' },
  { id: 'c4', name: 'Sal Marinho 1kg', price: 150, category: 'Cesta Básica', image: 'https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?auto=format&fit=crop&w=300&q=80', description: 'Sal marinho grosso.', stock: 200, brand: 'Maram' },
  { id: 'c5', name: 'Açúcar Refinado 1kg', price: 400, category: 'Cesta Básica', image: 'https://images.unsplash.com/photo-1589119909245-ebf5d2d8b6e1?auto=format&fit=crop&w=300&q=80', description: 'Açúcar refinado branco.', stock: 150, brand: 'União' },
  { id: 'c6', name: 'Farinha de Milho 1kg', price: 350, category: 'Cesta Básica', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=300&q=80', description: 'Farinha de milho para funge.', stock: 100, brand: 'Topo' },
  { id: 'c7', name: 'Café Moído 250g', price: 1000, category: 'Cesta Básica', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=300&q=80', description: 'Café moído tradicional.', stock: 80, brand: 'Nescafé' },
  { id: 'c8', name: 'Molho de Tomate 400g', price: 280, category: 'Cesta Básica', image: 'https://images.unsplash.com/photo-1582284540020-8acbe03f4924?auto=format&fit=crop&w=300&q=80', description: 'Molho de tomate tradicional.', stock: 90, brand: 'Caldo' },
  { id: 'c9', name: 'Atum em Lata 180g', price: 450, category: 'Cesta Básica', image: 'https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?auto=format&fit=crop&w=300&q=80', description: 'Atum em óleo vegetal.', stock: 110, brand: 'Garcia' },
  { id: 'c10', name: 'Sardinha em Lata 125g', price: 380, category: 'Cesta Básica', image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=300&q=80', description: 'Sardinha em tomate.', stock: 95, brand: 'Nº1' },
  { id: 'c11', name: 'Macarrão Instantâneo 75g', price: 200, category: 'Cesta Básica', image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=300&q=80', description: 'Macarrão instantâneo.', stock: 200, brand: 'Mie Seda' },
  { id: 'c12', name: 'Extrato de Tomate 130g', price: 220, category: 'Cesta Básica', image: 'https://images.unsplash.com/photo-1597248881519-db089d3744a5?auto=format&fit=crop&w=300&q=80', description: 'Extrato de tomate concentrado.', stock: 85, brand: ' Heinz' },

  // Lacticínios
  { id: '5', name: 'Leite Meio Gordo 1L', price: 550, category: 'Lacticínios', image: 'https://images.unsplash.com/photo-1563636619-e91000f21fca?auto=format&fit=crop&w=300&q=80', description: 'Leite rico em cálcio.', stock: 100, featured: true, brand: 'Danone' },
  { id: '6', name: 'Iogurte Natural 4pk', price: 1200, category: 'Lacticínios', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=300&q=80', description: 'Iogurte cremoso natural.', stock: 60, brand: 'Danone' },
  { id: 'l1', name: 'Queijo Flamengo 200g', price: 1800, category: 'Lacticínios', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=300&q=80', description: 'Queijo Flamengo curado.', stock: 40, brand: 'Vaqueiro' },
  { id: 'l2', name: 'Leite Integral 1L', price: 500, category: 'Lacticínios', image: 'https://images.unsplash.com/photo-1563636619-e91000f21fca?auto=format&fit=crop&w=300&q=80', description: 'Leite integral fresco.', stock: 90, brand: 'Mimosa' },
  { id: 'l3', name: 'Iogurte de Morango 4pk', price: 1350, category: 'Lacticínios', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=300&q=80', description: 'Iogurte de morango cremoso.', stock: 55, brand: 'Danone' },
  { id: 'l4', name: 'Nata para Cozinha 200ml', price: 450, category: 'Lacticínios', image: 'https://images.unsplash.com/photo-1559561853-08451507cbe7?auto=format&fit=crop&w=300&q=80', description: 'Nata fresca para culinária.', stock: 50, brand: 'Pingo Doce' },
  { id: 'l5', name: 'Manteiga 250g', price: 850, category: 'Lacticínios', image: 'https://images.unsplash.com/photo-1589985270958-bf087b4c9e0c?auto=format&fit=crop&w=300&q=80', description: 'Manteiga sem sal.', stock: 45, brand: 'Vaqueiro' },
  { id: 'l6', name: 'Leite Desnatado 1L', price: 520, category: 'Lacticínios', image: 'https://images.unsplash.com/photo-1563636619-e91000f21fca?auto=format&fit=crop&w=300&q=80', description: 'Leite desnatado rico em cálcio.', stock: 70, brand: 'Danone' },
  { id: 'l7', name: 'Queijo Ralado 100g', price: 650, category: 'Lacticínios', image: 'https://images.unsplash.com/photo-1559561853-08451507cbe7?auto=format&fit=crop&w=300&q=80', description: 'Queijo ralado mixture.', stock: 60, brand: 'Vaqueiro' },
  { id: 'l8', name: 'Leite Condensado 395g', price: 550, category: 'Lacticínios', image: 'https://images.unsplash.com/photo-1559561853-08451507cbe7?auto=format&fit=crop&w=300&q=80', description: 'Leite condensado açucarado.', stock: 50, brand: 'Nestlé' },

  // Padaria
  { id: '7', name: 'Pão de Forma', price: 350, category: 'Padaria', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=300&q=80', description: 'Pão de forma fatiado.', stock: 80, featured: true, brand: 'Bimbo' },
  { id: '8', name: 'Croissant 4pk', price: 900, category: 'Padaria', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=300&q=80', description: 'Croissants amanteigados.', stock: 40, brand: 'Panrico' },
  { id: 'p1', name: 'Pão de Centeio 400g', price: 450, category: 'Padaria', image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=300&q=80', description: 'Pão de centeio integral.', stock: 35, brand: 'Werner' },
  { id: 'p2', name: 'Bolo de Chocolate 400g', price: 1200, category: 'Padaria', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80', description: 'Bolo de chocolate coberturas.', stock: 25, brand: 'Panico' },
  { id: 'p3', name: 'Torradas 200g', price: 380, category: 'Padaria', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=300&q=80', description: 'Torradas crocantes.', stock: 60, brand: 'Bimbo' },
  { id: 'p4', name: 'Pão Integral 500g', price: 400, category: 'Padaria', image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=300&q=80', description: 'Pão integral rico em fibras.', stock: 45, brand: 'Werner' },
  { id: 'p5', name: 'Donuts 4pk', price: 850, category: 'Padaria', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=300&q=80', description: 'Donuts com cobertura.', stock: 30, brand: 'Panrico' },
  { id: 'p6', name: 'Bolo de Milho 350g', price: 950, category: 'Padaria', image: 'https://images.unsplash.com/photo-1508744951622-e92d59575e36?auto=format&fit=crop&w=300&q=80', description: 'Bolo de milho tradicional.', stock: 20, brand: 'Caseiro' },

  // Congelados
  { id: '9', name: 'Lombo de Bacalhau', price: 4500, category: 'Congelados', image: 'https://images.unsplash.com/photo-1534948664737-fce23027ef5a?auto=format&fit=crop&w=300&q=80', description: 'Lombo de bacalhau congelado.', stock: 30, featured: true, brand: 'Pescanova' },
  { id: '10', name: 'Ervilhas 1kg', price: 1200, category: 'Congelados', image: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?auto=format&fit=crop&w=300&q=80', description: 'Ervilhas frescas congeladas.', stock: 50, brand: 'Frozen' },
  { id: 'cn1', name: 'Filé de Pescada 500g', price: 1800, category: 'Congelados', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=300&q=80', description: 'Filé de pescada sem espinhas.', stock: 35, brand: 'Pescanova' },
  { id: 'cn2', name: 'Frango Inteiro 1.5kg', price: 2200, category: 'Congelados', image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=300&q=80', description: 'Frango inteiro congelado.', stock: 40, brand: 'Frangol' },
  { id: 'cn3', name: 'Batatas Fritas 1kg', price: 950, category: 'Congelados', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=300&q=80', description: 'Batatas fritas para fritar.', stock: 60, brand: 'McCain' },
  { id: 'cn4', name: 'Lasanha Bolonhesa 600g', price: 1500, category: 'Congelados', image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=300&q=80', description: 'Lasanha pré-cozinhada.', stock: 25, brand: 'Buitoni' },
  { id: 'cn5', name: 'Pizza Mussarela 350g', price: 1300, category: 'Congelados', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80', description: 'Pizza mussarela congelada.', stock: 35, brand: 'Dr. Oetker' },
  { id: 'cn6', name: 'Camarões 300g', price: 3500, category: 'Congelados', image: 'https://images.unsplash.com/photo-1565680018093-ebb6b9c8ee7b?auto=format&fit=crop&w=300&q=80', description: 'Camarões descascados.', stock: 20, brand: 'Pescanova' },
  { id: 'cn7', name: 'Almondegas 400g', price: 1100, category: 'Congelados', image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=300&q=80', description: 'Almondegas prontas.', stock: 30, brand: 'Findus' },
  { id: 'cn8', name: 'Espinafres 500g', price: 650, category: 'Congelados', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=300&q=80', description: 'Espinafres picados.', stock: 45, brand: 'Frozen' },

  // Higiene
  { id: '11', name: 'Detergente para Loiça', price: 650, category: 'Higiene', image: 'https://images.unsplash.com/photo-1585832770484-e380295f7c35?auto=format&fit=crop&w=300&q=80', description: 'Detergente concentrado.', stock: 100, brand: 'Fairy' },
  { id: '12', name: 'Papel Higiénico 6pk', price: 1500, category: 'Higiene', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=300&q=80', description: 'Papel higiénico suave.', stock: 80, brand: 'Renova' },
  { id: 'h1', name: 'Shampoo 400ml', price: 1200, category: 'Higiene', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=300&q=80', description: 'Shampoo suavizante.', stock: 60, brand: 'Pantene' },
  { id: 'h2', name: 'Sabonete Líquido 500ml', price: 850, category: 'Higiene', image: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?auto=format&fit=crop&w=300&q=80', description: 'Sabonete líquido corporal.', stock: 55, brand: 'Dove' },
  { id: 'h3', name: 'Desodorizante 150ml', price: 950, category: 'Higiene', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=300&q=80', description: 'Desodorizante roll-on.', stock: 50, brand: 'Rexona' },
  { id: 'h4', name: 'Creme Dental 100ml', price: 450, category: 'Higiene', image: 'https://images.unsplash.com/photo-1559650656-5e7e3f496f97?auto=format&fit=crop&w=300&q=80', description: 'Creme dental com flúor.', stock: 70, brand: 'Colgate' },
  { id: 'h5', name: 'Escova de Dentes', price: 350, category: 'Higiene', image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=300&q=80', description: 'Escova de dentes macia.', stock: 65, brand: 'Oral-B' },
  { id: 'h6', name: 'Amaciador de Roupa 1L', price: 1100, category: 'Higiene', image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=300&q=80', description: 'Amaciador de roupa concentrado.', stock: 45, brand: 'Lenor' },
  { id: 'h7', name: 'Lixívia 1L', price: 380, category: 'Higiene', image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=300&q=80', description: 'Lixívia branqueadora.', stock: 90, brand: 'Ace' },
  { id: 'h8', name: 'Sabão em Pó 1kg', price: 650, category: 'Higiene', image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=300&q=80', description: 'Sabão em pó para roupas.', stock: 75, brand: 'Ariel' },
  { id: 'h9', name: 'Gel de Banho 500ml', price: 750, category: 'Higiene', image: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?auto=format&fit=crop&w=300&q=80', description: 'Gel de banho hidratante.', stock: 50, brand: 'Nivea' },
  { id: 'h10', name: 'Creme Facial 50ml', price: 1800, category: 'Higiene', image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&w=300&q=80', description: 'Creme facial antirugas.', stock: 30, brand: 'Nivea' },

  // Frutas e Legumes
  { id: 'fl1', name: 'Banana Prata 1kg', price: 450, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=300&q=80', description: 'Bananas prata frescas.', stock: 80, featured: true },
  { id: 'fl2', name: 'Maçã Fuji 1kg', price: 850, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=300&q=80', description: 'Maçãs fuji selecionadas.', stock: 50 },
  { id: 'fl3', name: 'Laranja 1kg', price: 350, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=300&q=80', description: 'Laranjas suculentas.', stock: 60 },
  { id: 'fl4', name: 'Tomate 1kg', price: 400, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1546470427-e26264be0b11?auto=format&fit=crop&w=300&q=80', description: 'Tomates frescos maduros.', stock: 55 },
  { id: 'fl5', name: 'Cebola 1kg', price: 300, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=300&q=80', description: 'Cebolas médias.', stock: 70 },
  { id: 'fl6', name: 'Alho 200g', price: 250, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2f85?auto=format&fit=crop&w=300&q=80', description: 'Alho português.', stock: 65 },
  { id: 'fl7', name: 'Batata Renova 1kg', price: 350, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1518977676601-b53f82ber75c?auto=format&fit=crop&w=300&q=80', description: 'Batatas médias.', stock: 75 },
  { id: 'fl8', name: 'Cenoura 1kg', price: 380, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?ax_size=auto&fit=crop&w=300&q=80', description: 'Cenouras frescas.', stock: 45 },
  { id: 'fl9', name: 'Abacate 1kg', price: 1200, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=300&q=80', description: 'Abacates maduros.', stock: 30 },
  { id: 'fl10', name: 'Manga Palmer 1kg', price: 950, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=300&q=80', description: 'Mangas palmer doces.', stock: 35 },
  { id: 'fl11', name: 'Alface 1un', price: 250, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=300&q=80', description: 'Alface fresca.', stock: 40 },
  { id: 'fl12', name: 'Brócolos 500g', price: 350, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=300&q=80', description: 'Brócolos frescos.', stock: 35 },
  { id: 'fl13', name: 'Couve-Flor 1un', price: 450, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&w=300&q=80', description: 'Couve-flor branca.', stock: 25 },
  { id: 'fl14', name: 'Espinafre 300g', price: 280, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=300&q=80', description: 'Espinafres frescos.', stock: 30 },
  { id: 'fl15', name: 'Limão 500g', price: 300, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=300&q=80', description: 'Limões frescos.', stock: 45 },
  { id: 'fl16', name: 'Morango 250g', price: 750, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=300&q=80', description: 'Morangos frescos.', stock: 20 },
  { id: 'fl17', name: 'Uva Red Globe 500g', price: 850, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=300&q=80', description: 'Uvas sem sementes.', stock: 25 },
  { id: 'fl18', name: 'Melancia 1un', price: 650, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1563114773-84221bd62daa?auto=format&fit=crop&w=300&q=80', description: 'Melancia madura.', stock: 20 },
  { id: 'fl19', name: 'Abacaxi 1un', price: 550, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=300&q=80', description: 'Abacaxi fresco.', stock: 30 },
  { id: 'fl20', name: 'Pepino 1kg', price: 320, category: 'Frutas e Legumes', image: 'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=300&q=80', description: 'Pepinos frescos.', stock: 40 },

  // Carnes e Peixes
  { id: 'cp1', name: 'Frango Peito 1kg', price: 1800, category: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=300&q=80', description: 'Peito de frango fresco.', stock: 40, featured: true },
  { id: 'cp2', name: 'Carne de Vaca Picanha 1kg', price: 4500, category: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=300&q=80', description: 'Picanha de vacca Angus.', stock: 15 },
  { id: 'cp3', name: 'Bife de Frango 500g', price: 950, category: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=300&q=80', description: 'Bifes de frango.', stock: 35 },
  { id: 'cp4', name: 'Costela de Vaca 1kg', price: 2800, category: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80', description: 'Costela de vacca.', stock: 20 },
  { id: 'cp5', name: 'Linguiça Toscana 500g', price: 1200, category: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=300&q=80', description: 'Linguiça toscana.', stock: 30 },
  { id: 'cp6', name: 'Salsichas 12un', price: 650, category: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1614090423349-e4c8e5d03c0d?auto=format&fit=crop&w=300&q=80', description: 'Salsichas de frango.', stock: 45 },
  { id: 'cp7', name: 'Filé de Salmon 500g', price: 3500, category: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&w=300&q=80', description: 'Filé de salmão fresco.', stock: 15 },
  { id: 'cp8', name: 'Cação em Postes 1kg', price: 1500, category: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=300&q=80', description: 'Cação fresco.', stock: 25 },
  { id: 'cp9', name: 'Carne de Porco Entrecosto 1kg', price: 2200, category: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=300&q=80', description: 'Entrecosto de porco.', stock: 20 },
  { id: 'cp10', name: 'Fígado de Frango 500g', price: 650, category: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=300&q=80', description: 'Fígado de frango.', stock: 30 },
  { id: 'cp11', name: 'Coração de Frango 500g', price: 550, category: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=300&q=80', description: 'Coração de frango.', stock: 35 },
  { id: 'cp12', name: 'Atum Fresco 1kg', price: 2800, category: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?auto=format&fit=crop&w=300&q=80', description: 'Atum fresco.', stock: 15 },
  { id: 'cp13', name: 'Rim de Boi 500g', price: 850, category: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=300&q=80', description: 'Rim de boi.', stock: 20 },
  { id: 'cp14', name: 'Pernil de Porco 1kg', price: 2500, category: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=300&q=80', description: 'Pernil de porco.', stock: 18 },
  { id: 'cp15', name: 'Camarão Grande 500g', price: 4200, category: 'Carnes e Peixes', image: 'https://images.unsplash.com/photo-1565680018093-ebb6b9c8ee7b?auto=format&fit=crop&w=300&q=80', description: 'Camarão grande fresco.', stock: 10 },

  // Snacks e Doces
  { id: 'sd1', name: 'Batatas Chips 150g', price: 450, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=300&q=80', description: 'Batatas chips crocantes.', stock: 60, featured: true, brand: 'Lays' },
  { id: 'sd2', name: 'Chocolate ao Leite 100g', price: 550, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=300&q=80', description: 'Chocolate ao leite.', stock: 70, brand: 'Milka' },
  { id: 'sd3', name: 'Amendoim Torrado 200g', price: 650, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=300&q=80', description: 'Amendoim salgado.', stock: 50, brand: 'Cock' },
  { id: 'sd4', name: 'Biscoito Cream Cracker 400g', price: 380, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=300&q=80', description: 'Biscoitos Cream Cracker.', stock: 55, brand: 'Nestlé' },
  { id: 'sd5', name: 'Gomas de Frutas 150g', price: 350, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=300&q=80', description: 'Gomas de frutas.', stock: 45, brand: 'Haribo' },
  { id: 'sd6', name: 'Barra de Cereais 30g', price: 280, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?auto=format&fit=crop&w=300&q=80', description: 'Barra de cereais.', stock: 80, brand: 'Kellogg' },
  { id: 'sd7', name: 'Pipoca Doce 100g', price: 320, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1577927238131-e0d4d4a2a32a?auto=format&fit=crop&w=300&q=80', description: 'Pipoca doce.', stock: 40, brand: 'Parmalat' },
  { id: 'sd8', name: 'Bolacha Maria 300g', price: 350, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=300&q=80', description: 'Bolacha Maria.', stock: 65, brand: 'María' },
  { id: 'sd9', name: 'Chocolate Negro 70% 100g', price: 650, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=300&q=80', description: 'Chocolate negro 70%.', stock: 50, brand: 'Lindt' },
  { id: 'sd10', name: 'Pastilha Elástica 12un', price: 200, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1606503826002-21c830c32e99?auto=format&fit=crop&w=300&q=80', description: 'Pastilha elástica.', stock: 100, brand: 'Trident' },
  { id: 'sd11', name: 'Doce de Gila 400g', price: 450, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=300&q=80', description: 'Doce de gila.', stock: 35, brand: 'Caseiro' },
  { id: 'sd12', name: 'Nuggets de Frango 400g', price: 1100, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=300&q=80', description: 'Nuggets de frango.', stock: 40, brand: 'Findus' },
  { id: 'sd13', name: 'Torradas Picantes 150g', price: 380, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=300&q=80', description: 'Torradas picantes.', stock: 45, brand: 'Bolacha' },
  { id: 'sd14', name: 'Mel 500g', price: 1200, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=300&q=80', description: 'Mel 100% natural.', stock: 30, brand: 'Melalência' },
  { id: 'sd15', name: 'Gelado Magnum 4un', price: 1350, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=300&q=80', description: 'Gelado de chocolate.', stock: 25, brand: 'Magnum' },
  { id: 'sd16', name: 'Wafer Chocolate 150g', price: 420, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=300&q=80', description: 'Wafer com chocolate.', stock: 55, brand: 'KitKat' },
  { id: 'sd17', name: 'Barra Proteína 40g', price: 580, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?auto=format&fit=crop&w=300&q=80', description: 'Barra de proteína.', stock: 40, brand: 'Powerbar' },
  { id: 'sd18', name: 'Fruta Seca Mista 250g', price: 850, category: 'Snacks e Doces', image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=300&q=80', description: 'Mistura de frutas secas.', stock: 30, brand: 'Natural' },

  // Casa e Bazar
  { id: 'cb1', name: 'Vaso de Cozinha 5L', price: 1200, category: 'Casa e Bazar', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=300&q=80', description: 'Vaso de plástico.', stock: 40 },
  { id: 'cb2', name: 'Tábua de Corte', price: 850, category: 'Casa e Bazar', image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&w=300&q=80', description: 'Tábua de corte de madeira.', stock: 35 },
  { id: 'cb3', name: 'Jogo de Panelas 7pcs', price: 8500, category: 'Casa e Bazar', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=300&q=80', description: 'Jogo de panelas antiaderente.', stock: 15, featured: true },
  { id: 'cb4', name: 'Toalha de Mesa 1.5x2m', price: 2200, category: 'Casa e Bazar', image: 'https://images.unsplash.com/photo-1528822855841-e8bf8e6f10a1?auto=format&fit=crop&w=300&q=80', description: 'Toalha de mesa plastik.', stock: 25 },
  { id: 'cb5', name: 'Cortinado 2m', price: 3500, category: 'Casa e Bazar', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=300&q=80', description: 'Cortinado transparente.', stock: 20 },
  { id: 'cb6', name: 'Almofada Decorativa', price: 1500, category: 'Casa e Bazar', image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=300&q=80', description: 'Almofada para sofá.', stock: 30 },
  { id: 'cb7', name: 'Candeeiro de Mesa', price: 2500, category: 'Casa e Bazar', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=300&q=80', description: 'Candeeiro LED.', stock: 20 },
  { id: 'cb8', name: 'Relógio de Parede', price: 1800, category: 'Casa e Bazar', image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=300&q=80', description: 'Relógio silencioso.', stock: 25 },
  { id: 'cb9', name: 'Organizador de Armário', price: 950, category: 'Casa e Bazar', image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=300&q=80', description: 'Organizador de roupas.', stock: 40 },
  { id: 'cb10', name: 'Capas para Almofadas 4un', price: 1200, category: 'Casa e Bazar', image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=300&q=80', description: 'Capas removíveis.', stock: 35 },
  { id: 'cb11', name: 'Balde de Plástico', price: 450, category: 'Casa e Bazar', image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=300&q=80', description: 'Balde de 10 litros.', stock: 50 },
  { id: 'cb12', name: 'Esponja de Cozinha 5un', price: 350, category: 'Casa e Bazar', image: 'https://images.unsplash.com/photo-1585832770484-e380295f7c35?auto=format&fit=crop&w=300&q=80', description: 'Esponjas multiuso.', stock: 80 },
  { id: 'cb13', name: 'Pano de Cozinha 10un', price: 550, category: 'Casa e Bazar', image: 'https://images.unsplash.com/photo-1585832770484-e380295f7c35?auto=format&fit=crop&w=300&q=80', description: 'Panos de cozinha.', stock: 60 },
  { id: 'cb14', name: 'Saco de Lixo 50un', price: 650, category: 'Casa e Bazar', image: 'https://images.unsplash.com/photo-1585832770484-e380295f7c35?auto=format&fit=crop&w=300&q=80', description: 'Sacos de lixo.', stock: 70 },

  // Farmácia
  { id: 'f1', name: 'Paracetamol 500mg 20cp', price: 350, category: 'Farmácia', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80', description: 'Analgésico e antitérmico.', stock: 100, brand: 'Panadol' },
  { id: 'f2', name: 'Ibuprofeno 400mg 30cp', price: 650, category: 'Farmácia', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80', description: 'Anti-inflamatório.', stock: 80, brand: 'Brufen' },
  { id: 'f3', name: 'Vitamina C 1000mg 30cp', price: 850, category: 'Farmácia', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=300&q=80', description: 'Suplemento vitamínico.', stock: 60, brand: 'Redoxon' },
  { id: 'f4', name: 'Protetor Solar FPS50 100ml', price: 2500, category: 'Farmácia', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=300&q=80', description: 'Protetor solar.', stock: 40, brand: 'Nivea' },
  { id: 'f5', name: 'Ben-u-ron 500mg 20cp', price: 400, category: 'Farmácia', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80', description: 'Paracetamol.', stock: 90, brand: 'Ben-u-ron' },
  { id: 'f6', name: 'Compressas Esterilizadas 10un', price: 450, category: 'Farmácia', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80', description: 'Compressas gaze.', stock: 70 },
  { id: 'f7', name: 'Pensos Rápidos 20un', price: 350, category: 'Farmácia', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80', description: 'Pensos adesivos.', stock: 85, brand: 'Band-Aid' },
  { id: 'f8', name: 'Água Oxigenada 100ml', price: 280, category: 'Farmácia', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80', description: 'Água oxigenada.', stock: 60 },
  { id: 'f9', name: 'Soro Fisiológico 500ml', price: 380, category: 'Farmácia', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80', description: 'Soro fisiológico.', stock: 55 },
  { id: 'f10', name: 'Xarope para Tosse 150ml', price: 750, category: 'Farmácia', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80', description: 'Xarope expectorante.', stock: 45, brand: 'Strepsils' },

  // Pet Shop
  { id: 'ps1', name: 'Ração Cão Adulto 10kg', price: 5500, category: 'Pet Shop', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=300&q=80', description: 'Ração completa para cão.', stock: 30, featured: true, brand: 'Pedigree' },
  { id: 'ps2', name: 'Ração Gato Adulto 3kg', price: 3200, category: 'Pet Shop', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=300&q=80', description: 'Ração para gatos.', stock: 25, brand: 'Whiskas' },
  { id: 'ps3', name: 'Osso de Borracha', price: 450, category: 'Pet Shop', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=300&q=80', description: 'Brinquedo para cão.', stock: 40, brand: 'Kong' },
  { id: 'ps4', name: 'Coleira para Cão', price: 850, category: 'Pet Shop', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=300&q=80', description: 'Coleira ajustável.', stock: 35 },
  { id: 'ps5', name: 'Areia para Gato 5kg', price: 1200, category: 'Pet Shop', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=300&q=80', description: 'Areia aglomerante.', stock: 30, brand: 'Cat s Best' },
  { id: 'ps6', name: 'Petisco para Cão 100g', price: 550, category: 'Pet Shop', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=300&q=80', description: 'Bifinhos para cão.', stock: 45, brand: 'Pedigree' },
  { id: 'ps7', name: 'Bebedouro Automático', price: 2500, category: 'Pet Shop', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=300&q=80', description: 'Bebedouro para pets.', stock: 20 },
  { id: 'ps8', name: 'Cama para Cão M', price: 3500, category: 'Pet Shop', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=300&q=80', description: 'Cama macia.', stock: 15 },
  { id: 'ps9', name: 'Ração Cão Filhote 5kg', price: 3800, category: 'Pet Shop', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=300&q=80', description: 'Ração para filhotes.', stock: 25, brand: 'Royal Canin' },
  { id: 'ps10', name: 'Arranhador para Gato', price: 2800, category: 'Pet Shop', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=300&q=80', description: 'Arranhador de sisal.', stock: 15 },
  { id: 'ps11', name: 'Shampoo Pet 250ml', price: 750, category: 'Pet Shop', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=300&q=80', description: 'Shampoo para cães.', stock: 35 },
  { id: 'ps12', name: 'Coleira para Gato', price: 550, category: 'Pet Shop', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=300&q=80', description: 'Coleira com sino.', stock: 30 },

  // Tecnologias
  { id: 't1', name: 'Smartphone Samsung Galaxy A54', price: 125000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=300&q=80', description: 'Smartphone 6.4 polegadas, 8GB RAM, 128GB armazenamento.', stock: 25, featured: true, brand: 'Samsung' },
  { id: 't2', name: 'iPhone 15 Pro 128GB', price: 285000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=300&q=80', description: 'iPhone 15 Pro com Chip A17 Pro, 128GB.', stock: 15, brand: 'Apple' },
  { id: 't3', name: 'Laptop HP Pavilion 15', price: 145000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=300&q=80', description: 'Laptop 15.6 polegada, Intel i7, 16GB RAM, 512GB SSD.', stock: 12, brand: 'HP' },
  { id: 't4', name: 'MacBook Air M2', price: 220000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=300&q=80', description: 'MacBook Air com Chip M2, 256GB SSD, 8GB RAM.', stock: 10, brand: 'Apple' },
  { id: 't5', name: 'Tablet Samsung Tab S9', price: 95000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=300&q=80', description: 'Tablet 11 polegadas, 8GB RAM, 128GB.', stock: 18, brand: 'Samsung' },
  { id: 't6', name: 'Smartwatch Apple Watch Series 9', price: 85000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=300&q=80', description: 'Smartwatch GPS 45mm, caixa de alumíno.', stock: 20, brand: 'Apple' },
  { id: 't7', name: 'Smartwatch Samsung Galaxy Watch 6', price: 65000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=300&q=80', description: 'Smartwatch 44mm, GPS, resistente à água.', stock: 22, brand: 'Samsung' },
  { id: 't8', name: 'Fone de Ouvido Bluetooth Sony WH-1000XM5', price: 75000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=300&q=80', description: 'Fone de ouvido sem fio com cancelamento de ruído.', stock: 30, brand: 'Sony' },
  { id: 't9', name: 'AirPods Pro 2ª Geração', price: 45000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=300&q=80', description: 'AirPods Pro com cancelamento de ruído.', stock: 35, brand: 'Apple' },
  { id: 't10', name: 'Consola PlayStation 5', price: 185000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=300&q=80', description: 'Consola PS5 com disco de 825GB.', stock: 8, brand: 'Sony' },
  { id: 't11', name: 'Consola Xbox Series X', price: 145000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=300&q=80', description: 'Consola Xbox Series X 1TB.', stock: 10, brand: 'Microsoft' },
  { id: 't12', name: 'Nintendo Switch OLED', price: 85000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=300&q=80', description: 'Nintendo Switch com ecrã OLED.', stock: 15, brand: 'Nintendo' },
  { id: 't13', name: 'Monitor LG UltraWide 29"', price: 65000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=300&q=80', description: 'Monitor ultrawide 29 polegadas Full HD.', stock: 12, brand: 'LG' },
  { id: 't14', name: 'Teclado Mecânico RGB', price: 15000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=300&q=80', description: 'Teclado mecânico gaming com RGB.', stock: 40, brand: 'Logitech' },
  { id: 't15', name: 'Rato Gaming Logitech G502', price: 12000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=300&q=80', description: 'Rato gaming com sensor HERO.', stock: 35, brand: 'Logitech' },
  { id: 't16', name: 'Webcam Full HD Logitech C920', price: 18000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?auto=format&fit=crop&w=300&q=80', description: 'Webcam 1080p com correção de luz.', stock: 25, brand: 'Logitech' },
  { id: 't17', name: 'Disco SSD Externo Samsung 1TB', price: 25000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=300&q=80', description: 'Disco SSD portátil 1TB USB 3.2.', stock: 30, brand: 'Samsung' },
  { id: 't18', name: 'Pen USB 64GB', price: 2500, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1618410320928-25228d811631?auto=format&fit=crop&w=300&q=80', description: 'Pen USB 3.0 64GB.', stock: 100, brand: 'SanDisk' },
  { id: 't19', name: 'Carregador Wireless 15W', price: 8500, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1591290619762-c588e3b59910?auto=format&fit=crop&w=300&q=80', description: 'Carregador sem fio rápido 15W.', stock: 45, brand: 'Anker' },
  { id: 't20', name: 'Powerbank 20000mAh', price: 12000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=300&q=80', description: 'Carregador portátil 20000mAh.', stock: 50, brand: 'Anker' },
  { id: 't21', name: 'Router WiFi TP-Link Archer AX73', price: 35000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=300&q=80', description: 'Router WiFi 6 AX5400 Mbps.', stock: 20, brand: 'TP-Link' },
  { id: 't22', name: 'Impressora HP LaserJet Pro', price: 45000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=300&q=80', description: 'Impressora laser a cores WiFi.', stock: 15, brand: 'HP' },
  { id: 't23', name: 'Smart TV LG 55" 4K', price: 145000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=300&q=80', description: 'Smart TV 55 polegadas 4K UHD.', stock: 10, brand: 'LG' },
  { id: 't24', name: 'Smart TV Samsung 50" 4K', price: 125000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&w=300&q=80', description: 'Smart TV 50 polegadas 4K Crystal UHD.', stock: 12, brand: 'Samsung' },
  { id: 't25', name: 'Coluna Bluetooth JBL Flip 6', price: 22000, category: 'Tecnologias', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=300&q=80', description: 'Coluna portátil à prova de água.', stock: 28, brand: 'JBL' },
];

// Banner data
export const banners: Banner[] = [
  { id: '1', title: 'Promoção de Picanha', subtitle: '40% de desconto', image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1200&q=80', link: '/categories/carnes-peixes', isActive: true, order: 1 },
  { id: '2', title: 'Frete Grátis', subtitle: 'Em compras acima de 10.000 Kz', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80', link: '/', isActive: true, order: 2 },
  { id: '3', title: 'Novidades em Frutas', subtitle: 'Frutas frescas do campo', image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1200&q=80', link: '/categories/frutas-legumes', isActive: true, order: 3 },
];

// Sample Users
export const users: User[] = [
  { id: '1', email: 'admin@arreiou.com', name: 'Admin Arreiou', phone: '+244 923 000 000', role: 'admin', createdAt: '2024-01-01T00:00:00Z' },
  { id: '2', email: 'cliente@email.com', name: 'João Silva', phone: '+244 923 123 456', address: 'Luanda, Angola', role: 'customer', createdAt: '2024-06-15T10:30:00Z' },
];

// Sample Orders
export const orders: Order[] = [
  {
    id: '1',
    orderNumber: 'ARR-2024-001',
    userId: '2',
    userName: 'João Silva',
    userEmail: 'cliente@email.com',
    userPhone: '+244 923 123 456',
    userAddress: 'Rua Principal, 123, Luanda',
    items: [
      { productId: '1', productName: 'Água Mineral 1.5L', productImage: 'https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&w=300&q=80', price: 150, quantity: 2, total: 300 },
      { productId: '3', productName: 'Arroz Branco 1kg', productImage: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=300&q=80', price: 600, quantity: 1, total: 600 },
    ],
    subtotal: 900,
    deliveryFee: 0,
    discount: 0,
    total: 900,
    status: 'pending',
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    createdAt: '2024-12-01T10:30:00Z',
    updatedAt: '2024-12-01T10:30:00Z',
  },
  {
    id: '2',
    orderNumber: 'ARR-2024-002',
    userId: '2',
    userName: 'João Silva',
    userEmail: 'cliente@email.com',
    userPhone: '+244 923 123 456',
    userAddress: 'Rua Secundária, 456, Luanda',
    items: [
      { productId: '9', productName: 'Lombo de Bacalhau', productImage: 'https://images.unsplash.com/photo-1534948664737-fce23027ef5a?auto=format&fit=crop&w=300&q=80', price: 4500, quantity: 1, total: 4500 },
    ],
    subtotal: 4500,
    deliveryFee: 0,
    discount: 500,
    total: 4000,
    status: 'confirmed',
    paymentMethod: 'transfer',
    paymentStatus: 'paid',
    notes: 'Por favor, sem cebola',
    createdAt: '2024-12-02T14:20:00Z',
    updatedAt: '2024-12-02T15:00:00Z',
    estimatedDelivery: '2024-12-04',
  },
  {
    id: '3',
    orderNumber: 'ARR-2024-003',
    userId: '2',
    userName: 'Maria Santos',
    userEmail: 'maria@email.com',
    userPhone: '+244 923 456 789',
    userAddress: 'Av. 4 de Fevereiro, 789, Luanda',
    items: [
      { productId: '5', productName: 'Leite Meio Gordo 1L', productImage: 'https://images.unsplash.com/photo-1563636619-e91000f21fca?auto=format&fit=crop&w=300&q=80', price: 550, quantity: 3, total: 1650 },
      { productId: '6', productName: 'Iogurte Natural 4pk', productImage: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=300&q=80', price: 1200, quantity: 2, total: 2400 },
    ],
    subtotal: 4050,
    deliveryFee: 0,
    discount: 0,
    total: 4050,
    status: 'delivered',
    paymentMethod: 'cash',
    paymentStatus: 'paid',
    createdAt: '2024-11-28T09:15:00Z',
    updatedAt: '2024-11-30T16:00:00Z',
    deliveredAt: '2024-11-30T16:00:00Z',
  },
];

// Sample Contact Messages
export const contactMessages: ContactMessage[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao@email.com',
    phone: '+244 923 123 456',
    subject: 'Dúvida sobre pedido',
    message: 'Gostaria de saber o estado do meu pedido ARR-2024-002.',
    status: 'new',
    priority: 'medium',
    createdAt: '2024-12-03T10:00:00Z',
  },
  {
    id: '2',
    name: 'Maria Santos',
    email: 'maria@email.com',
    subject: 'Elogio',
    message: 'Excelente atendimento! Vou continuar a comprar na Arreiou.',
    status: 'replied',
    priority: 'low',
    createdAt: '2024-12-02T15:30:00Z',
    repliedAt: '2024-12-02T16:00:00Z',
    repliedBy: 'Admin',
  },
];

// Helper functions
export function getCategoryBySlug(slug: string) {
  return categories.find(c => c.slug === slug);
}

export function getProductsByCategory(categoryName: Category) {
  return products.filter(p => p.category === categoryName);
}

export function getFeaturedProducts() {
  return products.filter(p => p.featured);
}

export function getProductById(id: string) {
  return products.find(p => p.id === id);
}

export function searchProducts(query: string) {
  const lowerQuery = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.category.toLowerCase().includes(lowerQuery) ||
    p.brand?.toLowerCase().includes(lowerQuery)
  );
}
