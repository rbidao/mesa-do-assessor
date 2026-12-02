/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-12-02',
  updatedAt: '02/12/2026 às 18:20',
  asOfLabel: 'Fechamento de quarta-feira, 02/12/2026, para Ibovespa (173.069 pontos, valor arredondado pela fonte), dólar, DIs jan/28 e jan/35 e Treasury de 10 anos (16h40). Máxima, mínima, volume e listas de altas e baixas do Ibovespa ainda são de 01/12; DIs jan/29, jan/31 e jan/33 seguem com a leitura das 9h11 de 02/12. IFIX, Nova York, euro, DXY, bitcoin, commodities, Tesouro Direto (17/11), Focus (30/11), VIX e Treasury de 2 anos (16/11) seguem com data anterior.',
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
  di: { s: 'di02', fech: '02/12 (jan/28 e jan/35 no fechamento; demais, parcial às 9h11)', ant: 'ajuste anterior (jan/28 e jan/35) ou leitura anterior das 7h52 (demais)',
    v: [ ['jan/28', 13.605, 13.638], ['jan/29', 13.585, 13.605], ['jan/31', 13.850, 13.890], ['jan/33', 14.045, 14.085], ['jan/35', 14.075, 14.180] ] },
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
    ibov: { v: 173069, d: -0.89, pts: -1562.18, ant: 174631.18, max: 178968.67, min: 174616.41, mes: -2.96, ano: 7.41, vol: 31.50, s: 'mb02', s2: 'bora01' },
    altas: { s: 'bora01', v: [['BBAS3', 2.82], ['PRIO3', 1.49], ['BRAV3', 1.15], ['SANB11', 0.73], ['PETR3', 0.43]] },
    baixas: { s: 'bora01', v: [['RENT3', -9.38], ['VIVA3', -7.20], ['NATU3', -6.57], ['CEAB3', -6.11], ['AZZA3', -5.90]] }
  },
  fiis: {
    ifix: { v: 3615.97, d: -2.04, pts: -75.13, ant: 3691.10, abre: 3690.81, max: 3695.67, min: 3615.97, s52min: 3425.73, s52max: 3997.00, s: 'fii01' },
    altas: [['BLMG11', 3.71], ['CACR11', 2.52]],
    baixas: [['VRTM11', -13.09], ['BRCR11', -8.38]]
  },
  cambio: {
    usd: { v: 5.5873, d: 0.01, nota: 'fechamento de 02/12 (01/12: R$ 5,5865)', s: 'mb02' },
    ptax: { v: 5.5912, nota: 'venda, boletim das 13h de 02/12 (divulgado às 13h03)', s: 'ptax02' },
    eurusd: { v: 1.08587, d: -0.23, s: 'fx01' },
    dxy: { v: 104.71, d: 0.27, s: 'exame01' },
    btc: { v: 60451.70, d: 3.67, s: 'fx01' }
  },
  global: {
    spx: { n: 'S&P 500', v: 7404.20, d: 0.81, s: 'exame01' },
    ndq: { n: 'Nasdaq', v: 24800.05, d: 1.31, s: 'exame01' },
    dji: { n: 'Dow Jones', v: 50935.33, d: 0.22, s: 'exame01' },
    vix: { n: 'VIX', v: 23.72, dp: 4.42, s: 'ny' },
    t10: { n: 'Treasury 10 anos', v: 5.076, bp: 2, s: 'di02' },
    t2: { n: 'Treasury 2 anos', v: 4.819, bp: -5, s: 'ny' }
  },
  commod: {
    brent: { n: 'Petróleo Brent', v: 94.79, d: 4.81, u: 'US$/barril, contrato fevereiro, fechamento 01/12', s: 'exame01' },
    wti: { n: 'Petróleo WTI', v: 86.41, d: 4.87, u: 'US$/barril, contrato janeiro, fechamento 01/12', s: 'exame01' },
    ouro: { n: 'Ouro', v: 3610.11, d: -0.43, u: 'US$/onça, fechamento diário de 01/12', s: 'fx01' },
    minerio: { n: 'Minério de ferro', v: 98.07, d: 1.71, u: 'US$/t em Dalian (653,50 iuanes), às 8h12 de 02/12', s: 'info02' }
  }
};
