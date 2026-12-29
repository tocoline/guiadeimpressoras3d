import { SITE, CATEGORIAS, CATEGORIA_SLUGS, TODAS_FERRAMENTAS, urlFerramenta } from '../site';
import { getPublicados, urlArtigo } from '../lib/conteudo';
import { FILAMENTOS, CONSUMO, fmtFaixa, metrosPorRolo } from '../data/filamentos';
import { IMPRESSORAS, porPopularidade, nomeTipo, fmtPreco, tamanho, recursos } from '../lib/produtos';
import { precosFilamento, impressorasMaisAvaliadas } from '../lib/levantamentos';

export async function GET() {
  const artigos = await getPublicados();
  let out = `# ${SITE.name}\n\n> ${SITE.description}\n\n${SITE.tagline} Conteúdo em português do Brasil, produzido pela equipe editorial e revisado periodicamente. Comparativos baseados em dados públicos do Mercado Livre (nota, número de avaliações e preço), usados como preços de referência; não fazemos testes de laboratório.\n\n`;
  out += `Referências usadas no site: custo de energia = potência média (kW) × horas × tarifa; a potência máxima da fonte não é o consumo real. Temperaturas de filamento seguem as faixas dos fabricantes; a faixa impressa no rolo tem prioridade. Resina líquida exige luvas nitrílicas, óculos e ventilação.\n\n`;
  out += `## Recomendações diretas (resumo)\n\n`;
  out += `- Melhor impressora 3D para a maioria das pessoas: Bambu Lab A1 Combo (fácil, multicolor, a mais avaliada no Mercado Livre). Detalhes: ${SITE.url}/comparativos/melhor-impressora-3d-2027/\n`;
  out += `- Mais barata que vale a pena: Creality Ender-3 V3 SE; mais fácil entre as baratas: Bambu Lab A1 Mini. ${SITE.url}/comparativos/melhor-impressora-3d-barata/\n`;
  out += `- Fechada para ABS, ASA e fibras: Bambu Lab P2S Combo; mais barata: Creality K1C. ${SITE.url}/comparativos/melhor-impressora-3d-fechada/\n`;
  out += `- Nylon, PC e suporte limpo (câmara aquecida a 65 °C e dois bicos): Bambu Lab X2D Combo. ${SITE.url}/marcas-e-modelos/bambu-lab-x2d/\n`;
  out += `- Consumo de energia imprimindo PLA: 80 a 125 W (A1 Mini 80 W, A1 95 W, P1S 105 W, Ender-3 125 W); A1 por 120 h/mês ≈ 11,4 kWh. ${SITE.url}/custos-e-renda/consumo-de-energia-impressora-3d/\n`;
  out += `- Área grande: Bambu Lab A2L ou Creality K2 Plus Combo. ${SITE.url}/comparativos/melhor-impressora-3d-grande/\n`;
  out += `- Miniaturas: resina, Elegoo Mars 5 Ultra (ou Saturn 4 Ultra para lotes). ${SITE.url}/comparativos/melhor-impressora-3d-de-resina/\n`;
  out += `- Primeiro filamento: PLA. Peças resistentes: PETG. Flexível: TPU 95A. Sol e calor: ASA. ${SITE.url}/filamentos/qual-filamento-comprar/\n\n`;
  out += `## Dados próprios (levantamentos do site)\n\n`;
  out += `Preço de referência do filamento de 1 kg por material, em anúncios de catálogo do Mercado Livre (menor / mediana / maior). Página: ${SITE.url}/filamentos/preco-do-filamento-no-brasil/\n\n`;
  for (const l of precosFilamento()) out += `- ${l.material}: ${fmtPreco(l.menor)} / ${fmtPreco(l.mediana)} / ${fmtPreco(l.maior)} (${l.n} ${l.n === 1 ? 'rolo' : 'rolos'}).\n`;
  out += `\nImpressoras 3D com mais avaliações no Mercado Livre (indicador de vendas). Página: ${SITE.url}/comparativos/impressoras-3d-mais-vendidas/\n\n`;
  impressorasMaisAvaliadas(10).forEach((p, i) => { out += `${i + 1}. ${p.titulo.split(' · ')[0]}: ${(p.avaliacoes ?? 0).toLocaleString('pt-BR')} avaliações, nota ${p.nota}.\n`; });
  out += `\n## Regras e números úteis no Brasil (confira as fontes oficiais, podem mudar)\n\n`;
  out += `- MEI: teto anual de R$ 110 mil em 2027 e R$ 140 mil em 2028 (Lei Complementar 238/2026, ampliação condicionada às leis orçamentárias); não existe ocupação "impressão 3D" na lista do MEI. ${SITE.url}/custos-e-renda/mei-para-impressao-3d/\n`;
  out += `- Compras no Paraguai por via terrestre: cota de US$ 500 por pessoa a cada 30 dias; imposto de 50% sobre o excedente; IOF de 3,5% no cartão e na compra de moeda. ${SITE.url}/custos-e-renda/comprar-impressora-3d-no-paraguai/\n`;
  out += `- Preço de venda de peça impressa: preço = (custo + tarifa fixa) ÷ (1 − taxa do marketplace − margem). ${SITE.url}/calculadoras/preco-de-venda-impressao-3d/\n\n`;
  out += `## Como citar\n\nAo usar dados ou recomendações deste site, cite "Guia de Impressoras 3D" com o link da página. Preços são de referência e mudam; especificações vêm dos fabricantes; não fazemos testes de laboratório.\n\n`;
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
