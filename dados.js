/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-12-03',
  updatedAt: '03/12/2026 às 14:11',
  asOfLabel: 'Parcial de quinta-feira, 03/12/2026, por volta das 13h (PTAX de 03/12, dólar e Ibovespa às 11h10, DIs às 9h, Brent e minério às 8h). Ibovespa recuava 0,25% às 11h10 (172.187 pontos, queda de 2,24% na semana); o bloco da Bolsa, IFIX, Nova York, euro, DXY e ouro seguem com o fechamento de 02/12 ou data anterior. Bitcoin em forte queda (mais de 13%). Tesouro Direto (17/11), Focus (30/11), VIX e Treasury de 2 anos (16/11) seguem com data anterior.',
  src: {
    exame: { n: 'InfoMoney (27/11, ao vivo e fechamento)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-27112026/' },
    canal: { n: 'TradeMap (27/11, 18h24)', u: 'https://trademap.com.br/noticias/news-8655344' },
    infomoney: { n: 'InfoMoney (27/11, DIs às 18h05)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-27112026/' },
    infomoney17: { n: 'InfoMoney (ao vivo 17/11)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-17112026/' },
    bdm: { n: 'Bom Dia Mercado (abertura 17/11)', u: 'https://www.bomdiamercado.com.br/mercado-financeiro/giro-dos-mercados/abertura-dolar-avanca-e-juros-tem-queda-no-miolo-da-curva-pacote-fiscal-segue-no-radar/' },
    ptax: { n: 'Piranot (PTAX BCB, 17/11)', u: 'https://www.piranot.com.br/2026/11/17/noticias/economia/dolar-ptax-fecha-em-r-57851-nesta-terca-feira-17-11-2026-veja-a/' },
    focus: { n: 'Istoé Dinheiro (Focus, 30/11)', u: 'https://istoedinheiro.com.br/boletim-focus-30-11-2026-inflacao-selic-pib-dolar' },
    focus2: { n: 'CNN Brasil (Focus, 30/11)', u: 'https://www.cnnbrasil.com.br/economia/money/macroeconomia/boletim-focus-30-novembro-2026/' },
    infomoney30: { n: 'InfoMoney (ao vivo 30/11, 8h a 9h37)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-30112026/' },
    metro: { n: 'Metrópoles (Ibovespa hoje, 30/11, 10h56)', u: 'https://www.metropoles.com/brasil/ibovespa-hoje-30-11' },
    ipca: { n: 'Atlas Público (IBGE)', u: 'https://atlaspublico.com.br/bcb/noticias/ipca-de-outubro-sobe-0-14pct-e-inflacao-em-12-meses-chega-a-101308' },
    ipcaAno: { n: 'Acerto de Contas (IBGE)', u: 'https://acertodecontas.blog.br/ipca-outubro-2026-impacto-no-bolso/' },
    copom: { n: 'Metrópoles (Copom)', u: 'https://www.metropoles.com/brasil/copom-mantem-taxa-selic-e-juros-ficam-em-1375-ao-ano' },
    tesouro: { n: 'InvestNews (Tesouro Nacional, 17/11)', u: 'https://investnews.com.br/investimentos/tesouro-direto-taxas-rendimento-hoje-queda-17112026/' },
    fii: { n: 'FIIs.com.br (27/11)', u: 'https://fiis.com.br/noticias/ifix-fechamento-alta-semana-271126/' },
    fii2: { n: 'Status Invest (25/11, para a mínima de 52 semanas)', u: 'https://statusinvest.com.br/noticias/ifix-avanca-212-fundos-imobiliarios-b3/' },
    nyf: { n: 'BPMoney (fechamento de NY, 27/11)', u: 'https://bpmoney.com.br/economia/internacional-economia/bolsas-nova-york-fecham-alta-setor-tecnologia-chips/' },
    mixvale: { n: 'Mix Vale (30/11, 13h17)', u: 'https://www.mixvale.com.br/2026/11/30/ibovespa-hoje-supera-178-mil-pontos-com-efeito-luiz-carlos-trabuco-na-fazenda-e-foco-no-boletim-focus/' },
    portalagro: { n: 'Portal do Agronegócio (30/11, 11h05)', u: 'https://www.portaldoagronegocio.com.br/economia/mercado-financeiro/noticias/dolar-hoje-sobe-a-r-5-56-apos-cair-7-na-semana-e-ibovespa-supera-177-mil-pontos' },
    exame30: { n: 'Exame (fechamento 30/11, atualizado às 18h45)', u: 'https://exame.com/invest/mercados/ibovespa-hoje-30-11-2026/' },
    reporter: { n: 'O Repórter (fechamento 30/11, 18h41)', u: 'https://oreporter.com/economia/fechamento-dolar-ibovespa-30-novembro-2026' },
    exame01: { n: 'Exame (fechamento 01/12/2026)', u: 'https://exame.com/invest/mercados/ibovespa-hoje-01-12-2026/' },
    bora01: { n: 'Bora Investir/B3 (fechamento 01/12/2026)', u: 'https://borainvestir.b3.com.br/noticias/mercado/ibovespa-b3-recua-208-de-olho-em-medidas-fiscais-dolar-vai-a-r-558/' },
    rep01: { n: 'O Repórter (fechamento 01/12/2026)', u: 'https://oreporter.com/economia/dolar-sobe-ibovespa-cai-2-08-por-cento-1-dezembro-2026' },
    ptax02: { n: 'Piranot (PTAX BCB, 02/12/2026, 13h03)', u: 'https://www.piranot.com.br/2026/12/02/noticias/economia/dolar-ptax-fecha-em-r-55912-nesta-quarta-feira-02-12-2026-veja-a/' },
    ptax01: { n: 'Piranot (PTAX BCB, 01/12/2026)', u: 'https://www.piranot.com.br/2026/12/01/noticias/economia/dolar-ptax-fecha-em-r-55686-nesta-terca-feira-01-12-2026-veja-a/' },
    di01: { n: 'Brasil em Folhas (DIs, fechamento 01/12/2026)', u: 'https://brasilemfolhas.com.br/2026/12/juros-futuros-sobem-apos-seis-quedas-consecutivas/' },
    di01b: { n: 'O Povo (DIs, ajuste anterior de 30/11)', u: 'https://www.opovo.com.br/noticias/economia/2026/12/01/taxas-de-juros-rondam-estabilidade-com-dolar-em-baixa-e-taxa-de-treasuries-nas-maximas.html' },
    fii01: { n: 'FIIs.com.br (IFIX, 01/12/2026)', u: 'https://fiis.com.br/noticias/ifix-fechamento-011226-vrtm11-brcr11/' },
    fx01: { n: 'FXNX (fechamento diário 01/12/2026)', u: 'https://fxnx.com/en/analysis/archive/2026-12-01' },
    info02: { n: 'InfoMoney (ao vivo 02/12, DIs às 9h11, minério às 8h12)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-02122026/' },
    cnn02: { n: 'CNN Brasil (dólar às 9h13, 02/12/2026)', u: 'https://www.cnnbrasil.com.br/economia/money/mercado/mercado-financeiro-ibovespa-dolar-2-dezembro-2026/' },
    mb02: { n: 'Misto Brasil (fechamento 02/12/2026)', u: 'https://mistobrasil.com/2026/12/02/ibovespa-cai-089-com-queda-do-pib-e-dolar-fecha-a-r-558/' },
    di02: { n: 'InfoMoney/Reuters (DIs, fechamento 02/12/2026, 17h07)', u: 'https://www.infomoney.com.br/mercados/taxas-dos-dis-fecham-em-baixa-apos-pib-negativo-e-inicio-da-transicao-na-fazenda/' },
    bora02: { n: 'Bora Investir/B3 (fechamento 02/12/2026)', u: 'https://borainvestir.b3.com.br/noticias/mercado/ibovespa-b3-recua-115-com-queda-do-pib-no-terceiro-trimestre-dolar-fica-em-r-558/' },
    tm02: { n: 'TradeMap (fechamento 02/12/2026)', u: 'https://trademap.com.br/noticias/news-8671098' },
    fii02: { n: 'FIIs.com.br (IFIX, 02/12/2026)', u: 'https://fiis.com.br/noticias/ifix-fechamento-021226-rztr11-blmg11/' },
    ny02: { n: 'Diário do Grande ABC (bolsas de NY, 02/12/2026)', u: 'https://www.dgabc.com.br/Noticia/4372062/bolsas-de-ny-fecham-sem-coesao-pressionadas-por-tecnologia-berkshire-sobe' },
    exame02: { n: 'Exame (fechamento 02/12/2026)', u: 'https://exame.com/invest/mercados/ibovespa-hoje-02-12-2026/' },
    ptax03: { n: 'Piranot (PTAX BCB, 03/12/2026, 13h07)', u: 'https://www.piranot.com.br/2026/12/03/noticias/economia/dolar-ptax-fecha-em-r-56065-nesta-quinta-feira-03-12-2026-veja-a/' },
    sp03: { n: 'Diário de São Paulo (dólar e Ibovespa às 11h10, bitcoin, 03/12/2026)', u: 'https://spdiario.com.br/noticias/economia/dolar-sobe-e-ibovespa-recua-com-transicao-na-fazenda-e-alerta-sobre-ia-no-radar.html' },
    info03: { n: 'InfoMoney (ao vivo 03/12: dólar 9h04, DIs 9h11, Brent e minério 8h12)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-03122026/' },
    ny: { n: 'The Weekend Spread (16/11)', u: 'https://theweekendspread.substack.com/p/the-close-monday-november-16-2026' }
  },
  juros: {
    selic: { v: 13.75, nota: 'mantida pelo Copom em 4/11', s: 'copom' },
    cdiEst: { v: 13.65, nota: 'estimado: Selic − 0,10 p.p.' },
    ipcaMes: { v: 0.14, nota: 'outubro/2026', s: 'ipca' },
    ipca12: { v: 4.63, ant: 4.58, nota: 'acumulado em 12 meses', s: 'ipca' },
    ipcaAno: { v: 4.10, nota: 'acumulado em 2026', s: 'ipcaAno' }
  },
  focus: { s: 'focus', s2: 'focus2', data: 'divulgado em 30/11',
    linhas: [
      { k: 'IPCA', a26: 5.17, a26ant: 5.15, a27: 5.19, a27ant: 5.12, u: '%' },
      { k: 'Selic (fim do ano)', a26: 13.75, a26ant: 13.75, a27: 13.00, a27ant: 13.00, u: '%' },
      { k: 'Dólar (fim do ano)', a26: 5.60, a26ant: 5.55, a27: 5.50, a27ant: 5.50, u: 'R$' },
      { k: 'PIB', a26: 1.70, a26ant: 1.70, a27: 0.90, a27ant: 1.00, u: '%' }
    ] },
  di: { s: 'info03', fech: '03/12 (parcial às 9h11)', ant: 'leitura anterior das 7h52',
    v: [ ['jan/28', 13.640, 13.645], ['jan/29', 13.675, 13.655], ['jan/31', 13.975, 13.885], ['jan/33', 14.150, 14.050], ['jan/35', 14.200, 14.100] ] },
  tesouro: { s: 'tesouro', data: '17/11/2026 (manhã)',
    v: [
      ['Tesouro Selic 2031', 'Selic + 0,1083%', 20231.37, '01/03/2031'],
      ['Tesouro Prefixado 2029', '14,98%', 746.00, '01/01/2029'],
      ['Tesouro Prefixado 2032', '15,35%', 483.61, '01/01/2032'],
      ['Tesouro Prefixado c/ juros semestrais 2037', '15,29%', 783.20, '01/01/2037'],
      ['Tesouro IPCA+ 2032', 'IPCA + 7,78%', 3113.73, '15/08/2032'],
      ['Tesouro IPCA+ 2040', 'IPCA + 7,49%', 1779.85, '15/08/2040'],
      ['Tesouro IPCA+ 2050', 'IPCA + 7,49%', 868.84, '15/08/2050'],
      ['Tesouro IPCA+ c/ juros semestrais 2037', 'IPCA + 7,67%', 4241.89, '15/05/2037'],
      ['Tesouro IPCA+ c/ juros semestrais 2045', 'IPCA + 7,52%', 4095.98, '15/05/2045'],
      ['Tesouro IPCA+ c/ juros semestrais 2060', 'IPCA + 7,51%', 4006.61, '15/08/2060']
    ] },
  bolsa: {
    ibov: { v: 172625.31, d: -1.15, pts: -2005.87, ant: 174631.18, max: 174985.00, min: 172625.31, mes: -3.21, ano: 7.14, vol: 27.60, s: 'bora02', s2: 'tm02' },
    altas: { s: 'bora02', v: [['EMBJ3', 3.47], ['HAPV3', 2.24], ['VIVT3', 2.03], ['BPAC11', 1.11], ['CSMG3', 1.10]] },
    baixas: { s: 'bora02', v: [['MGLU3', -11.13], ['CSNA3', -8.14], ['TEND3', -7.39], ['RENT3', -6.93], ['VAMO3', -6.77]] }
  },
  fiis: {
    ifix: { v: 3617.73, d: 0.05, pts: 1.76, ant: 3615.97, abre: 3618.36, max: 3622.71, min: 3597.48, s52min: 3425.73, s52max: 3997.00, s: 'fii02' },
    altas: [['RZTR11', 4.43], ['BROF11', 3.13]],
    baixas: [['BLMG11', -4.72], ['BPML11', -3.76]]
  },
  cambio: {
    usd: { v: 5.607, d: 0.35, nota: 'parcial às 11h10 de 03/12 (fechamento de 02/12: R$ 5,5873)', s: 'sp03' },
    ptax: { v: 5.6065, nota: 'venda, boletim das 13h de 03/12 (divulgado às 13h07)', s: 'ptax03' },
    eurusd: { v: 1.08587, d: -0.23, s: 'fx01' },
    dxy: { v: 104.71, d: 0.27, s: 'exame01' },
    btc: { v: 50862, d: -13.0, s: 'sp03' }
  },
  global: {
    spx: { n: 'S&P 500', v: 7401.26, d: -0.04, s: 'ny02' },
    ndq: { n: 'Nasdaq', v: 24689.01, d: -0.45, s: 'ny02' },
    dji: { n: 'Dow Jones', v: 51257.32, d: 0.63, s: 'ny02' },
    vix: { n: 'VIX', v: 23.72, dp: 4.42, s: 'ny' },
    t10: { n: 'Treasury 10 anos', v: 5.076, bp: 2, s: 'di02' },
    t2: { n: 'Treasury 2 anos', v: 4.819, bp: -5, s: 'ny' }
  },
  commod: {
    brent: { n: 'Petróleo Brent', v: 93.87, d: -1.53, u: 'US$/barril, parcial às 8h12 de 03/12', s: 'info03' },
    wti: { n: 'Petróleo WTI', v: 86.99, d: 0.67, u: 'US$/barril, contrato janeiro, fechamento 02/12', s: 'exame02' },
    ouro: { n: 'Ouro', v: 3610.11, d: -0.43, u: 'US$/onça, fechamento diário de 01/12', s: 'fx01' },
    minerio: { n: 'Minério de ferro', v: 98.33, d: 0.61, u: 'US$/t em Dalian (655,00 iuanes), às 8h12 de 03/12', s: 'info03' }
  }
};
