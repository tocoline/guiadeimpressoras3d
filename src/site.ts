export const SITE = {
  name: 'Guia de Impressoras 3D',
  tagline: 'Escolha, configure e imprima melhor em 3D.',
  url: 'https://guiadeimpressoras3d.com.br',
  description:
    'Guia brasileiro de impressoras 3D e filamentos: comparativos das mais vendidas (Bambu Lab, Creality, Elegoo, Anycubic), PLA, PETG e TPU, resina, primeiros passos, problemas, custos e calculadoras gratuitas.',
  locale: 'pt_BR',
  email: 'contato@guiadeimpressoras3d.com.br',
  // Google Analytics 4 (ID de medição, ex.: G-XXXXXXXXXX). Vazio = não carrega.
  gaId: 'G-5BDG4N1XRL',
  // AdSense (ex.: ca-pub-XXXXXXXXXXXXXXXX). Vazio = não carrega.
  adsenseClient: 'ca-pub-7489608946923439',
  // Verificação do Search Console por meta tag (opcional; prefira verificar por DNS).
  googleVerification: '',
  // Data do último levantamento de preços, notas e avaliações no Mercado Livre.
  levantamento: '2026-12-31',
};

export const AUTORES = {
  'equipe-editorial': {
    nome: 'Equipe Editorial Guia de Impressoras 3D',
    bio: 'Equipe responsável pela pesquisa, redação e revisão dos conteúdos do Guia de Impressoras 3D. Os textos se baseiam em manuais, wikis e fichas técnicas dos fabricantes (Bambu Lab, Prusa, Creality, Elegoo, Anycubic e fabricantes de filamento), em medições publicadas e em dados públicos do Mercado Livre (vendas, notas e avaliações), e são revisados periodicamente.',
  },
} as const;
export type AutorSlug = keyof typeof AUTORES;

export const CATEGORIAS = {
  comparativos: {
    meta: 'Comparativos de impressoras 3D: as mais vendidas e mais bem avaliadas para iniciantes, custo-benefício, multicolor e resina, com tabela e preço.',
    nome: 'Comparativos',
    titulo: 'Comparativos de impressoras 3D',
    icone: '🏆',
    descricao: 'Melhores impressoras 3D por preço, uso e nível de experiência, com tabela de especificações, notas e preços de referência.',
    intro: 'Rankings montados com dados reais do Mercado Livre (vendas, nota e número de avaliações) e com as especificações dos fabricantes: área de impressão, multicolor, estrutura fechada e tecnologia. Não inventamos testes nem notas.',
  },
  'marcas-e-modelos': {
    meta: 'Bambu Lab, Creality, Elegoo, Anycubic: diferenças entre marcas e modelos de impressora 3D, A1, A1 Mini, P1S, Hi, Ender-3 e Centauri Carbon.',
    nome: 'Marcas e Modelos',
    titulo: 'Marcas e modelos de impressoras 3D',
    icone: '🏷️',
    descricao: 'Bambu Lab, Creality, Elegoo e Anycubic: modelos, diferenças e qual escolher.',
    intro: 'Cada marca tem linhas para públicos diferentes, da impressora compacta para começar à fechada para materiais técnicos. Aqui comparamos modelo contra modelo.',
  },
  filamentos: {
    meta: 'Filamentos para impressora 3D: PLA, PETG, TPU, ABS e ASA. Temperatura de bico e mesa, qual usar, como secar e guardar.',
    nome: 'Filamentos',
    titulo: 'Filamentos para impressão 3D',
    icone: '🧵',
    descricao: 'PLA, PETG, TPU, ABS e ASA: temperaturas, diferenças, secagem, armazenamento e marcas.',
    intro: 'O filamento decide a resistência, o acabamento e a facilidade da impressão. Aqui estão as temperaturas de referência dos fabricantes, as diferenças entre os materiais e como cuidar do rolo.',
  },
  resina: {
    meta: 'Impressora 3D de resina: como funciona, se vale a pena, resina ou filamento, lavagem, cura e segurança no manuseio.',
    nome: 'Resina',
    titulo: 'Impressão 3D em resina',
    icone: '💧',
    descricao: 'Como funciona, quando vale a pena, lavagem e cura e cuidados de segurança com a resina.',
    intro: 'A impressão em resina entrega detalhes muito finos, ideal para miniaturas e joias, mas exige pós-processamento e cuidado com a resina líquida. Explicamos quando ela compensa.',
  },
  'primeiros-passos': {
    meta: 'Primeiros passos na impressão 3D: como funciona, como começar, fatiador, nivelamento, primeira impressão e onde baixar modelos.',
    nome: 'Primeiros passos',
    titulo: 'Primeiros passos na impressão 3D',
    icone: '🚀',
    descricao: 'Como funciona, como começar, fatiador, primeira camada e onde achar modelos.',
    intro: 'Guias para quem está começando: do que é uma impressora 3D até a primeira peça bem impressa, com explicações diretas e baseadas nas orientações dos fabricantes.',
  },
  problemas: {
    meta: 'Problemas na impressão 3D: peça soltando da mesa, warping, fios (stringing), bico entupido, filamento que não puxa e camadas falhando.',
    nome: 'Problemas e Soluções',
    titulo: 'Problemas e soluções na impressão 3D',
    icone: '🩺',
    descricao: 'Peça soltando da mesa, warping, fios, entupimento e falhas de camada: causas e o que fazer.',
    intro: 'A maioria dos problemas tem causa conhecida: mesa suja, filamento úmido, temperatura errada ou bico parcialmente entupido. Estes guias mostram como identificar e corrigir.',
  },
  'custos-e-renda': {
    meta: 'Quanto custa imprimir em 3D: filamento, energia e desgaste, quanto gasta uma impressora 3D e como calcular preço para vender.',
    nome: 'Custos e renda',
    titulo: 'Custos da impressão 3D e renda extra',
    icone: '💰',
    descricao: 'Custo por peça, consumo de energia, preço de venda e como ganhar dinheiro com impressão 3D.',
    intro: 'Impressão 3D é barata por peça quando você faz a conta certa: filamento, energia e desgaste. Mostramos os números e as calculadoras para o seu caso.',
  },
  manutencao: {
    meta: 'Manutenção da impressora 3D: limpeza da mesa, troca de bico, lubrificação, calibração e cuidados com o filamento.',
    nome: 'Manutenção',
    titulo: 'Manutenção da impressora 3D',
    icone: '🔧',
    descricao: 'Limpeza da mesa, troca de bico, lubrificação e calibração, com segurança.',
    intro: 'Uma impressora bem cuidada erra menos. Estes guias mostram a manutenção do dia a dia e a periódica, sempre seguindo os manuais dos fabricantes.',
  },
} as const;

