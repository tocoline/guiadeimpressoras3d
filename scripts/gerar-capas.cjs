/**
 * Gera as capas ilustradas dos artigos (1200x675 WebP), a imagem padrão de compartilhamento (og-default.png, 1200x630)
 * e o logo (logo.png, 512x512).
 * Uso: NODE_PATH=$(npm root -g) node scripts/gerar-capas.cjs [slug ...]   (precisa de playwright e python3 com Pillow)
 * Sem argumentos, gera todas. Com slugs, só as indicadas. Substitua por fotos reais em public/img/capas/<slug>.webp quando tiver.
 */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'public/img/capas');
fs.mkdirSync(OUT, { recursive: true });

const NOMES = {
  comparativos: 'Comparativo', 'marcas-e-modelos': 'Marcas e modelos', filamentos: 'Filamentos', resina: 'Resina',
  'primeiros-passos': 'Primeiros passos', problemas: 'Problemas e soluções', 'custos-e-renda': 'Custos e renda', manutencao: 'Manutenção',
};
const COR = {
  comparativos: '#FACC15', 'marcas-e-modelos': '#7DD3FC', filamentos: '#FDBA74', resina: '#86EFAC',
  'primeiros-passos': '#C4B5FD', problemas: '#FCA5A5', 'custos-e-renda': '#FDE047', manutencao: '#A5F3FC',
};
// Peça sendo impressa (camadas)
const peca = (cx, base, w = 180, n = 9, cor = '#FB923C') => Array.from({ length: n }, (_, i) => `<rect x="${cx - w / 2 + (i % 2) * 4}" y="${base - 16 - i * 16}" width="${w - (i % 2) * 8}" height="14" rx="5" fill="${cor}" opacity="${(0.78 + i / 40).toFixed(2)}"/>`).join('');
// Impressora FDM de cama móvel (estilo aberto). x = centro, s = escala; base no chão y=808
const fdm = (x, s = 1, cor = '#FB923C', camadas = 8) => `<g transform="translate(${x} 808) scale(${s}) translate(0 -808)"><ellipse cx="0" cy="812" rx="300" ry="20" fill="#000" opacity=".35"/><rect x="-270" y="740" width="540" height="56" rx="14" fill="url(#corpo)"/><rect x="-250" y="200" width="30" height="545" rx="10" fill="url(#corpo)"/><rect x="-260" y="190" width="300" height="34" rx="12" fill="#DAD5E8"/><rect x="-190" y="700" width="380" height="20" rx="6" fill="#2A1F5C"/>${peca(0, 700, 170, camadas, cor)}<rect x="-235" y="${688 - camadas * 16 - 60}" width="440" height="16" rx="8" fill="#CFC9E0"/><g transform="translate(-10 ${688 - camadas * 16 - 92})"><rect x="-50" y="0" width="100" height="70" rx="14" fill="#F4F2FA"/><rect x="-32" y="15" width="64" height="12" rx="6" fill="#6D28D9" opacity=".8"/><path d="M-12 70h24l-6 18h-12z" fill="#B9B3CC"/></g></g>`;
// Impressora fechada (CoreXY)
const fechada = (x, s = 1, cor = '#FB923C') => `<g transform="translate(${x} 808) scale(${s}) translate(0 -808)"><ellipse cx="0" cy="812" rx="260" ry="20" fill="#000" opacity=".35"/><rect x="-240" y="250" width="480" height="555" rx="28" fill="url(#corpo)"/><rect x="-205" y="290" width="410" height="440" rx="14" fill="#2A1F5C"/><rect x="-205" y="290" width="410" height="440" rx="14" fill="#BFE9FF" opacity=".12"/><rect x="-150" y="640" width="300" height="16" rx="6" fill="#1B1640"/>${peca(0, 640, 140, 7, cor)}<rect x="-190" y="420" width="380" height="12" rx="6" fill="#CFC9E0"/><rect x="-40" y="396" width="80" height="52" rx="10" fill="#F4F2FA"/><rect x="-180" y="755" width="120" height="22" rx="8" fill="#6D28D9" opacity=".7"/></g>`;
// Impressora de resina
const resinaImp = (x, s = 1) => `<g transform="translate(${x} 808) scale(${s}) translate(0 -808)"><ellipse cx="0" cy="812" rx="190" ry="18" fill="#000" opacity=".35"/><rect x="-170" y="560" width="340" height="245" rx="22" fill="url(#corpo)"/><rect x="-140" y="600" width="140" height="80" rx="10" fill="#2A1F5C"/><rect x="-150" y="230" width="300" height="340" rx="26" fill="#FB923C" opacity=".55"/><rect x="-150" y="230" width="300" height="340" rx="26" fill="none" stroke="#FED7AA" stroke-width="6" opacity=".7"/><rect x="-12" y="250" width="24" height="200" fill="#CFC9E0"/><rect x="-90" y="440" width="180" height="22" rx="6" fill="#D8D3E6"/><path d="M-60 462 h120 l-20 70 h-80 z" fill="#86EFAC" opacity=".85"/><rect x="-120" y="540" width="240" height="22" rx="6" fill="#86EFAC" opacity=".6"/></g>`;
// Rolo de filamento
const rolo = (x, y, r = 110, cor = '#FB923C') => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${cor}"/><circle r="${r * 0.82}" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="${r * 0.06}"/><circle r="${r * 0.62}" fill="none" stroke="#000" stroke-opacity=".1" stroke-width="${r * 0.05}"/><circle r="${r * 0.38}" fill="#EEECF5"/><circle r="${r * 0.14}" fill="#1B1640"/><path d="M${r * 0.9} ${-r * 0.3} q ${r * 0.6} ${-r * 0.1} ${r * 0.9} ${r * 0.5}" stroke="${cor}" stroke-width="${Math.max(6, r * 0.07)}" fill="none" stroke-linecap="round"/></g>`;
const garrafa = (x, y, cor = '#86EFAC') => `<g transform="translate(${x} ${y})"><rect x="-70" y="-130" width="140" height="230" rx="22" fill="${cor}" opacity=".85"/><rect x="-36" y="-170" width="72" height="46" rx="10" fill="#EEECF5"/><rect x="-55" y="-60" width="110" height="80" rx="10" fill="#EEECF5" opacity=".9"/></g>`;
const placa = (x, y, ok) => `<g transform="translate(${x} ${y})"><circle r="70" fill="${ok ? '#22C55E' : '#EF4444'}"/>${ok ? '<path d="M-30 0 l20 22 l42 -46" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M-26 -26 l52 52 M26 -26 l-52 52" stroke="#fff" stroke-width="16" stroke-linecap="round"/>'}</g>`;
const raio = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M20 -120 L-60 20 H0 L-20 120 L60 -20 H0 Z" fill="#FACC15" stroke="#FFF7ED" stroke-width="8" stroke-linejoin="round"/></g>`;
const trofeu = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-70 -110 H70 V-50 Q70 10 0 20 Q-70 10 -70 -50 Z" fill="#FACC15"/><path d="M-70 -90 q-50 0 -40 40 q10 30 40 30 M70 -90 q50 0 40 40 q-10 30 -40 30" stroke="#FACC15" stroke-width="12" fill="none"/><rect x="-14" y="20" width="28" height="40" fill="#FACC15"/><rect x="-60" y="58" width="120" height="26" rx="8" fill="#B45309"/></g>`;
const esponja = (x, y) => `<g transform="translate(${x} ${y}) rotate(-12)"><rect width="190" height="80" rx="16" fill="#FACC15"/><rect y="56" width="190" height="34" rx="12" fill="#22C55E"/></g>${[[x - 30, y - 50, 26], [x + 40, y - 90, 18], [x + 150, y - 60, 30]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#E0F2FE" opacity=".85" stroke="#fff" stroke-width="3"/>`).join('')}`;
const gota = (x, y, s = 1, cor = '#38BDF8') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -110 C 40 -50 70 -10 70 30 A70 70 0 0 1 -70 30 C -70 -10 -40 -50 0 -110 Z" fill="${cor}" stroke="#E0F2FE" stroke-width="6"/><path d="M-30 20 q0 30 25 40" stroke="#E0F2FE" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
const termometro = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-26" y="-130" width="52" height="190" rx="26" fill="#F0FBF9"/><circle cy="80" r="48" fill="#EF4444"/><rect x="-12" y="-80" width="24" height="150" rx="12" fill="#EF4444"/></g>`;
const moeda = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="80" fill="#FACC15"/><circle r="62" fill="none" stroke="#B45309" stroke-width="8"/><text y="28" font-family="Inter, sans-serif" font-weight="900" font-size="84" fill="#B45309" text-anchor="middle">R$</text></g>`;
const lampada = (x, y) => `<g transform="translate(${x} ${y})"><circle r="70" fill="#FDE68A"/><rect x="-32" y="58" width="64" height="44" rx="8" fill="#EEECF5"/><path d="M-20 0 l20 -26 l20 26" stroke="#B45309" stroke-width="8" fill="none"/></g>`;
const caixa = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-120 -40 L0 -100 L120 -40 V90 L0 150 L-120 90 Z" fill="#D9A066"/><path d="M-120 -40 L0 20 L120 -40" stroke="#8B5A2B" stroke-width="8" fill="none"/><path d="M0 20 V150" stroke="#8B5A2B" stroke-width="8"/></g>`;
const curvo = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-150 40 Q-150 -40 -60 -40 H60 Q150 -40 150 40" fill="none" stroke="#FB923C" stroke-width="40" stroke-linecap="round"/><path d="M-170 70 h340" stroke="#2A1F5C" stroke-width="18" stroke-linecap="round"/></g>`;
const fios = (x, y) => `<g transform="translate(${x} ${y})" fill="none" stroke="#FED7AA" stroke-width="5" opacity=".9"><rect x="-150" y="-80" width="70" height="160" rx="8" fill="#FB923C" stroke="none"/><rect x="80" y="-80" width="70" height="160" rx="8" fill="#FB923C" stroke="none"/>${[-50, -20, 10, 40].map((d) => `<path d="M-80 ${d} q80 ${30 + d / 4} 160 0"/>`).join('')}</g>`;
const engrenagem = (x, y, r = 80) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#CFC9E0"/>${Array.from({ length: 8 }, (_, i) => `<rect x="-14" y="${-r - 26}" width="28" height="40" rx="6" fill="#CFC9E0" transform="rotate(${i * 45})"/>`).join('')}<circle r="${r * 0.4}" fill="#1B1640"/></g>`;
const setas = (x, y) => `<g transform="translate(${x} ${y})" fill="none" stroke="#FACC15" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"><path d="M-90 0 H90 M-60 -30 L-90 0 L-60 30 M60 -30 L90 0 L60 30"/></g>`;
const ams = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-200" y="-70" width="400" height="140" rx="22" fill="url(#corpo)"/>${['#FB923C', '#38BDF8', '#86EFAC', '#F472B6'].map((c, i) => `<circle cx="${-140 + i * 93}" cy="0" r="40" fill="${c}"/><circle cx="${-140 + i * 93}" cy="0" r="14" fill="#EEECF5"/>`).join('')}</g>`;

function arte(slug, cat) {
  const s = slug;
  if (s === 'melhor-impressora-3d-custo-beneficio') return fdm(1060, 0.95) + trofeu(1440, 240) + moeda(1450, 620, 0.8);
  if (s === 'melhor-impressora-3d-para-iniciantes') return fdm(1100, 0.95, '#86EFAC') + trofeu(1450, 240);
  if (s === 'melhor-impressora-3d-de-resina') return resinaImp(1100) + trofeu(1440, 240);
  if (s === 'bambu-lab-a1-vale-a-pena') return fdm(1080) + placa(1450, 240, true);
  if (s === 'bambu-lab-a1-ou-a1-mini') return fdm(950, 0.85) + fdm(1380, 0.6, '#38BDF8');
  if (s === 'pla-ou-petg') return rolo(1010, 440, 170, '#FB923C') + rolo(1380, 520, 150, '#38BDF8') + setas(1200, 760);
  if (s === 'temperatura-do-filamento') return rolo(1070, 470, 180) + termometro(1420, 420);
  if (s === 'como-secar-filamento') return `<g transform="translate(1120 520)"><rect x="-220" y="-200" width="440" height="330" rx="34" fill="url(#corpo)"/><rect x="-185" y="-165" width="370" height="230" rx="18" fill="#2A1F5C"/></g>` + rolo(1120, 445, 100) + gota(1440, 260, 0.6) + termometro(1450, 620);
  if (s === 'impressora-3d-de-resina-ou-filamento') return resinaImp(960, 0.85) + fdm(1380, 0.6);
  if (s === 'como-funciona-impressora-3d') return fdm(1100) + lampada(1460, 230);
  if (s === 'como-comecar-na-impressao-3d') return fdm(1050, 0.9, '#86EFAC') + rolo(1430, 640, 90) + lampada(1440, 230);
  if (s === 'impressao-3d-soltando-da-mesa') return curvo(1120, 640) + placa(1430, 260, false) + `<rect x="900" y="690" width="440" height="22" rx="8" fill="#CFC9E0"/>`;
  if (s === 'quanto-custa-imprimir-em-3d') return fdm(1060, 0.9) + moeda(1440, 260, 0.9) + raio(1450, 620, 0.6);
  if (s === 'como-ganhar-dinheiro-com-impressora-3d') return fdm(1000, 0.85) + caixa(1400, 600) + moeda(1420, 230, 0.8);
  if (s === 'como-limpar-mesa-da-impressora-3d') return `<rect x="880" y="620" width="520" height="34" rx="10" fill="#CFC9E0"/><rect x="900" y="590" width="480" height="30" rx="8" fill="#2A1F5C"/>` + esponja(1050, 500) + gota(1450, 260, 0.7);
  if (s === 'o-que-e-ams-bambu-lab') return fdm(1020, 0.8, '#F472B6') + ams(1300, 220);
  if (s === 'impressora-3d-multicolor-vale-a-pena') return fdm(1040, 0.85, '#38BDF8') + ams(1300, 200) + trofeu(1470, 640);
  if (s === 'como-imprimir-tpu') return rolo(1080, 470, 170, '#86EFAC') + gota(1430, 260, 0.6) + `<path d="M1300 640 q60 -80 120 0 t120 0" stroke="#86EFAC" stroke-width="22" fill="none" stroke-linecap="round"/>`;
  if (s === 'asa-ou-abs') return rolo(1010, 460, 160, '#94A3B8') + rolo(1360, 540, 140, '#FB923C') + termometro(1470, 260);
  if (s === 'impressao-3d-com-fios') return fios(1120, 470) + placa(1450, 230, false);
  if (s === 'bico-entupido-impressora-3d') return fdm(1060, 0.9) + placa(1450, 240, false) + engrenagem(1450, 620, 60);
  if (s === 'o-que-da-para-fazer-com-impressora-3d') return fdm(1060, 0.9) + lampada(1440, 230) + caixa(1430, 620);
  if (s === 'modelos-3d-gratis-para-imprimir') return fdm(1060, 0.9, '#86EFAC') + `<g transform="translate(1440 300)"><rect x="-90" y="-110" width="180" height="220" rx="16" fill="#EEECF5"/><path d="M-50 -40 h100 M-50 0 h100 M-50 40 h60" stroke="#6D28D9" stroke-width="14" stroke-linecap="round"/></g>`;
  if (s === 'impressora-3d-vale-a-pena') return fdm(1060, 0.9) + moeda(1440, 260, 0.85) + placa(1440, 620, true);
  if (s === 'melhor-filamento-pla') return rolo(1040, 470, 170) + rolo(1340, 560, 120, '#38BDF8') + trofeu(1450, 230);
  if (s === 'tipos-de-filamento') return rolo(960, 420, 120, '#FB923C') + rolo(1220, 420, 120, '#38BDF8') + rolo(1090, 640, 120, '#86EFAC') + rolo(1350, 640, 120, '#F472B6');
  if (s === 'pla-ou-abs') return rolo(1010, 460, 160, '#FB923C') + rolo(1370, 540, 140, '#94A3B8') + setas(1190, 770);
  if (s === 'petg-ou-abs') return rolo(1010, 460, 160, '#38BDF8') + rolo(1370, 540, 140, '#94A3B8') + termometro(1470, 240);
  if (s === 'petg-ou-asa') return rolo(1010, 500, 150, '#38BDF8') + rolo(1340, 560, 130, '#E2E8F0') + `<g transform="translate(1430 220)"><circle r="60" fill="#FACC15"/>${Array.from({ length: 8 }, (_, i) => `<rect x="-8" y="-110" width="16" height="34" rx="8" fill="#FACC15" transform="rotate(${i * 45})"/>`).join('')}</g>`;
  if (s === 'filamento-mais-resistente') return rolo(1060, 480, 170, '#38BDF8') + engrenagem(1420, 600, 70) + trofeu(1440, 230);
  if (s === 'filamento-resistente-ao-calor') return rolo(1060, 480, 170, '#94A3B8') + termometro(1430, 420);
  if (s === 'melhor-filamento-petg') return rolo(1040, 470, 170, '#38BDF8') + rolo(1340, 560, 120, '#86EFAC') + trofeu(1450, 230);
  if (s === 'melhor-filamento-para-bambu-lab-a1') return fdm(1020, 0.8) + rolo(1400, 600, 100, '#38BDF8') + trofeu(1440, 230);
  if (s === 'tipos-de-pla') return rolo(1000, 450, 140, '#FACC15') + rolo(1300, 450, 140, '#C4B5FD') + rolo(1150, 660, 110, '#FB923C');
  if (s === 'filamento-mais-barato') return rolo(1060, 480, 170, '#FB923C') + moeda(1430, 260, 0.9) + moeda(1460, 600, 0.6);
  if (s === 'bambu-lab-a1-ou-creality-hi') return fdm(960, 0.75) + fdm(1360, 0.75, '#38BDF8');
  if (s === 'bambu-lab-a1-ou-kobra-x') return fdm(960, 0.75, '#F472B6') + fdm(1360, 0.75, '#86EFAC') + ams(1160, 170);
  if (s === 'bambu-lab-a1-ou-p1s') return fdm(960, 0.75) + fechada(1380, 0.75, '#38BDF8');
  if (s === 'bambu-lab-p1s-ou-p2s') return fechada(990, 0.72) + fechada(1370, 0.72, '#86EFAC');
  if (s === 'ender-3-v3-se-ou-bambu-lab-a1-mini') return fdm(960, 0.75, '#94A3B8') + fdm(1360, 0.6, '#FB923C');
  if (s === 'bambu-lab-ou-creality') return fdm(960, 0.75) + fdm(1360, 0.75, '#38BDF8') + trofeu(1160, 200);
  if (s === 'melhor-impressora-3d-fechada') return fechada(1080, 0.9) + trofeu(1450, 240);
  if (s === 'melhor-impressora-3d-ate-2000-reais') return fdm(1060, 0.85) + moeda(1440, 250, 0.85) + trofeu(1450, 620);
  if (s === 'melhor-impressora-3d-ate-5000-reais') return fechada(1060, 0.8, '#38BDF8') + moeda(1440, 250, 0.85) + moeda(1460, 520, 0.6) + trofeu(1440, 700);
  if (s === 'bambu-lab-a1-ou-creality-k1c') return fdm(960, 0.75) + fechada(1380, 0.7, '#94A3B8');
  if (s === 'bambu-lab-a1-ou-a2l') return fdm(940, 0.6) + fdm(1330, 0.95, '#86EFAC');
  if (s === 'anycubic-kobra-s1-vale-a-pena') return fechada(1040, 0.85, '#38BDF8') + ams(1320, 200) + placa(1460, 640, true);
  if (s === 'melhor-impressora-3d-profissional') return fechada(1000, 0.75) + fechada(1330, 0.6, '#94A3B8') + trofeu(1460, 230);
  if (s === 'suporte-impressao-3d') return `<g transform="translate(1120 470)"><circle cx="0" cy="-150" r="110" fill="#FB923C"/><path d="M0 -40 V230 M0 60 L-120 -90 M0 60 L120 -90 M0 150 L-80 20 M0 150 L80 20" stroke="#CFC9E0" stroke-width="18" stroke-linecap="round" fill="none"/><rect x="-200" y="230" width="400" height="26" rx="8" fill="#2A1F5C"/></g>` + lampada(1460, 240);
  if (s === 'litofania-impressao-3d') return `<g transform="translate(1100 470)"><rect x="-190" y="-230" width="380" height="460" rx="20" fill="#FEF3C7"/><circle cx="0" cy="-50" r="80" fill="#D6C7A1"/><path d="M-130 170 q130 -170 260 0" fill="#D6C7A1"/></g>` + lampada(1450, 260);
  if (s === 'impressao-3d-articulada') return `<g transform="translate(1120 500)">${Array.from({ length: 6 }, (_, i) => `<rect x="${-300 + i * 105}" y="${-50 + Math.sin(i) * 60}" width="90" height="90" rx="22" fill="${['#FB923C','#F472B6','#38BDF8','#86EFAC','#FACC15','#C4B5FD'][i]}"/>`).join('')}</g>` + engrenagem(1450, 240, 60);
  if (s === 'resina-lavavel-em-agua') return resinaImp(1020, 0.8) + garrafa(1360, 560) + gota(1460, 250, 0.7);
  if (s === 'altura-de-camada-impressao-3d') return `<g transform="translate(1100 500)">${Array.from({ length: 10 }, (_, i) => `<rect x="-260" y="${-200 + i * 40}" width="220" height="32" rx="6" fill="#FB923C"/>`).join('')}${Array.from({ length: 20 }, (_, i) => `<rect x="40" y="${-200 + i * 20}" width="220" height="15" rx="4" fill="#38BDF8"/>`).join('')}</g>` + placa(1460, 240, true);
  if (s === 'warping-impressao-3d') return curvo(1120, 620) + termometro(1450, 380) + `<rect x="880" y="690" width="460" height="22" rx="8" fill="#CFC9E0"/>`;
  if (s === 'bambu-lab-a1-ou-flashforge-ad5x') return fdm(960, 0.75, '#F472B6') + fdm(1360, 0.72, '#38BDF8') + ams(1160, 170);
  if (s === 'ender-3-v3-se-ou-ke') return fdm(960, 0.75, '#94A3B8') + fdm(1360, 0.75, '#FB923C');
  if (s === 'filamento-nylon') return rolo(1060, 480, 170, '#E2E8F0') + engrenagem(1420, 600, 70) + gota(1440, 240, 0.6);
  if (s === 'filamento-transparente') return `<g opacity=".55">${rolo(1080, 480, 180, '#E0F2FE')}</g>` + lampada(1440, 260);
  if (s === 'melhor-impressora-3d-multicolor') return fdm(1040, 0.85, '#F472B6') + ams(1300, 200) + trofeu(1460, 640);
  if (s === 'melhor-impressora-3d-ate-3000-reais') return fdm(1060, 0.85, '#86EFAC') + moeda(1440, 250, 0.85) + trofeu(1450, 620);
  if (s === 'preenchimento-impressao-3d') return `<g transform="translate(1110 480)"><rect x="-230" y="-230" width="460" height="460" rx="30" fill="none" stroke="#FB923C" stroke-width="26"/>${Array.from({ length: 5 }, (_, i) => `<path d="M-200 ${-160 + i * 80} q50 -40 100 0 t100 0 t100 0 t100 0" stroke="#C4B5FD" stroke-width="12" fill="none"/>`).join('')}</g>` + placa(1460, 240, true);
  if (s === 'primeira-camada-impressao-3d') return `<g transform="translate(1110 560)">${Array.from({ length: 8 }, (_, i) => `<rect x="-260" y="${-140 + i * 34}" width="520" height="24" rx="12" fill="${i % 2 ? '#FB923C' : '#FDBA74'}"/>`).join('')}<rect x="-300" y="150" width="600" height="26" rx="8" fill="#CFC9E0"/></g>` + lampada(1450, 240);
  if (s === 'como-lixar-peca-impressa-3d') return `<g transform="translate(1080 480)"><rect x="-170" y="-200" width="340" height="400" rx="40" fill="#FB923C"/>${Array.from({ length: 9 }, (_, i) => `<path d="M-170 ${-170 + i * 40} h340" stroke="#EA580C" stroke-width="6"/>`).join('')}</g><g transform="translate(1420 560) rotate(-20)"><rect x="-110" y="-60" width="220" height="120" rx="14" fill="#D6C7A1"/></g>` + gota(1450, 240, 0.6);
  if (s === 'como-pintar-peca-impressa-3d') return `<g transform="translate(1060 500)"><circle r="190" fill="#C4B5FD"/><circle cx="-60" cy="-40" r="30" fill="#1B1640"/><circle cx="60" cy="-40" r="30" fill="#1B1640"/></g><g transform="translate(1420 480) rotate(30)"><rect x="-16" y="-200" width="32" height="300" rx="12" fill="#D6C7A1"/><path d="M-26 100 h52 l-10 80 h-32 z" fill="#F472B6"/></g>` + garrafa(1460, 220, '#38BDF8');
  if (s === 'filamento-fibra-de-carbono') return rolo(1060, 480, 170, '#334155') + engrenagem(1420, 600, 70) + trofeu(1440, 230);
  if (s === 'retracao-impressao-3d') return fios(1100, 470) + setas(1420, 300) + placa(1450, 620, true);
  if (s === 'calibrar-filamento-impressao-3d') return `<g transform="translate(1020 520)">${Array.from({ length: 6 }, (_, i) => `<rect x="-90" y="${160 - i * 60}" width="180" height="52" rx="8" fill="${['#FB923C','#FDBA74','#FB923C','#FDBA74','#FB923C','#FDBA74'][i]}"/>`).join('')}</g>` + rolo(1380, 560, 110, '#38BDF8') + termometro(1460, 240);
  if (s === 'pecas-para-carro-impressao-3d') return `<g transform="translate(1080 560)"><path d="M-260 40 q20 -120 140 -130 h220 q90 0 140 130 v60 h-500 z" fill="#38BDF8"/><circle cx="-150" cy="110" r="50" fill="#1B1640"/><circle cx="150" cy="110" r="50" fill="#1B1640"/></g><g transform="translate(1430 230)"><circle r="60" fill="#FACC15"/>${Array.from({ length: 8 }, (_, i) => `<rect x="-8" y="-110" width="16" height="34" rx="8" fill="#FACC15" transform="rotate(${i * 45})"/>`).join('')}</g>` + rolo(1440, 620, 80, '#E2E8F0');
  if (s === 'impressao-3d-para-cosplay') return `<g transform="translate(1100 500)"><path d="M-200 60 q0 -260 200 -260 q200 0 200 260 v80 h-400 z" fill="#C4B5FD"/><rect x="-150" y="-20" width="300" height="70" rx="30" fill="#1B1640"/></g>` + trofeu(1460, 240);
  if (s === 'melhor-fatiador-impressao-3d') return `<g transform="translate(1100 480)"><rect x="-260" y="-190" width="520" height="330" rx="24" fill="#EEECF5"/><rect x="-230" y="-160" width="460" height="270" rx="12" fill="#2A1F5C"/>${Array.from({ length: 7 }, (_, i) => `<rect x="-90" y="${60 - i * 28}" width="180" height="20" rx="5" fill="#FB923C"/>`).join('')}<rect x="-80" y="150" width="160" height="40" rx="8" fill="#EEECF5"/></g>` + trofeu(1460, 640);
  if (s === 'chaveiros-impressao-3d-para-vender') return `<g transform="translate(1080 500)">${[['#FB923C',-150,-80],['#38BDF8',40,-100],['#86EFAC',-80,90],['#F472B6',120,80]].map(([c,x,y]) => `<g transform="translate(${x} ${y})"><circle cy="-70" r="22" fill="none" stroke="#CFC9E0" stroke-width="10"/><rect x="-70" y="-50" width="140" height="110" rx="26" fill="${c}"/></g>`).join('')}</g>` + moeda(1450, 260, 0.85);
  if (s === 'creality-hi-ou-ender-3-v3-ke') return fdm(960, 0.78, '#38BDF8') + fdm(1360, 0.7, '#94A3B8');
  if (s === 'manutencao-impressora-3d') return fdm(1040, 0.85) + engrenagem(1420, 260, 70) + esponja(1430, 620);
  if (s === 'lavagem-e-cura-resina') return resinaImp(1040, 0.85) + lampada(1430, 240) + gota(1450, 600, 0.6);
  if (s === 'quanto-tempo-demora-imprimir-3d') return fdm(1040, 0.85) + `<g transform="translate(1440 280)"><circle r="110" fill="#EEECF5"/><circle r="92" fill="#fff"/><path d="M0 0 V-60 M0 0 L45 25" stroke="#1B1640" stroke-width="14" stroke-linecap="round"/></g>`;
  if (s === 'velocidade-de-impressao-3d') return fdm(1060, 0.85, '#38BDF8') + `<g stroke="#FACC15" stroke-width="14" stroke-linecap="round"><path d="M1330 260 h180 M1300 320 h210 M1350 380 h160"/></g>`;
  if (s === 'como-trocar-bico-impressora-3d') return `<g transform="translate(1100 470)"><rect x="-90" y="-220" width="180" height="200" rx="16" fill="#FACC15"/><rect x="-60" y="-20" width="120" height="90" rx="10" fill="#CFC9E0"/><path d="M-50 70 L0 170 L50 70 Z" fill="#FB923C"/></g>` + engrenagem(1440, 600, 60) + placa(1450, 240, true);
  if (s === 'tolerancia-encaixe-impressao-3d') return `<g transform="translate(1100 500)"><rect x="-240" y="-60" width="300" height="200" rx="20" fill="#C4B5FD"/><circle cx="-90" cy="40" r="60" fill="#1B1640"/><rect x="60" y="-180" width="70" height="200" rx="14" fill="#FB923C"/></g>` + engrenagem(1450, 250, 60);
  if (s === 'pausar-impressao-3d-trocar-cor') return `<g transform="translate(1100 520)"><rect x="-220" y="-40" width="440" height="140" rx="18" fill="#38BDF8"/><rect x="-220" y="-150" width="440" height="110" rx="18" fill="#F472B6"/><circle cx="0" cy="-20" r="40" fill="#94A3B8"/></g>` + `<g transform="translate(1450 260)"><rect x="-60" y="-70" width="40" height="140" rx="10" fill="#FACC15"/><rect x="20" y="-70" width="40" height="140" rx="10" fill="#FACC15"/></g>`;
  if (s === 'elegoo-mars-5-ultra-ou-saturn-4-ultra') return resinaImp(960, 0.65) + resinaImp(1360, 0.9, '#38BDF8');
  if (s === 'capinha-de-celular-impressao-3d') return `<g transform="translate(1100 480)"><rect x="-140" y="-250" width="280" height="500" rx="50" fill="#86EFAC"/><rect x="-110" y="-220" width="220" height="440" rx="34" fill="#1B1640"/><circle cx="-60" cy="-170" r="26" fill="#86EFAC"/></g>` + rolo(1440, 600, 90, '#86EFAC');
  if (s === 'impressora-3d-para-criancas') return fdm(1060, 0.8, '#86EFAC') + `<g fill="#FACC15">${[[1400,220],[1480,330],[1380,620]].map(([x,y]) => `<path transform="translate(${x} ${y})" d="M0 -40 L12 -12 L42 -12 L18 6 L26 36 L0 18 L-26 36 L-18 6 L-42 -12 L-12 -12 Z"/>`).join('')}</g>`;
  if (s === 'como-guardar-filamento') return `<g transform="translate(1100 520)"><rect x="-280" y="-200" width="560" height="330" rx="30" fill="#EEECF5" opacity=".9"/></g>` + rolo(980, 520, 110, '#FB923C') + rolo(1220, 520, 110, '#38BDF8') + gota(1460, 250, 0.7);
  if (s === 'impressora-3d-barulho') return fdm(1040, 0.85) + `<g fill="none" stroke="#FACC15" stroke-width="12" stroke-linecap="round"><path d="M1360 220 q40 60 0 120"/><path d="M1410 190 q70 90 0 180"/><path d="M1460 160 q100 120 0 240"/></g>`;
  if (s === 'modelagem-3d-para-iniciantes') return `<g transform="translate(1100 480)"><rect x="-260" y="-190" width="520" height="330" rx="24" fill="#EEECF5"/><rect x="-230" y="-160" width="460" height="270" rx="12" fill="#2A1F5C"/><rect x="-140" y="-60" width="120" height="120" rx="10" fill="#FB923C"/><ellipse cx="90" cy="40" rx="60" ry="20" fill="#38BDF8"/><rect x="30" y="-60" width="120" height="100" fill="#38BDF8"/><ellipse cx="90" cy="-60" rx="60" ry="20" fill="#7DD3FC"/></g>` + lampada(1460, 640);
  if (s === 'impressao-3d-alimentos') return `<g transform="translate(1080 500)"><path d="M0 -160 C90 -160 150 -90 150 0 C150 120 0 180 0 180 C0 180 -150 120 -150 0 C-150 -90 -90 -160 0 -160 Z" fill="none" stroke="#FB923C" stroke-width="30"/></g><g transform="translate(1440 280)"><path d="M0 -100 L100 80 H-100 Z" fill="#FACC15"/><rect x="-8" y="-40" width="16" height="70" rx="6" fill="#1B1640"/><circle cy="55" r="10" fill="#1B1640"/></g>`;
  if (s === 'melhor-impressora-3d-para-miniaturas') return resinaImp(1060, 0.85) + trofeu(1450, 240);
  if (s === 'impressao-3d-para-rpg') return `<g transform="translate(1080 500)"><path d="M0 -190 L165 -95 L165 95 L0 190 L-165 95 L-165 -95 Z" fill="#C4B5FD"/><path d="M0 -190 L0 0 M165 -95 L0 0 L-165 -95 M0 0 L0 190" stroke="#6D28D9" stroke-width="8"/><text x="0" y="30" font-size="90" font-weight="800" text-anchor="middle" fill="#1B1640">20</text></g>` + `<g transform="translate(1440 560)"><rect x="-70" y="-170" width="140" height="260" rx="12" fill="#94A3B8"/><rect x="-90" y="-200" width="180" height="40" rx="8" fill="#64748B"/></g>`;
  if (s === 'modo-vaso-impressao-3d') return `<g transform="translate(1100 520)"><path d="M-110 -200 Q-200 0 -120 200 H120 Q200 0 110 -200 Z" fill="#F472B6"/>${Array.from({ length: 9 }, (_, i) => `<path d="M-150 ${-160 + i * 40} q150 20 300 0" stroke="#FBCFE8" stroke-width="5" fill="none"/>`).join('')}</g>` + lampada(1450, 250);
  if (s === 'impressora-3d-ventilacao-emissoes') return fechada(1040, 0.8) + `<g fill="none" stroke="#86EFAC" stroke-width="14" stroke-linecap="round"><path d="M1320 240 q60 -40 120 0 t120 0"/><path d="M1320 320 q60 -40 120 0 t120 0"/><path d="M1320 400 q60 -40 120 0 t120 0"/></g>`;
  if (s === 'escanear-objeto-3d') return `<g transform="translate(1000 500)"><rect x="-110" y="-200" width="220" height="400" rx="34" fill="#1B1640"/><rect x="-90" y="-170" width="180" height="330" rx="16" fill="#38BDF8" opacity=".5"/></g><g transform="translate(1380 540)"><circle cy="-60" r="80" fill="#FB923C"/><rect x="-90" y="20" width="180" height="120" rx="20" fill="#FB923C"/></g>` + `<path d="M1110 380 L1300 470 M1110 620 L1300 600" stroke="#FACC15" stroke-width="8" stroke-dasharray="20 14"/>`;
  if (s === 'pecas-de-reposicao-impressao-3d') return engrenagem(1060, 480, 140) + `<g transform="translate(1440 260)"><rect x="-90" y="-40" width="180" height="80" rx="30" fill="#86EFAC"/></g>` + esponja(1380, 620);
  if (s === 'tipos-de-resina-3d') return garrafa(980, 520, '#94A3B8') + garrafa(1180, 540, '#FB923C') + garrafa(1380, 520, '#86EFAC') + lampada(1460, 230);
  if (s === 'camadas-deslocadas-impressao-3d') return `<g transform="translate(1100 520)">${Array.from({ length: 10 }, (_, i) => `<rect x="${-160 + (i >= 5 ? 50 : 0)}" y="${160 - i * 40}" width="320" height="34" rx="6" fill="${i >= 5 ? '#FB923C' : '#FDBA74'}"/>`).join('')}</g>` + setas(1450, 300);
  if (s === 'melhor-marca-de-filamento') return rolo(980, 540, 110, '#FB923C') + rolo(1200, 540, 110, '#38BDF8') + rolo(1090, 360, 100, '#86EFAC') + trofeu(1450, 260);
  if (s === 'pla-silk') return rolo(1080, 500, 180, '#FACC15') + `<g fill="#FFFFFF" opacity=".85">${[[1000,400],[1150,560],[1060,620]].map(([x,y]) => `<path transform="translate(${x} ${y})" d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z"/>`).join('')}</g>` + trofeu(1450, 250);
  if (s === 'filamento-brilha-no-escuro') return `<rect x="840" y="150" width="720" height="620" rx="40" fill="#0F0B26"/>` + `<g fill="#86EFAC">${[[1000,380,60],[1250,300,40],[1380,560,70],[1080,620,45]].map(([x,y,r]) => `<path transform="translate(${x} ${y}) scale(${r/40})" d="M0 -40 L12 -12 L42 -12 L18 6 L26 36 L0 18 L-26 36 L-18 6 L-42 -12 L-12 -12 Z"/>`).join('')}</g>`;
  if (s === 'filamento-madeira') return rolo(1080, 500, 180, '#A16207') + `<g fill="none" stroke="#78350F" stroke-width="6" opacity=".7"><path d="M1340 220 q60 120 0 240 t0 240"/><path d="M1400 220 q60 120 0 240 t0 240"/></g>`;
  if (s === 'pla-matte-fosco') return rolo(1060, 500, 180, '#475569') + `<g transform="translate(1420 520)"><rect x="-90" y="-180" width="180" height="300" rx="30" fill="#64748B"/></g>`;
  if (s === 'pla-plus-vale-a-pena') return rolo(1060, 500, 180, '#38BDF8') + `<g transform="translate(1430 300)"><rect x="-20" y="-90" width="40" height="180" rx="12" fill="#FB923C"/><rect x="-90" y="-20" width="180" height="40" rx="12" fill="#FB923C"/></g>`;
  if (s === 'quantos-metros-tem-um-rolo-de-filamento') return rolo(1040, 500, 170, '#FB923C') + `<g transform="translate(1400 560)"><rect x="-120" y="-60" width="240" height="120" rx="20" fill="#FACC15"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${-100 + i * 25}" y="-60" width="6" height="${i % 2 ? 30 : 50}" fill="#1B1640"/>`).join('')}</g>`;
  if (s === 'filamento-quebrando') return `<g stroke="#FB923C" stroke-width="40" stroke-linecap="round" fill="none"><path d="M880 600 Q1000 380 1120 470"/><path d="M1180 440 Q1300 380 1420 250"/></g><path d="M1135 430 l40 50 M1170 420 l-30 60" stroke="#FACC15" stroke-width="10"/>` + gota(1450, 620, 0.6);
  if (s === 'pla-e-biodegradavel') return rolo(1060, 520, 170, '#86EFAC') + `<g transform="translate(1420 300) rotate(-30)"><path d="M0 -130 C90 -80 90 80 0 130 C-90 80 -90 -80 0 -130 Z" fill="#22C55E"/><path d="M0 -120 V120" stroke="#166534" stroke-width="8"/></g>`;
  if (s === 'filamento-1-75-ou-2-85') return `<g stroke-linecap="round"><path d="M880 420 H1500" stroke="#FB923C" stroke-width="36"/><path d="M880 600 H1500" stroke="#38BDF8" stroke-width="60"/></g><text x="900" y="370" font-size="60" font-weight="800" fill="#EEECF5">1,75</text><text x="900" y="700" font-size="60" font-weight="800" fill="#EEECF5">2,85</text>`;
  if (s === 'filamento-policarbonato') return `<g opacity=".7">${rolo(1060, 500, 170, '#E0F2FE')}</g>` + `<g transform="translate(1430 300)"><path d="M0 -110 L95 -70 V20 Q95 90 0 130 Q-95 90 -95 20 V-70 Z" fill="#38BDF8"/></g>` + termometro(1440, 620);
  if (s === 'filamento-pva-soluvel') return `<g transform="translate(1100 560)"><rect x="-260" y="-40" width="520" height="200" rx="20" fill="#38BDF8" opacity=".5"/><rect x="-120" y="-220" width="240" height="160" rx="16" fill="#FB923C"/><g fill="#FEF3C7" opacity=".8"><rect x="-100" y="-60" width="30" height="60"/><rect x="-15" y="-60" width="30" height="60"/><rect x="70" y="-60" width="30" height="60"/></g></g>` + gota(1450, 250, 0.7);
  if (s === 'petg-cf') return rolo(1060, 500, 170, '#1E293B') + engrenagem(1420, 600, 70) + `<g transform="translate(1430 260)"><rect x="-70" y="-70" width="140" height="140" rx="20" fill="#475569"/></g>`;
  if (s === 'filamento-metalico') return rolo(1060, 500, 170, '#B45309') + trofeu(1440, 300) + `<g fill="#FDE68A">${[[1000,380],[1130,600]].map(([x,y]) => `<path transform="translate(${x} ${y})" d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z"/>`).join('')}</g>`;
  if (s === 'tpu-85a-ou-95a') return `<g fill="none" stroke-linecap="round"><path d="M900 520 Q1050 300 1200 520" stroke="#86EFAC" stroke-width="60"/><path d="M1260 560 Q1380 420 1500 560" stroke="#38BDF8" stroke-width="60"/></g><text x="980" y="680" font-size="56" font-weight="800" fill="#EEECF5">85A</text><text x="1330" y="680" font-size="56" font-weight="800" fill="#EEECF5">95A</text>`;
  if (s === 'petg-ou-tpu') return `<g transform="translate(1000 520)"><rect x="-130" y="-160" width="260" height="320" rx="20" fill="#38BDF8"/></g><g fill="none" stroke="#86EFAC" stroke-width="60" stroke-linecap="round"><path d="M1260 360 Q1460 500 1280 680"/></g>`;
  if (s === 'filamento-para-ams') return ams(1100, 420) + `<g transform="translate(1440 640)"><circle r="70" fill="#22C55E"/><path d="M-32 0 L-8 26 L36 -24" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/></g>`;
  if (s === 'pla-high-speed') return rolo(1040, 500, 170, '#FB923C') + `<g stroke="#FACC15" stroke-width="14" stroke-linecap="round"><path d="M1330 380 h180 M1300 460 h210 M1350 540 h160"/></g>`;
  if (s === 'qual-filamento-comprar') return `<g transform="translate(1080 520)"><path d="M-260 -160 h60 l60 260 h280 l60 -200 h-380" stroke="#EEECF5" stroke-width="20" fill="none" stroke-linejoin="round"/><circle cx="-110" cy="160" r="30" fill="#EEECF5"/><circle cx="200" cy="160" r="30" fill="#EEECF5"/></g>` + rolo(1060, 420, 70, '#FB923C') + rolo(1200, 420, 70, '#38BDF8') + lampada(1460, 250);
  if (s === 'filamento-para-uso-externo') return `<g transform="translate(1000 300)"><circle r="80" fill="#FACC15"/>${Array.from({ length: 8 }, (_, i) => `<rect x="-8" y="-140" width="16" height="40" rx="8" fill="#FACC15" transform="rotate(${i * 45})"/>`).join('')}</g><g transform="translate(1350 320)"><ellipse rx="140" ry="70" fill="#CBD5E1"/></g>` + rolo(1200, 620, 110, '#F8FAFC');
  if (s === 'snapmaker-u1-vale-a-pena') return `<g transform="translate(1120 470)"><rect x="-300" y="-230" width="600" height="40" rx="12" fill="#CFC9E0"/>${['#FB923C','#38BDF8','#86EFAC','#F472B6'].map((c,i) => `<g transform="translate(${-225 + i * 150} -150)"><rect x="-50" y="-40" width="100" height="110" rx="16" fill="${c}"/><path d="M-18 70 L0 105 L18 70 Z" fill="#FACC15"/></g>`).join('')}<rect x="-300" y="190" width="600" height="30" rx="10" fill="#2A1F5C"/></g>` + trofeu(1460, 640);
  if (s === 'snapmaker-u1-ou-bambu-lab-p2s') return `<g transform="translate(-120 0) scale(0.85) translate(200 80)">${`<g transform="translate(1120 470)"><rect x="-300" y="-230" width="600" height="40" rx="12" fill="#CFC9E0"/>${['#FB923C','#38BDF8','#86EFAC','#F472B6'].map((c,i) => `<g transform="translate(${-225 + i * 150} -150)"><rect x="-50" y="-40" width="100" height="110" rx="16" fill="${c}"/><path d="M-18 70 L0 105 L18 70 Z" fill="#FACC15"/></g>`).join('')}<rect x="-300" y="190" width="600" height="30" rx="10" fill="#2A1F5C"/></g>`}</g>` + fechada(1420, 0.6);
  if (s === 'snapmaker-u1-ou-bambu-lab-a1-combo') return `<g transform="translate(-120 0) scale(0.85) translate(200 80)">${`<g transform="translate(1120 470)"><rect x="-300" y="-230" width="600" height="40" rx="12" fill="#CFC9E0"/>${['#FB923C','#38BDF8','#86EFAC','#F472B6'].map((c,i) => `<g transform="translate(${-225 + i * 150} -150)"><rect x="-50" y="-40" width="100" height="110" rx="16" fill="${c}"/><path d="M-18 70 L0 105 L18 70 Z" fill="#FACC15"/></g>`).join('')}<rect x="-300" y="190" width="600" height="30" rx="10" fill="#2A1F5C"/></g>`}</g>` + fdm(1420, 0.6) + ams(1420, 200);
  if (s === 'impressora-3d-toolchanger-ou-ams') return `<g transform="translate(-150 -60) scale(0.8) translate(250 120)">${`<g transform="translate(1120 470)"><rect x="-300" y="-230" width="600" height="40" rx="12" fill="#CFC9E0"/>${['#FB923C','#38BDF8','#86EFAC','#F472B6'].map((c,i) => `<g transform="translate(${-225 + i * 150} -150)"><rect x="-50" y="-40" width="100" height="110" rx="16" fill="${c}"/><path d="M-18 70 L0 105 L18 70 Z" fill="#FACC15"/></g>`).join('')}<rect x="-300" y="190" width="600" height="30" rx="10" fill="#2A1F5C"/></g>`}</g>` + ams(1180, 640);
  if (s === 'snapmaker-u1-filamentos-e-configuracao') return `<g transform="translate(1120 470)"><rect x="-300" y="-230" width="600" height="40" rx="12" fill="#CFC9E0"/>${['#FB923C','#38BDF8','#86EFAC','#F472B6'].map((c,i) => `<g transform="translate(${-225 + i * 150} -150)"><rect x="-50" y="-40" width="100" height="110" rx="16" fill="${c}"/><path d="M-18 70 L0 105 L18 70 Z" fill="#FACC15"/></g>`).join('')}<rect x="-300" y="190" width="600" height="30" rx="10" fill="#2A1F5C"/></g>` + rolo(980, 720, 60, '#FB923C') + rolo(1110, 720, 60, '#38BDF8') + rolo(1240, 720, 60, '#86EFAC') + rolo(1370, 720, 60, '#F472B6');
  if (s === 'snapmaker-u1-ou-flashforge-creator-5') return `<g transform="translate(1000 520) scale(0.55)"><rect x="-300" y="-230" width="600" height="40" rx="12" fill="#CFC9E0"/>${['#FB923C','#38BDF8','#86EFAC','#F472B6'].map((c,i) => `<g transform="translate(${-225 + i * 150} -150)"><rect x="-50" y="-40" width="100" height="110" rx="16" fill="${c}"/></g>`).join('')}<rect x="-320" y="-260" width="640" height="520" rx="30" fill="none" stroke="#38BDF8" stroke-width="16"/></g>` + `<g transform="translate(1400 520) scale(0.55)"><rect x="-300" y="-230" width="600" height="40" rx="12" fill="#CFC9E0"/>${['#FB923C','#38BDF8','#86EFAC','#F472B6'].map((c,i) => `<g transform="translate(${-225 + i * 150} -150)"><rect x="-50" y="-40" width="100" height="110" rx="16" fill="${c}"/></g>`).join('')}<rect x="-320" y="-260" width="640" height="520" rx="30" fill="none" stroke="#94A3B8" stroke-width="16"/></g>`;
  if (s === 'flashforge-creator-5-ou-creator-5-pro') return `<g transform="translate(1000 520) scale(0.55)"><rect x="-300" y="-230" width="600" height="40" rx="12" fill="#CFC9E0"/>${['#FB923C','#38BDF8','#86EFAC','#F472B6'].map((c,i) => `<g transform="translate(${-225 + i * 150} -150)"><rect x="-50" y="-40" width="100" height="110" rx="16" fill="${c}"/></g>`).join('')}<rect x="-320" y="-260" width="640" height="520" rx="30" fill="none" stroke="#475569" stroke-width="16"/></g>` + `<g transform="translate(1400 520) scale(0.55)"><rect x="-300" y="-230" width="600" height="40" rx="12" fill="#CFC9E0"/>${['#FB923C','#38BDF8','#86EFAC','#F472B6'].map((c,i) => `<g transform="translate(${-225 + i * 150} -150)"><rect x="-50" y="-40" width="100" height="110" rx="16" fill="${c}"/></g>`).join('')}<rect x="-320" y="-260" width="640" height="520" rx="30" fill="none" stroke="#FB923C" stroke-width="16"/></g>` + termometro(1460, 220);
  if (s === 'snapmaker-u1-tampa-superior') return `<g transform="translate(1120 470)"><rect x="-300" y="-230" width="600" height="40" rx="12" fill="#CFC9E0"/>${['#FB923C','#38BDF8','#86EFAC','#F472B6'].map((c,i) => `<g transform="translate(${-225 + i * 150} -150)"><rect x="-50" y="-40" width="100" height="110" rx="16" fill="${c}"/><path d="M-18 70 L0 105 L18 70 Z" fill="#FACC15"/></g>`).join('')}<rect x="-300" y="190" width="600" height="30" rx="10" fill="#2A1F5C"/></g>` + `<rect x="790" y="180" width="660" height="560" rx="30" fill="#E0F2FE" opacity=".18" stroke="#E0F2FE" stroke-width="10"/>`;
  if (s === 'snapmaker-u1-ou-anycubic-kobra-s1') return `<g transform="translate(1000 520) scale(0.55)"><rect x="-300" y="-230" width="600" height="40" rx="12" fill="#CFC9E0"/>${['#FB923C','#38BDF8','#86EFAC','#F472B6'].map((c,i) => `<g transform="translate(${-225 + i * 150} -150)"><rect x="-50" y="-40" width="100" height="110" rx="16" fill="${c}"/></g>`).join('')}<rect x="-320" y="-260" width="640" height="520" rx="30" fill="none" stroke="#38BDF8" stroke-width="16"/></g>` + fechada(1420, 0.6, '#38BDF8');
  if (s === 'impressao-multimaterial-pla-tpu') return `<g transform="translate(1080 500)"><rect x="-220" y="-160" width="440" height="260" rx="30" fill="#FB923C"/><rect x="-200" y="100" width="80" height="60" rx="20" fill="#86EFAC"/><rect x="120" y="100" width="80" height="60" rx="20" fill="#86EFAC"/><rect x="-120" y="-200" width="240" height="50" rx="25" fill="#86EFAC"/></g>` + rolo(1440, 300, 80, '#86EFAC');
  if (s === 'melhor-impressora-3d-toolchanger') return `<g transform="translate(1120 470)"><rect x="-300" y="-230" width="600" height="40" rx="12" fill="#CFC9E0"/>${['#FB923C','#38BDF8','#86EFAC','#F472B6'].map((c,i) => `<g transform="translate(${-225 + i * 150} -150)"><rect x="-50" y="-40" width="100" height="110" rx="16" fill="${c}"/><path d="M-18 70 L0 105 L18 70 Z" fill="#FACC15"/></g>`).join('')}<rect x="-300" y="190" width="600" height="30" rx="10" fill="#2A1F5C"/></g>` + trofeu(1460, 640);
  if (s === 'pecas-de-reposicao-bambu-lab') return `<g transform="translate(980 520)"><rect x="-70" y="-160" width="140" height="160" rx="18" fill="#94A3B8"/><rect x="-50" y="0" width="100" height="60" rx="8" fill="#CFC9E0"/><path d="M-30 60 L0 120 L30 60 Z" fill="#FB923C"/></g>` + `<g transform="translate(1250 560)"><rect x="-140" y="-20" width="280" height="40" rx="10" fill="#B45309"/></g>` + engrenagem(1420, 280, 70) + esponja(1400, 650);
  if (s === 'hotend-bambu-lab-a1') return `<g transform="translate(980 500)"><rect x="-70" y="-160" width="140" height="160" rx="18" fill="#94A3B8"/><rect x="-50" y="0" width="100" height="60" rx="8" fill="#CFC9E0"/><path d="M-30 60 L0 120 L30 60 Z" fill="#FB923C"/></g>` + `<g transform="translate(1180 500)"><rect x="-70" y="-160" width="140" height="160" rx="18" fill="#FACC15"/><rect x="-50" y="0" width="100" height="60" rx="8" fill="#CFC9E0"/><path d="M-30 60 L0 120 L30 60 Z" fill="#FB923C"/></g>` + `<g transform="translate(1380 500)"><rect x="-70" y="-160" width="140" height="160" rx="18" fill="#64748B"/><rect x="-50" y="0" width="100" height="60" rx="8" fill="#CFC9E0"/><path d="M-30 60 L0 120 L30 60 Z" fill="#FB923C"/></g>`;
  if (s === 'hotend-bambu-lab-p1s-x1') return `<g transform="translate(1080 520)"><rect x="-70" y="-160" width="140" height="160" rx="18" fill="#334155"/><rect x="-50" y="0" width="100" height="60" rx="8" fill="#CFC9E0"/><path d="M-30 60 L0 120 L30 60 Z" fill="#FB923C"/></g>` + `<g transform="translate(1080 520)"><rect x="-60" y="-10" width="120" height="80" rx="20" fill="#F472B6" opacity=".85"/></g>` + fechada(1420, 0.55);
  if (s === 'placa-de-impressao-bambu-lab') return `<g transform="translate(1080 520) skewX(-15)"><rect x="-220" y="-150" width="440" height="300" rx="20" fill="#B45309"/>${Array.from({ length: 60 }, (_, i) => `<circle cx="${-200 + (i % 10) * 44}" cy="${-130 + Math.floor(i / 10) * 50}" r="5" fill="#FBBF24"/>`).join('')}</g><g transform="translate(1420 300) skewX(-15)"><rect x="-100" y="-70" width="200" height="140" rx="14" fill="#1F2937"/></g>`;
  if (s === 'manutencao-bambu-lab-a1') return fdm(1040, 0.85) + gota(1440, 260, 0.7) + engrenagem(1440, 620, 60);
  if (s === 'elegoo-centauri-carbon-2-vale-a-pena') return fechada(1060, 0.85, '#F472B6') + placa(1450, 240, true);
  if (cat === 'resina') return resinaImp(1100) + garrafa(1440, 600);
  if (cat === 'filamentos') return rolo(1100, 470, 180) + rolo(1430, 640, 90, '#38BDF8');
  if (cat === 'comparativos' || cat === 'marcas-e-modelos') return (s.includes('fechada') || s.includes('p1s') ? fechada(1080) : fdm(1080)) + trofeu(1450, 240);
  if (cat === 'problemas') return (s.includes('fio') ? fios(1120, 460) : fdm(1080)) + placa(1450, 250, false);
  if (cat === 'custos-e-renda') return fdm(1060, 0.9) + moeda(1440, 260, 0.9);
  if (cat === 'manutencao') return fdm(1060, 0.9) + engrenagem(1440, 260);
  if (s.includes('multicolor') || s.includes('ams')) return fdm(1060, 0.85, '#F472B6') + ams(1300, 200);
  return fdm(1100);
}

const pagina = (titulo, cat, slug, w, h) => `<!doctype html><html><head><meta charset="utf-8"><style>
  body{margin:0;width:${w}px;height:${h}px;overflow:hidden;font-family:"Inter","Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif}
  .wrap{position:relative;width:100%;height:100%;background:radial-gradient(ellipse at 72% 45%,#3B2A7A 0%,#1B1640 55%,#0B0820 100%)}
  svg{position:absolute;inset:0}
  .txt{position:absolute;left:64px;top:64px;width:${Math.round(w * 0.42)}px;color:#fff}
  .pill{display:inline-block;background:${COR[cat] || '#F97316'};color:#0E1620;font-weight:800;font-size:${Math.round(w / 56)}px;letter-spacing:.06em;text-transform:uppercase;padding:8px 18px;border-radius:999px}
  h1{font-size:${titulo.length > 60 ? Math.round(w / 21) : Math.round(w / 18)}px;line-height:1.08;margin:22px 0 0;font-weight:850;letter-spacing:-.01em;text-shadow:0 2px 20px rgba(0,0,0,.4)}
  .marca{position:absolute;left:64px;bottom:44px;color:#E4DEFA;font-weight:700;font-size:${Math.round(w / 52)}px;letter-spacing:.08em}
  .marca b{color:#FB923C}
</style></head><body><div class="wrap">
<svg viewBox="0 0 1600 900" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="corpo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EEECF5"/><stop offset="1" stop-color="#B9B3CC"/></linearGradient>
  <radialGradient id="luz" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#FFD27A"/><stop offset="1" stop-color="#F59E0B" stop-opacity=".55"/></radialGradient>
  <radialGradient id="halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FB923C" stop-opacity=".3"/><stop offset="1" stop-color="#FB923C" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="1060" cy="520" rx="560" ry="360" fill="url(#halo)"/>
  <rect x="0" y="808" width="1600" height="92" fill="#1E1745"/><rect x="0" y="808" width="1600" height="7" fill="#2E2466"/>
  ${arte(slug, cat)}
</svg>
${titulo ? `<div class="txt"><span class="pill">${NOMES[cat] || 'Guia'}</span><h1>${titulo}</h1></div>` : ''}
<div class="marca">GUIA DE <b>IMPRESSORAS 3D</b></div>
</div></body></html>`;

const tituloCurto = (t) => t.replace(/:.*$/, '').replace(/\?.*$/, '?').replace(/\s*\(.*?\)\s*/g, ' ').trim();

(async () => {
  const dir = path.join(ROOT, 'src/content/artigos');
  const so = process.argv.slice(2);
  const itens = fs.readdirSync(dir).filter((f) => f.endsWith('.mdx')).map((f) => {
    const s = fs.readFileSync(path.join(dir, f), 'utf8');
    return { slug: f.replace('.mdx', ''), cat: (s.match(/^categoria: (.+)$/m) || [])[1], titulo: (s.match(/^title: "(.+)"$/m) || [])[1] };
  }).filter((it) => !so.length || so.includes(it.slug));
  const b = await chromium.launch();
  const conv = (png, out, size, fmt) => execFileSync('python3', ['-c', `from PIL import Image; im=Image.open('${png}').convert('RGB'); im=im.resize((${size}), Image.LANCZOS); im.save('${out}','${fmt}'${fmt === 'WEBP' ? ',quality=82,method=6' : ''})`]);
  for (const it of itens) {
    const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
    await p.setContent(pagina(tituloCurto(it.titulo), it.cat, it.slug, 1600, 900));
    const png = path.join(OUT, it.slug + '.png');
    await p.screenshot({ path: png });
    conv(png, path.join(OUT, it.slug + '.webp'), '1200,675', 'WEBP');
    fs.unlinkSync(png); await p.close();
    console.log('ok', it.slug);
  }
  if (!so.length) {
    // Imagem padrão de compartilhamento (1200x630)
    const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
    await p.setContent(pagina('Compare impressoras 3D e filamentos e imprima melhor desde a primeira peça', 'comparativos', 'og', 1200, 630));
    const png = path.join(ROOT, 'public/img/og-tmp.png');
    await p.screenshot({ path: png }); conv(png, path.join(ROOT, 'public/img/og-default.png'), '1200,630', 'PNG'); fs.unlinkSync(png); await p.close();
    // Logo 512x512
    const l = await b.newPage({ viewport: { width: 512, height: 512 } });
    await l.setContent(`<html><body style="margin:0">${fs.readFileSync(path.join(ROOT, 'public/favicon.svg'), 'utf8').replace('<svg ', '<svg width="512" height="512" ')}</body></html>`);
    await l.screenshot({ path: path.join(ROOT, 'public/img/logo.png'), omitBackground: true }); await l.close();
    console.log('ok og-default + logo');
  }
  await b.close();
})();
