import dados from '../data/produtos.json';
import { VITRINES, VITRINE_POR_CATEGORIA, type Vitrine } from '../data/vitrines';

export type TipoImpressora = 'fdm' | 'resina';

export type ProdutoML = {
  id: string;
  cat: string;
  titulo: string;
  marca: string;
  img: string;
  link: string; // link de afiliado (meli.la)
  url: string; // página do produto no Mercado Livre
  nota: number | null;
  avaliacoes: number | null;
  preco?: number | null; // preço como referência
  conferido?: string; // data do levantamento (AAAA-MM-DD)
  analise?: string; // página de análise no site
  modelo?: string;
  tituloML?: string; // título original do anúncio
  tipo?: TipoImpressora; // só impressoras
  larguraArea?: number | null; // cm, largura da área de impressão (segundo o anúncio)
  alturaArea?: number | null; // cm, altura da área de impressão (segundo o anúncio)
  multicor?: boolean | null; // vem com sistema multicolor (AMS, CFS...)
  fechada?: boolean | null; // estrutura fechada (câmara)
  material?: string; // filamentos e resinas
  indisponivel?: boolean;
};

// Só entram produtos que já têm link de afiliado.
export const PRODUTOS: ProdutoML[] = (dados as ProdutoML[]).filter((p) => p.link && p.img && !p.indisponivel);
/** Inclui os indisponíveis (para artigos antigos que ainda citam o id). */
export const TODOS: ProdutoML[] = (dados as ProdutoML[]).filter((p) => p.link && p.img);
/** Todas as impressoras 3D (FDM e resina) com link. */
export const IMPRESSORAS = PRODUTOS.filter((p) => p.tipo);
export const produto = (id: string) => PRODUTOS.find((p) => p.id === id);
/** Busca um produto pelo modelo (ex.: "A1 Mini"). */
export const porModelo = (m: string) => IMPRESSORAS.find((p) => (p.modelo ?? '').toLowerCase() === m.toLowerCase());

export const vitrine = (slug: string) => VITRINES.find((v) => v.slug === slug);

/** Produtos de uma vitrine, intercalando as categorias e ordenando por popularidade. */
export function produtosDaVitrine(v: Vitrine | string, n = 999): ProdutoML[] {
  const vt = typeof v === 'string' ? vitrine(v) : v;
  if (!vt) return [];
  const listas = vt.cats.map((c) => PRODUTOS.filter((p) => p.cat === c).sort(porPopularidade));
  const out: ProdutoML[] = [];
  for (let i = 0; out.length < n && listas.some((l) => i < l.length); i++)
    for (const l of listas) if (l[i] && out.length < n) out.push(l[i]);
  return out;
}

/** Ordena por "popularidade": avaliações ponderadas pela nota. */
export const porPopularidade = (a: ProdutoML, b: ProdutoML) => score(b) - score(a);
const score = (p: ProdutoML) => (p.avaliacoes ?? 0) * Math.pow(Math.max((p.nota ?? 4) - 3.5, 0.1), 2);

/** Produtos mais bem avaliados de toda a loja, um por categoria. */
export function maisVendidos(n = 12): ProdutoML[] {
  const visto = new Set<string>();
  return [...PRODUTOS]
    .filter((p) => (p.avaliacoes ?? 0) >= 50 && (p.nota ?? 0) >= 4.5)
    .sort(porPopularidade)
    .filter((p) => (visto.has(p.cat) ? false : (visto.add(p.cat), true)))
    .slice(0, n);
}

/** Impressoras mais populares. */
export const impressorasPopulares = (n = 12) => [...IMPRESSORAS].sort(porPopularidade).slice(0, n);

export const vitrinesDaCategoria = (categoria: string) =>
  (VITRINE_POR_CATEGORIA[categoria] ?? ['impressoras-3d-fdm']).map(vitrine).filter(Boolean) as Vitrine[];

export const fmtAval = (n: number | null | undefined) => (n == null ? '' : n >= 1000 ? `${(n / 1000).toFixed(1).replace('.', ',').replace(',0', '')} mil` : String(n));
export const fmtPreco = (n: number | null | undefined) => (n == null ? '' : n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }));
export const fmtNum = (n: number | null | undefined, d = 1) => (n == null ? '—' : n.toLocaleString('pt-BR', { maximumFractionDigits: d }));
export const fmtData = (iso?: string) => (iso ? new Date(iso + 'T12:00:00Z').toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }) : '');
export const NOMES_TIPO: Record<string, string> = { fdm: 'FDM (filamento)', resina: 'Resina' };
export const nomeTipo = (t?: string) => NOMES_TIPO[t ?? ''] ?? '';
/** Recursos de destaque, para chips e tabelas. */
export const recursos = (p: ProdutoML) => [p.multicor ? 'Multicolor' : '', p.fechada ? 'Fechada' : ''].filter(Boolean);
/** Área de impressão em texto (largura × altura, como no anúncio). */
export const tamanho = (p: ProdutoML) => (p.larguraArea && p.alturaArea ? `${fmtNum(p.larguraArea)} × ${fmtNum(p.alturaArea)} cm` : '—');

/** Nome curto e limpo para tabelas (marca + modelo). */
export function nomeCurto(p: ProdutoML): string {
  if (!p.tipo) return p.titulo;
  return `${p.marca} ${p.modelo ?? ''}`.trim();
}

// Escolhe a vitrine mais relacionada a um texto (nome de produto, palavra-chave ou tags do artigo).
const REGRAS: [RegExp, string][] = [
  [/lavagem|cura\b|wash/i, 'lavagem-e-cura'],
  [/resina l[ií]quida|resina 3d|frasco de resina|resina standard/i, 'resinas'],
  [/impressora (3d )?de resina|resina|miniatura|joia|sla|msla|lcd/i, 'impressoras-3d-resina'],
  [/secador|secadora|secar|umidade|dry ?box/i, 'secadores-de-filamento'],
  [/\bams\b|ams lite|bico|hotend|nozzle|agulha|entupid|pe[çc]as? de reposi|placa de impress|placa pei/i, 'pecas-e-acessorios'],
  [/\babs\b|\basa\b|nylon/i, 'filamento-abs-e-asa'],
  [/tpu|flex[ií]vel/i, 'filamento-tpu'],
  [/petg/i, 'filamento-petg'],
  [/filamento|pla\b|rolo/i, 'filamento-pla'],
  [/impressora|bambu|creality|elegoo|anycubic|ender|fdm|comparativo|melhor|iniciante|multicolor|ams/i, 'impressoras-3d-fdm'],
];
export function vitrinePorTexto(texto: string): Vitrine | undefined {
  for (const [re, slug] of REGRAS) if (re.test(texto)) { const v = vitrine(slug); if (v && produtosDaVitrine(v).length) return v; }
  return undefined;
}

/** Produto com mais avaliações (nota ≥ 4,5) de uma vitrine. */
export function maisAvaliadoDaVitrine(v: Vitrine): ProdutoML | undefined {
  const ps = produtosDaVitrine(v);
  return [...ps].filter((p) => (p.nota ?? 0) >= 4.5).sort((a, b) => (b.avaliacoes ?? 0) - (a.avaliacoes ?? 0))[0] ?? ps[0];
}
