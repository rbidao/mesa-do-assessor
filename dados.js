/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-12-21',
  updatedAt: '21/12/2026 às 11:08',
  asOfLabel: 'Parcial de segunda-feira, 21/12/2026, por volta das 11h (Ibovespa das 10h26, DIs das 9h25, dólar das 9h04). Seguem com data de 18/12: máxima, mínima, volume, mês, ano, altas e baixas do Ibovespa, IFIX e FIIs, PTAX, bolsas e Treasuries de Nova York',
  src: {
    exame: { n: 'InfoMoney (ao vivo 21/12/2026: DIs às 9h25, DXY às 9h39, petróleo e minério às 8h12)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-21122026/' },
    canal: { n: 'SpaceMoney (Ibovespa: maiores altas e baixas, fechamento de 18/12/2026)', u: 'https://www.spacemoney.com.br/investimentos/acoes/ibovespa-hoje-fechamento-18-12-2026' },
    ibov: { n: 'TradeMap (Ibovespa às 10h26 de 21/12/2026)', u: 'https://trademap.com.br/noticias/news-8734721' },
    dg18: { n: 'Estadão Conteúdo/DGABC (Ibovespa: máxima, mínima, volume, mês e ano; PTAX; 18/12/2026)', u: 'https://www.dgabc.com.br/Noticia/4375315/fechamento-do-mercado-financeiro' },
    ptax: { n: 'Estadão Conteúdo/DGABC (PTAX de venda, 18/12/2026)', u: 'https://www.dgabc.com.br/Noticia/4375315/fechamento-do-mercado-financeiro' },
    usd: { n: 'IstoÉ Dinheiro (dólar comercial às 9h04 de 21/12/2026)', u: 'https://istoedinheiro.com.br/dolar-hoje-21-12-2026-ipca-15-pce' },
    eur: { n: 'Matrix News (EUR/USD, manhã de 21/12/2026)', u: 'https://web.matrixnews.in/news/je32jcgnc2wh4/euro-trades-at-1-0682-as-it-starts-the-week-little-changed' },
    btc: { n: 'BitNotícias (bitcoin às 7h30 de 21/12/2026)', u: 'https://bitnoticias.com.br/noticias/preco-do-bitcoin-hoje-21-de-dezembro-de-2026/' },
    ouro: { n: 'Yahoo Finance (ouro à vista às 8h de Brasília, 21/12/2026)', u: 'https://finance.yahoo.com/markets/commodities/articles/gold-price-today-december-21-111002601.html' },
    ny: { n: 'The Closing Print (S&P 500, Nasdaq, Dow, VIX e Treasury de 2 anos, 18/12/2026)', u: 'https://www.theclosingprint.net/2026/12/post-market-summary-2026-12-18/' },
    t10: { n: 'The Company Chronicle (Treasury de 10 anos, 18/12/2026)', u: 'https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026' },
    fii: { n: 'Suno (IFIX e maiores altas e baixas de FIIs, fechamento de 18/12/2026)', u: 'https://www.suno.com.br/noticias/ifix-fecha-semana-queda-apos-alta/' },
    fii2: { n: 'FIIs.com.br (mínima de 52 semanas do IFIX, 17/12/2026)', u: 'https://fiis.com.br/noticias/ifix-minima-52-semanas-recr11-perde-28/' },
    tesouro: { n: 'InvestNews (Tesouro Direto, 9h59 de 21/12/2026)', u: 'https://investnews.com.br/investimentos/tesouro-direto-taxas-rendimento-hoje-alta-prefixados-ipca-21122026/' },
    focus: { n: 'Exame (Boletim Focus de 21/12/2026)', u: 'https://exame.com/economia/focus-dolar-568-dezembro-2026/' },
    copom: { n: 'Suno (Copom, 09/12/2026)', u: 'https://www.suno.com.br/noticias/copom-mantem-selic-dezembro-2026/' },
    ipca: { n: 'IBGE (IPCA de novembro/2026)', u: 'https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/49019-ipca-fica-em-0-36-em-novembro' },
    ipcaAno: { n: 'IBGE (IPCA acumulado no ano até novembro/2026)', u: 'https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/49019-ipca-fica-em-0-36-em-novembro' },
  },
  juros: {
    selic: { v: 13.75, nota: 'mantida pelo Copom em 9/12', s: 'copom' },
    cdiEst: { v: 13.65, nota: 'estimado: Selic − 0,10 p.p.' },
    ipcaMes: { v: 0.36, nota: 'novembro/2026', s: 'ipca' },
    ipca12: { v: 4.82, ant: 4.63, nota: 'acumulado em 12 meses até novembro', s: 'ipca' },
    ipcaAno: { v: 4.47, nota: 'acumulado em 2026', s: 'ipcaAno' }
  },
  focus: { s: 'focus', data: 'divulgado em 21/12',
    linhas: [
      { k: 'IPCA', a26: 5.20, a26ant: 5.20, a27: 5.38, a27ant: 5.32, u: '%' },
      { k: 'Selic (fim do ano)', a26: 13.75, a26ant: 13.75, a27: 12.75, a27ant: 13.00, u: '%' },
      { k: 'Dólar (fim do ano)', a26: 5.68, a26ant: 5.60, a27: 5.55, a27ant: 5.50, u: 'R$' },
      { k: 'PIB', a26: 1.69, a26ant: 1.70, a27: 0.60, a27ant: 0.70, u: '%' }
    ] },
  di: { s: 'exame', s2: 'exame', fech: '21/12, parcial das 9h25', ant: 'fechamento de 18/12',
    v: [ ['jan/28', 13.595, 13.590], ['jan/29', 13.525, 13.515], ['jan/31', 13.755, 13.735], ['jan/33', 13.915, 13.915], ['jan/35', 13.965, 13.965] ] },
  tesouro: { s: 'tesouro', s2: 'tesouro', data: '21/12/2026 (9h59)',
    v: [
      ['Tesouro Selic 2031', 'Selic + 0,1068%', 20472.31, '01/03/2031'],
      ['Tesouro Prefixado 2029', '13,59%', 774.24, '01/01/2029'],
      ['Tesouro Prefixado 2032', '13,98%', 520.09, '01/01/2032'],
      ['Tesouro Prefixado c/ juros semestrais 2037', '14,10%', 841.93, '01/01/2037'],
      ['Tesouro IPCA+ 2032', 'IPCA + 7,47%', 3202.08, '15/08/2032'],
      ['Tesouro IPCA+ 2040', 'IPCA + 7,20%', 1867.78, '15/08/2040'],
      ['Tesouro IPCA+ 2050', 'IPCA + 7,18%', 940.67, '15/08/2050'],
      ['Tesouro IPCA+ c/ juros semestrais 2037', 'IPCA + 7,34%', 4393.84, '15/05/2037'],
      ['Tesouro IPCA+ c/ juros semestrais 2045', 'IPCA + 7,22%', 4270.36, '15/05/2045'],
      ['Tesouro IPCA+ c/ juros semestrais 2060', 'IPCA + 7,22%', 4198.94, '15/08/2060']
    ] },
  bolsa: {
    ibov: { v: 166882, d: 1.10, pts: 1820.59, ant: 165061.41, max: 165255, min: 163722, mes: -7.45, ano: 2.44, vol: 27.00, s: 'ibov', s2: 'dg18' },
    altas: { s: 'canal', v: [['ASAI3', 6.14], ['NATU3', 4.19], ['CSNA3', 3.36], ['LREN3', 2.29], ['CSAN3', 1.90]] },
    baixas: { s: 'canal', v: [['TEND3', -7.39], ['MRVE3', -6.84], ['CSMG3', -4.93], ['RADL3', -3.33], ['VBBR3', -3.24]] }
  },
  fiis: {
    ifix: { v: 3468.77, d: 1.27, pts: 43.35, ant: 3425.42, abre: null, max: 3489.59, min: 3419.89, s52min: 3417.11, s52max: 3997.00, s: 'fii' },
    altas: [['RECR11', 11.92], ['VGIR11', 5.71]],
    baixas: [['VGRI11', -3.53], ['CACR11', -2.73]]
  },
  cambio: {
    usd: { v: 5.675, d: 0.31, nota: 'parcial das 9h04 de 21/12', s: 'usd' },
    ptax: { v: 5.6807, nota: 'venda, fechamento de 18/12', s: 'ptax' },
    eurusd: { v: 1.0682, d: 0.14, s: 'eur' },
    dxy: { v: 106.12, d: -0.17, s: 'exame' },
    btc: { v: 45201, d: -2.50, s: 'btc' },
  },
  global: {
    spx: { n: 'S&P 500', v: 7301.33, d: 1.45, s: 'ny' },
    ndq: { n: 'Nasdaq', v: 24888.18, d: 1.92, s: 'ny' },
    dji: { n: 'Dow Jones', v: 49574.63, d: 1.23, s: 'ny' },
    vix: { n: 'VIX', v: 17.39, dp: -2.99, s: 'ny' },
    t10: { n: 'Treasury 10 anos', v: 4.98, bp: -1, s: 't10' },
    t2: { n: 'Treasury 2 anos', v: 4.81, bp: 0, s: 'ny' }
  },
  commod: {
    brent: { n: 'Petróleo Brent', v: 90.18, d: 0.18, u: 'US$/barril, parcial das 8h12 de 21/12', s: 'exame' },
    wti: { n: 'Petróleo WTI', v: 81.63, d: 0.47, u: 'US$/barril, parcial das 8h12 de 21/12', s: 'exame' },
    ouro: { n: 'Ouro', v: 3643.84, d: -0.81, u: 'US$/onça, parcial das 8h de 21/12', s: 'ouro' },
    minerio: { n: 'Minério de ferro', v: 91.64, d: -1.68, u: 'US$/t em Dalian, 21/12 (leitura das 8h12)', s: 'exame' }
  }
};
