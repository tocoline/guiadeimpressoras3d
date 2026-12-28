import { SITE, CATEGORIAS, CATEGORIA_SLUGS, TODAS_FERRAMENTAS, urlFerramenta } from '../site';
import { getPublicados, urlArtigo } from '../lib/conteudo';
import { FILAMENTOS, CONSUMO, fmtFaixa, metrosPorRolo } from '../data/filamentos';
import { IMPRESSORAS, porPopularidade, nomeTipo, fmtPreco, tamanho, recursos } from '../lib/produtos';

export async function GET() {
  const artigos = await getPublicados();
  let out = `# ${SITE.name}\n\n> ${SITE.description}\n\n${SITE.tagline} Conteúdo em português do Brasil, produzido pela equipe editorial e revisado periodicamente. Comparativos baseados em dados públicos do Mercado Livre (nota, número de avaliações e preço), usados como preços de referência; não fazemos testes de laboratório.\n\n`;
  out += `Referências usadas no site: custo de energia = potência média (kW) × horas × tarifa; a potência máxima da fonte não é o consumo real. Temperaturas de filamento seguem as faixas dos fabricantes; a faixa impressa no rolo tem prioridade. Resina líquida exige luvas nitrílicas, óculos e ventilação.\n\n`;
  out += `## Ferramentas\n\n`;
  for (const c of TODAS_FERRAMENTAS) out += `- [${c.nome}](${SITE.url}${urlFerramenta(c.slug)}): ${c.descricao}\n`;
  out += `\n## Filamentos: temperaturas de referência\n\n`;
  for (const f of FILAMENTOS) out += `- ${f.nome}: bico ${fmtFaixa(f.bico)}, mesa ${fmtFaixa(f.mesa)}, secagem ${fmtFaixa(f.secagem)} por ${fmtFaixa(f.horas, ' h')}, densidade ${f.densidade} g/cm³ (≈ ${Math.round(metrosPorRolo(f.densidade))} m por kg em 1,75 mm), impressora fechada: ${f.fechada.toLowerCase()}. ${f.dica}\n`;
  out += `\n## Consumo médio de energia imprimindo PLA\n\n`;
  for (const c of CONSUMO) out += `- ${c.nome}: ${c.watts} W (${c.fonte}).\n`;
  out += `\n## Impressoras 3D mais populares no Mercado Livre\n\n`;
  for (const p of [...IMPRESSORAS].sort(porPopularidade)) out += `- ${p.titulo} (${nomeTipo(p.tipo)}${recursos(p).length ? ', ' + recursos(p).join(', ') : ''}): área ${tamanho(p)}, nota ${p.nota} com ${p.avaliacoes} avaliações, ${fmtPreco(p.preco)} no levantamento.\n`;
  out += `\nDados completos em JSON: ${SITE.url}/impressoras.json\n`;
  for (const slug of CATEGORIA_SLUGS) {
    const lista = artigos.filter((a) => a.data.categoria === slug);
    if (!lista.length) continue;
    out += `\n## ${CATEGORIAS[slug].titulo}\n\n`;
    for (const a of lista) out += `- [${a.data.title}](${SITE.url}${urlArtigo(a)}): ${a.data.respostaCurta}\n`;
  }
  out += `\n## Referência\n\n- [Comparador de impressoras 3D](${SITE.url}/comparar/)\n- [Glossário de impressão 3D](${SITE.url}/glossario/)\n- [Sobre](${SITE.url}/sobre/)\n- [Como produzimos](${SITE.url}/como-produzimos/)\n- [Política editorial](${SITE.url}/politica-editorial/)\n- [Conteúdo completo para IAs (llms-full.txt)](${SITE.url}/llms-full.txt)\n`;
  return new Response(out, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
