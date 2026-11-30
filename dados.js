/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-11-30',
  updatedAt: '30/11/2026 às 11:06',
  asOfLabel: 'Parcial de segunda-feira, 30/11/2026, por volta das 11h: dólar (cerca de 10h20), DIs (9h29), Brent, WTI, minério (8h11) e DXY (9h17) em parcial, e Focus de 30/11. Ibovespa, maiores altas e baixas e IFIX seguem com o fechamento de 27/11 (sem cotação parcial confiável do índice); S&P 500, Nasdaq e Dow Jones com o fechamento de NY de 27/11; VIX, Treasuries, ouro, euro, bitcoin, PTAX e Tesouro Direto seguem com dados de 16 e 17/11, e as listas de FIIs não foram atualizadas',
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
  di: { s: 'infomoney30', fech: '30/11 às 9h29, parcial', ant: 'fechamento anterior (27/11)',
    v: [ ['jan/28', 13.650, 13.700], ['jan/29', 13.615, 13.705], ['jan/31', 13.820, 13.930], ['jan/33', 14.015, 14.110], ['jan/35', 14.080, 14.170] ] },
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
    ibov: { v: 176573, d: -0.13, pts: -226.49, ant: 176799.84, max: 183625.66, min: 175898.80, mes: 5.15, ano: 9.59, vol: 55.1, s: 'exame', s2: 'canal' },
    altas: { s: 'canal', v: [['TEND3', 13.02], ['MRVE3', 11.07], ['HAPV3', 10.00], ['MGLU3', 9.74], ['VIVA3', 7.68]] },
    baixas: { s: 'canal', v: [['NATU3', -6.54], ['SUZB3', -5.27], ['TIMS3', -4.48], ['EMBJ3', -3.88], ['USIM5', -3.69]] }
  },
  fiis: {
    ifix: { v: 3664.06, d: 2.38, pts: 85.08, ant: 3578.98, abre: 3581.43, max: 3670.18, min: 3581.22, s52min: 3467.64, s52max: 3997.00, s: 'fii', s2: 'fii2' },
    altas: [],
    baixas: []
  },
  cambio: {
    usd: { v: 5.56, d: 0.86, nota: 'parcial de 30/11 por volta das 10h20 (Metrópoles); às 9h32 estava em R$ 5,526 (InfoMoney). Fechamento de 27/11: R$ 5,515. PTAX de venda segue a de 17/11 (boletim das 13h07)', s: 'metro' },
    ptax: { v: 5.7851, nota: 'venda, boletim de fechamento de 17/11 (13h07)', s: 'ptax' },
    eurusd: { v: 1.10093, d: -0.1, s: 'ny' },
    dxy: { v: 104.26, d: 0.24, s: 'infomoney30' },
    btc: { v: 64879, d: -0.67, s: 'ny' }
  },
  global: {
    spx: { n: 'S&P 500', v: 7297.49, d: 1.60, s: 'nyf' },
    ndq: { n: 'Nasdaq', v: 24129.50, d: 2.31, s: 'nyf' },
    dji: { n: 'Dow Jones', v: 50775.35, d: 1.18, s: 'nyf' },
    vix: { n: 'VIX', v: 23.72, dp: 4.42, s: 'ny' },
    t10: { n: 'Treasury 10 anos', v: 5.115, bp: -4, s: 'ny' },
    t2: { n: 'Treasury 2 anos', v: 4.819, bp: -5, s: 'ny' }
  },
  commod: {
    brent: { n: 'Petróleo Brent', v: 96.06, d: 0.65, u: 'US$/barril', s: 'infomoney30' },
    wti: { n: 'Petróleo WTI', v: 83.79, d: 0.85, u: 'US$/barril', s: 'infomoney30' },
    ouro: { n: 'Ouro', v: 3851.80, d: -0.89, u: 'US$/onça', s: 'ny' },
    minerio: { n: 'Minério de ferro', v: 99.86, d: 1.53, u: 'US$/t em Dalian (665,50 iuanes), às 8h11 de 30/11', s: 'infomoney30' }
  }
};