export type CategoriaSlug = keyof typeof CATEGORIAS;
export const CATEGORIA_SLUGS = Object.keys(CATEGORIAS) as CategoriaSlug[];

/** Itens do menu principal. */
export const MENU: { nome: string; href: string }[] = [
  { nome: 'Início', href: '/' },
  { nome: '⚖️ Comparador', href: '/comparar/' },
  { nome: 'Comparativos', href: '/comparativos/' },
  { nome: 'Marcas', href: '/marcas-e-modelos/' },
  { nome: 'Filamentos', href: '/filamentos/' },
  { nome: 'Resina', href: '/resina/' },
  { nome: 'Primeiros passos', href: '/primeiros-passos/' },
  { nome: 'Problemas', href: '/problemas/' },
  { nome: 'Custos', href: '/custos-e-renda/' },
  { nome: 'Manutenção', href: '/manutencao/' },
  { nome: 'Calculadoras', href: '/calculadoras/' },
  { nome: '🛒 Loja', href: '/loja/' },
];

export type Ferramenta = { slug: string; nome: string; curto: string; descricao: string; icone: string };
export const CALCULADORAS: Ferramenta[] = [
  { slug: 'custo-de-impressao', icone: '💰', nome: 'Calculadora de custo de impressão 3D', curto: 'Quanto custa a peça?', descricao: 'Calcula o custo de filamento, energia e desgaste de uma peça e sugere um preço de venda com a sua margem.' },
  { slug: 'consumo-de-energia', icone: '⚡', nome: 'Calculadora de energia da impressora 3D', curto: 'Quanto gasta de luz?', descricao: 'Estima kWh e custo em reais pelo modelo da impressora, horas de impressão e tarifa da sua cidade.' },
  { slug: 'metros-de-filamento', icone: '📏', nome: 'Metros e gramas de filamento', curto: 'Quantos metros tem 1 kg?', descricao: 'Converte gramas em metros de filamento (e vice-versa) pelo material e pelo diâmetro.' },
  { slug: 'temperatura-do-filamento', icone: '🌡️', nome: 'Temperatura por filamento', curto: 'Qual temperatura usar?', descricao: 'Temperatura de bico, mesa e secagem de PLA, PETG, TPU, ABS e ASA, pelas tabelas dos fabricantes.' },
  { slug: 'filamento-restante', icone: '🧵', nome: 'Quanto filamento sobrou no rolo', curto: 'Dá para imprimir a peça?', descricao: 'Pesa o rolo, desconta o carretel e mostra quantos gramas e metros sobraram e se dá para imprimir a próxima peça.' },
  { slug: 'preco-de-venda-impressao-3d', icone: '🏷️', nome: 'Calculadora de preço de venda de impressão 3D', curto: 'Quanto cobrar pela peça?', descricao: 'Calcula o preço de venda com custo da peça, embalagem, seu tempo, taxa do marketplace e margem de lucro real.' },
  { slug: 'impressora-3d-paraguai', icone: '🧾', nome: 'Calculadora de impressora 3D do Paraguai', curto: 'Compensa trazer do Paraguai?', descricao: 'Calcula cota de US$ 500, imposto de 50% sobre o excedente, IOF, câmbio e viagem, e compara com o preço no Brasil.' },
  { slug: 'custo-impressao-resina', icone: '💧', nome: 'Calculadora de custo de impressão em resina', curto: 'Quanto custa a peça em resina?', descricao: 'Calcula o custo de resina, álcool isopropílico e desgaste do FEP por peça a partir dos mililitros informados pelo fatiador.' },
];

export const FERRAMENTAS_EXTRAS: Ferramenta[] = [
  { slug: 'comparador', icone: '⚖️', nome: 'Comparador de impressoras 3D', curto: 'Comparar modelos lado a lado', descricao: 'Filtre por tecnologia, marca, multicolor, estrutura fechada e preço e compare as impressoras 3D mais vendidas.' },
];

export const TODAS_FERRAMENTAS = [...CALCULADORAS, ...FERRAMENTAS_EXTRAS];
/** Endereço de cada ferramenta (o comparador mora em /comparar/). */
export const urlFerramenta = (slug: string) => (slug === 'comparador' ? '/comparar/' : `/calculadoras/${slug}/`);
