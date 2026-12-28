// Tabela de referência de filamentos: temperaturas, secagem e densidade.
// Fontes: guia de materiais da Prusa (faixas de bico e mesa), wikis de secagem da Bambu Lab, Prusa e Elegoo,
// fichas técnicas Prusament (PLA 1,24 e PETG 1,27 g/cm³), Polymaker (ABS 1,04 e TPU 1,21 g/cm³) e Fillamentum (ASA 1,07 g/cm³).
// PC: Bambu Lab (bico 260–290 °C, mesa 90–110 °C, secagem 80 °C por 8 h, densidade 1,20 g/cm³), Prusa (PC Blend: bico 275 °C, mesa 110–115 °C).
// Nylon: Prusa (bico em torno de 285 °C e mesa 110 °C), Bambu Lab (PA6: bico 260–290 °C, secagem 80 °C por 8–12 h), anúncio Sunlu Easy Nylon (bico 250–280 °C, mesa 30–50 °C); densidade 1,12 g/cm³ (Polymaker CoPA).
// Usada pelas calculadoras, artigos, página inicial e llms.txt: mantenha tudo consistente.
// Sempre siga a faixa impressa no rolo do fabricante: ela tem prioridade sobre esta tabela.
export type Filamento = {
  slug: string;
  nome: string;
  bico: [number, number]; // °C
  mesa: [number, number]; // °C
  secagem: [number, number]; // °C no secador de filamento
  horas: [number, number]; // horas de secagem
  densidade: number; // g/cm³
  fechada: 'Não precisa' | 'Opcional' | 'Recomendada';
  dificuldade: 'Fácil' | 'Média' | 'Difícil';
  uso: string;
  dica: string;
};

export const FILAMENTOS: Filamento[] = [
  { slug: 'pla', nome: 'PLA', bico: [190, 230], mesa: [50, 60], secagem: [45, 55], horas: [4, 6], densidade: 1.24, fechada: 'Não precisa', dificuldade: 'Fácil', uso: 'Peças decorativas, protótipos, miniaturas, brinquedos e organizadores.', dica: 'O mais fácil de imprimir. Amolece perto de 55 °C: não serve para peças no carro ao sol ou perto de calor.' },
  { slug: 'petg', nome: 'PETG', bico: [220, 250], mesa: [70, 85], secagem: [55, 65], horas: [6, 8], densidade: 1.27, fechada: 'Não precisa', dificuldade: 'Média', uso: 'Peças funcionais, suportes, peças ao ar livre sem sol forte, recipientes que não vão ao fogo.', dica: 'Mais resistente e flexível que o PLA. Faz mais "fios": seque o rolo e ajuste a retração. Gruda demais em PEI liso: use cola em bastão como separador.' },
  { slug: 'tpu', nome: 'TPU (flexível)', bico: [220, 240], mesa: [40, 60], secagem: [60, 70], horas: [6, 8], densidade: 1.21, fechada: 'Não precisa', dificuldade: 'Média', uso: 'Capas de celular, pés de borracha, vedações, peças que dobram.', dica: 'Absorve umidade rápido: seque antes de usar. Imprima devagar; extrusoras diretas lidam melhor com ele.' },
  { slug: 'abs', nome: 'ABS', bico: [230, 255], mesa: [95, 110], secagem: [65, 80], horas: [4, 8], densidade: 1.04, fechada: 'Recomendada', dificuldade: 'Difícil', uso: 'Peças que aguentam calor (por volta de 90 °C) e impacto, como peças de carro e carcaças.', dica: 'Encolhe ao esfriar e empena (warping). Precisa de impressora fechada e ambiente ventilado: libera vapores com cheiro forte.' },
  { slug: 'nylon', nome: 'Nylon (PA)', bico: [250, 290], mesa: [40, 110], secagem: [70, 85], horas: [8, 12], densidade: 1.12, fechada: 'Recomendada', dificuldade: 'Difícil', uso: 'Engrenagens, dobradiças, buchas, presilhas e peças que sofrem atrito e impacto.', dica: 'O mais sensível à umidade: absorve água do ar em poucas horas. Seque e imprima direto do secador. A faixa varia muito entre tipos (nylon "easy", PA6, PA12, com fibra): siga o rolo.' },
  { slug: 'pc', nome: 'Policarbonato (PC)', bico: [260, 290], mesa: [90, 115], secagem: [80, 80], horas: [8, 8], densidade: 1.2, fechada: 'Recomendada', dificuldade: 'Difícil', uso: 'Peças técnicas que precisam de resistência a impacto e a calor, carcaças, suportes perto de motores e lâmpadas LED.', dica: 'Exige bico e mesa muito quentes, impressora fechada e cola na placa. Absorve umidade: seque antes. Empena bastante em peças grandes.' },
  { slug: 'asa', nome: 'ASA', bico: [235, 260], mesa: [90, 110], secagem: [65, 80], horas: [4, 8], densidade: 1.07, fechada: 'Recomendada', dificuldade: 'Difícil', uso: 'Peças externas expostas ao sol e à chuva: suportes, placas, peças de jardim e de carro.', dica: 'Parecido com o ABS, mas resiste a raios UV. Também pede impressora fechada e ventilação.' },
];

export const filamento = (slug: string) => FILAMENTOS.find((f) => f.slug === slug);
export const fmtFaixa = (a: [number, number], u = ' °C') => (a[0] === a[1] ? `${a[0]}${u}` : `${a[0]} a ${a[1]}${u}`);

/** Gramas por metro de filamento: densidade × área da seção (mm²) ÷ 1000. */
export const gramasPorMetro = (densidade: number, diametro = 1.75) => (densidade * Math.PI * (diametro / 2) ** 2 * 1000) / 1000;
/** Metros de filamento em um rolo (g). */
export const metrosPorRolo = (densidade: number, gramas = 1000, diametro = 1.75) => gramas / gramasPorMetro(densidade, diametro);

// Consumo médio de energia imprimindo PLA (W), medido ou publicado. Pico ao aquecer é bem maior.
// Bambu Lab: wiki oficial (A1 Mini 80 W, A1 95 W, P1S 105 W em PLA). Ender-3: medição publicada da 3DSolved (125 W).
export type Consumo = { slug: string; nome: string; watts: number; fonte: string };
export const CONSUMO: Consumo[] = [
  { slug: 'a1-mini', nome: 'Bambu Lab A1 Mini', watts: 80, fonte: 'Wiki da Bambu Lab (média imprimindo PLA)' },
  { slug: 'a1', nome: 'Bambu Lab A1', watts: 95, fonte: 'Bambu Lab (média imprimindo PLA, 220 V)' },
  { slug: 'p1s', nome: 'Bambu Lab P1S', watts: 105, fonte: 'Wiki da Bambu Lab (média imprimindo PLA)' },
  { slug: 'ender-3', nome: 'Creality Ender-3 (família)', watts: 125, fonte: 'Medição publicada (3DSolved, PLA, mesa 60 °C)' },
];
/** Tarifa de exemplo (R$/kWh com impostos) usada nos textos. A real varia por distribuidora. */
export const TARIFA_EXEMPLO = 0.9;
export const fmtReais = (x: number) => x.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
