// Vitrines da loja (/loja/<slug>/). Cada vitrine junta uma ou mais categorias de produtos
// coletadas no Mercado Livre (campo `cat` em produtos.json).
export type Vitrine = {
  slug: string;
  nome: string;
  titulo: string;
  icone: string;
  cats: string[];
  meta: string;
  intro: string;
  dicas: string[];
  artigos: string[]; // URLs de artigos do guia relacionados
  aviso?: string;
};

export const VITRINES: Vitrine[] = [
  {
    slug: 'impressoras-3d-fdm',
    nome: 'Impressoras 3D de filamento',
    titulo: 'Impressoras 3D de filamento (FDM)',
    icone: '🖨️',
    cats: ['fdm'],
    meta: 'Impressoras 3D de filamento mais vendidas no Mercado Livre: Bambu Lab A1, A1 Mini e P1S, Creality Hi e Ender-3, Elegoo e Anycubic, com preço, nota e avaliações.',
    intro: 'As impressoras de filamento (FDM) são as mais vendidas: imprimem peças em PLA, PETG e TPU camada por camada. Os modelos com sistema multicolor imprimem até 4 cores na mesma peça.',
    dicas: [
      'Para começar, prefira modelos com nivelamento automático e perfis prontos no fatiador.',
      'A área de impressão define o tamanho máximo da peça: 18 cm (compactas) a 25 cm ou mais.',
      'Multicolor (AMS, CFS) custa mais e gasta filamento na troca de cor.',
      'Para ABS e ASA, prefira uma impressora fechada.',
    ],
    artigos: ['/comparativos/melhor-impressora-3d-custo-beneficio/', '/comparativos/melhor-impressora-3d-para-iniciantes/', '/marcas-e-modelos/bambu-lab-a1-vale-a-pena/'],
  },
  {
    slug: 'impressoras-3d-resina',
    nome: 'Impressoras 3D de resina',
    titulo: 'Impressoras 3D de resina',
    icone: '💧',
    cats: ['resina'],
    meta: 'Impressoras 3D de resina mais vendidas no Mercado Livre: Elegoo Mars e Saturn, Creality Halot, com preço, nota e avaliações.',
    intro: 'As impressoras de resina curam resina líquida com luz UV e entregam detalhes muito finos, ideais para miniaturas, joias e odontologia. Precisam de lavagem e cura depois da impressão.',
    dicas: [
      'Use luvas nitrílicas e óculos: resina líquida irrita a pele.',
      'Imprima em local ventilado.',
      'Considere a estação de lavagem e cura no orçamento.',
    ],
    artigos: ['/comparativos/melhor-impressora-3d-de-resina/', '/resina/impressora-3d-de-resina-ou-filamento/'],
    aviso: 'Resina líquida irrita a pele e os olhos e tem cheiro forte. Use luvas nitrílicas, óculos e ambiente ventilado, e mantenha longe de crianças e animais.',
  },
  {
    slug: 'filamento-pla',
    nome: 'Filamento PLA',
    titulo: 'Filamentos PLA',
    icone: '🧵',
    cats: ['filamento-pla'],
    meta: 'Filamentos PLA de 1 kg e 1,75 mm mais vendidos no Mercado Livre: Bambu Lab, Masterprint, eSun e Creality, com preço, nota e avaliações.',
    intro: 'O PLA é o filamento mais fácil e mais usado: imprime a temperaturas baixas, não precisa de impressora fechada e tem ótimo acabamento.',
    dicas: ['Confira o diâmetro (1,75 mm na maioria das impressoras).', 'Guarde em saco fechado com sílica.', 'Siga a temperatura impressa no rolo.'],
    artigos: ['/filamentos/pla-ou-petg/', '/filamentos/temperatura-do-filamento/'],
  },
  {
    slug: 'filamento-petg',
    nome: 'Filamento PETG',
    titulo: 'Filamentos PETG',
    icone: '🧪',
    cats: ['filamento-petg'],
    meta: 'Filamentos PETG de 1 kg e 1,75 mm mais vendidos no Mercado Livre, com preço, nota e avaliações.',
    intro: 'O PETG é mais resistente e flexível que o PLA e aguenta mais calor. É a escolha para peças funcionais.',
    dicas: ['Seque antes de imprimir para reduzir fios.', 'Em mesa PEI lisa, use cola em bastão como separador.'],
    artigos: ['/filamentos/pla-ou-petg/', '/filamentos/como-secar-filamento/'],
  },
  {
    slug: 'filamento-tpu',
    nome: 'Filamento TPU',
    titulo: 'Filamentos flexíveis (TPU)',
    icone: '🧤',
    cats: ['filamento-tpu'],
    meta: 'Filamentos flexíveis TPU mais vendidos no Mercado Livre, com preço, nota e avaliações.',
    intro: 'O TPU é flexível como borracha: serve para capas, pés de borracha e vedações. Pede impressão mais lenta.',
    dicas: ['Seque sempre antes de usar.', 'Imprima devagar e com pouca retração.'],
    artigos: ['/filamentos/temperatura-do-filamento/', '/filamentos/como-secar-filamento/'],
  },
  {
    slug: 'filamento-abs-e-asa',
    nome: 'Filamento ABS, ASA e nylon',
    titulo: 'Filamentos ABS, ASA e nylon',
    icone: '🔥',
    cats: ['filamento-abs', 'filamento-asa', 'filamento-nylon'],
    meta: 'Filamentos ABS, ASA e nylon mais vendidos no Mercado Livre, para peças que aguentam calor e sol, com preço, nota e avaliações.',
    intro: 'ABS e ASA aguentam mais calor que PLA e PETG; o ASA também resiste ao sol. Os dois encolhem ao esfriar e pedem impressora fechada e ambiente ventilado.',
    dicas: ['Prefira impressora fechada para evitar empenamento.', 'Imprima em local ventilado: os vapores têm cheiro forte.', 'Use brim e mesa entre 90 e 110 °C.'],
    artigos: ['/filamentos/asa-ou-abs/', '/filamentos/temperatura-do-filamento/'],
  },
  {
    slug: 'pecas-e-acessorios',
    nome: 'Peças e acessórios',
    titulo: 'Peças e acessórios para impressora 3D',
    icone: '🔧',
    cats: ['pecas', 'ams'],
    meta: 'Peças e acessórios para impressora 3D mais vendidos no Mercado Livre: bicos e hotends, placas de impressão, agulhas de limpeza e sistemas multicolor, com preço, nota e avaliações.',
    intro: 'Hotends e bicos de reposição, placas de impressão, agulhas para desentupir e sistemas multicolor como o AMS Lite. Confira sempre a compatibilidade com o seu modelo de impressora.',
    dicas: ['Confira se a peça é compatível com o seu modelo.', 'Tenha um bico reserva: entupimentos acontecem.', 'Peças originais costumam ter perfil pronto no fatiador.'],
    artigos: ['/problemas/bico-entupido-impressora-3d/', '/marcas-e-modelos/o-que-e-ams-bambu-lab/'],
  },
  {
    slug: 'secadores-de-filamento',
    nome: 'Secador de filamento',
    titulo: 'Secadores de filamento',
    icone: '🌡️',
    cats: ['secador'],
    meta: 'Secadores de filamento mais vendidos no Mercado Livre: Sunlu e Creality, com preço, nota e avaliações.',
    intro: 'Filamento úmido faz fios, bolhas e peças fracas. O secador aquece o rolo na temperatura certa e pode ficar ligado durante a impressão.',
    dicas: ['Confira a temperatura máxima: PLA e PETG pedem até cerca de 65 °C.', 'Veja quantos rolos cabem.'],
    artigos: ['/filamentos/como-secar-filamento/'],
  },
  {
    slug: 'resinas',
    nome: 'Resina para impressora 3D',
    titulo: 'Resinas para impressora 3D',
    icone: '🧴',
    cats: ['resina-liquida'],
    meta: 'Resinas para impressora 3D de 1 kg mais vendidas no Mercado Livre, com preço, nota e avaliações.',
    intro: 'Resinas padrão de 1 kg para impressoras LCD/MSLA de 405 nm, as mais comuns.',
    dicas: ['Confira o comprimento de onda (405 nm na maioria).', 'Guarde longe da luz, bem fechada.'],
    artigos: ['/resina/impressora-3d-de-resina-ou-filamento/'],
    aviso: 'Resina líquida irrita a pele e os olhos. Use luvas nitrílicas, óculos e ambiente ventilado.',
  },
  {
    slug: 'lavagem-e-cura',
    nome: 'Lavagem e cura',
    titulo: 'Estações de lavagem e cura',
    icone: '🧼',
    cats: ['lavagem-cura'],
    meta: 'Estações de lavagem e cura para impressão em resina mais vendidas no Mercado Livre.',
    intro: 'A estação lava a peça em álcool isopropílico e depois cura com luz UV, deixando a peça pronta e segura para manusear.',
    dicas: ['Use álcool isopropílico e troque quando ficar turvo.', 'Não descarte álcool com resina na pia.'],
    artigos: ['/resina/impressora-3d-de-resina-ou-filamento/'],
  },
  {
    slug: 'scanners-3d',
    nome: 'Scanner 3D',
    titulo: 'Scanners 3D para impressão 3D',
    icone: '📡',
    cats: ['scanner'],
    meta: 'Scanners 3D para impressão 3D no Mercado Livre: Creality Raptor, Otter, Ferret Pro e Pika, com preço, nota e avaliações.',
    intro: 'O scanner 3D digitaliza um objeto real para imprimir ou editar. A escolha depende do tamanho, da cor e do brilho do objeto.',
    dicas: ['Para peça pequena ou escura, prefira laser azul.', 'Confira o computador exigido pelo programa.', 'Objeto brilhante ou transparente pede spray fosco próprio.'],
    artigos: ['/comparativos/melhor-scanner-3d/', '/primeiros-passos/escanear-objeto-3d/'],
    aviso: 'Modelos com laser azul emitem luz forte: não aponte para os olhos de pessoas ou animais.',
  },
];

export const VITRINE_POR_CATEGORIA: Record<string, string[]> = {
  comparativos: ['impressoras-3d-fdm', 'impressoras-3d-resina', 'filamento-pla'],
  'marcas-e-modelos': ['impressoras-3d-fdm', 'filamento-pla'],
  filamentos: ['filamento-pla', 'filamento-petg', 'filamento-abs-e-asa', 'secadores-de-filamento'],
  resina: ['impressoras-3d-resina', 'resinas', 'lavagem-e-cura'],
  'primeiros-passos': ['impressoras-3d-fdm', 'filamento-pla'],
  problemas: ['pecas-e-acessorios', 'secadores-de-filamento', 'filamento-pla'],
  'custos-e-renda': ['filamento-pla', 'impressoras-3d-fdm'],
  manutencao: ['pecas-e-acessorios', 'filamento-pla', 'secadores-de-filamento'],
};
