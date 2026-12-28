import { SITE } from '../site';
import { IMPRESSORAS, porPopularidade, nomeTipo, recursos } from '../lib/produtos';
import { FILAMENTOS, CONSUMO } from '../data/filamentos';

// Dados abertos do comparador e das tabelas de referência, para buscadores e assistentes de IA.
export async function GET() {
  const dados = {
    fonte: SITE.name,
    url: `${SITE.url}/comparar/`,
    metodologia: 'Nota, número de avaliações e preço coletados no Mercado Livre, como referência; especificações conforme ficha do anúncio. Ordem por popularidade (avaliações ponderadas pela nota). Sem testes de laboratório.',
    impressoras: [...IMPRESSORAS].sort(porPopularidade).map((p, i) => ({
      posicao: i + 1, marca: p.marca, modelo: p.modelo, titulo: p.titulo, tecnologia: nomeTipo(p.tipo),
      area_largura_cm: p.larguraArea ?? null, area_altura_cm: p.alturaArea ?? null, multicolor: p.multicor ?? null, fechada: p.fechada ?? null,
      recursos: recursos(p), nota: p.nota, avaliacoes: p.avaliacoes, preco_brl: p.preco, pagina_mercado_livre: p.url,
    })),
    filamentos: FILAMENTOS.map((f) => ({ material: f.nome, bico_c: f.bico, mesa_c: f.mesa, secagem_c: f.secagem, secagem_horas: f.horas, densidade_g_cm3: f.densidade, impressora_fechada: f.fechada, dificuldade: f.dificuldade, uso: f.uso })),
    consumo_medio_w_pla: CONSUMO.map((c) => ({ impressora: c.nome, watts: c.watts, fonte: c.fonte })),
  };
  return new Response(JSON.stringify(dados, null, 1), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
