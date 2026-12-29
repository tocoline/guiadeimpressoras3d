// Levantamentos calculados a partir de produtos.json (dados próprios, atualizados a cada conferência de preços).
import { PRODUTOS, IMPRESSORAS, type ProdutoML } from './produtos';

export type StatMaterial = { material: string; n: number; menor: number; mediana: number; maior: number; marcas: string[] };

const mediana = (v: number[]) => { const s = [...v].sort((a, b) => a - b); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

// Agrupa filamentos de 1 kg por material (campo material).
export function precosFilamento(): StatMaterial[] {
  const grupos = new Map<string, ProdutoML[]>();
  for (const p of PRODUTOS) {
    if (!p.cat.startsWith('filamento') || !p.preco || !p.material) continue;
    const g = grupos.get(p.material) ?? []; g.push(p); grupos.set(p.material, g);
  }
  return [...grupos.entries()].map(([material, ps]) => {
    const v = ps.map((p) => p.preco as number);
    return { material, n: ps.length, menor: Math.min(...v), mediana: mediana(v), maior: Math.max(...v), marcas: [...new Set(ps.map((p) => p.marca))] };
  }).sort((a, b) => a.mediana - b.mediana);
}

// Impressoras ordenadas pelo número de avaliações no Mercado Livre.
export const impressorasMaisAvaliadas = (n = 15) => [...IMPRESSORAS].filter((p) => p.avaliacoes).sort((a, b) => (b.avaliacoes ?? 0) - (a.avaliacoes ?? 0)).slice(0, n);
