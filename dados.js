/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-12-14',
  updatedAt: '14/12/2026 às 14:11',
  asOfLabel: 'Parcial de segunda-feira, 14/12/2026: Ibovespa e dólar por volta das 11h30, Nova York por volta do meio-dia, PTAX de fechamento; IFIX, DIs e Tesouro são do início da manhã. Seguem de 11/12: máxima, mínima, volume, mês e ano do Ibovespa, máxima do IFIX e destaques de FIIs',
  src: {
    exame: { n: 'BPMoney (Ibovespa e dólar comercial por volta das 11h30 de 14/12/2026)', u: 'https://bpmoney.com.br/economia/dolar-sobe-ibovespa-cai-g20-pacote-fiscal/' },
    canal: { n: 'TradeMap (altas e baixas do Ibovespa às 10h19 de 14/12). Máxima, mínima, volume, mês e ano: Canal Rural, fechamento de 11/12', u: 'https://trademap.com.br/noticias/news-8708485' },
    ny: { n: 'Around Prague (Nova York e VIX, manhã de 14/12) e Yahoo Finance (Treasuries, manhã de 14/12). Outros: nx1 (DXY 10h40), Invezz (Brent e WTI 10h59), Euronews (EUR/USD), Revista Fórum (bitcoin 10h13), InfoMoney (minério), Investing.com (ouro)', u: 'https://aroundprague.cz/en/news/us/stock-market-today-dow-edges-up-91-points-nasdaq-gains-1-as-oracle-rallies' },
    ptax: { n: 'Piranot (PTAX de venda, fechamento de 14/12/2026)', u: 'https://www.piranot.com.br/2026/12/14/noticias/economia/dolar-ptax-fecha-em-r-57686-nesta-segunda-feira-14-12-2026-veja-a/' },
    di14: { n: 'InfoMoney (DIs às 9h32 de 14/12/2026; anterior = taxa menos a variação publicada)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-14122026/' },
    dxy14: { n: 'InfoMoney (minério de ferro, 14/12/2026)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-14122026/' },
    eur14: { n: 'Euronews (EUR/USD antes da abertura europeia, 14/12/2026)', u: 'https://www.euronews.com/2026/12/14/european-stocks-edge-higher-as-oil-rebounds-from-four-month-lows' },
    btc14: { n: 'Revista Fórum (bitcoin às 10h13, variação em 24h, 14/12/2026)', u: 'https://revistaforum.com.br/economia/bitcoin-hoje-manha-14-12-2026' },
    ouro14: { n: 'Investing.com (ouro, contrato fevereiro na Comex, 14/12/2026)', u: 'https://pt.investing.com/news/commodities-news/futuros-do-ouro-em-baixa-durante-a-sessao-europeia-1072875' },
    ust14: { n: 'Yahoo Finance (Treasuries, manhã de 14/12/2026)', u: 'https://finance.yahoo.com/economy/policy/articles/u-two-10-yield-spread-095000016.html' },
    nx14: { n: 'nx1 (DXY às 10h40 de 14/12/2026)', u: 'https://nx1.com.br/2026/12/14/dolar-sobe-a-r-577-com-g20-no-radar-e-ibovespa-recua/' },
    oil14: { n: 'Invezz (Brent e WTI às 10h59 de Brasília, 14/12/2026)', u: 'https://invezz.com/news/2026/12/14/oil-price-today-opec-cuts-2026-demand-growth-saudi-output-falls/' },
    focus: { n: 'Central do Varejo (Focus, 14/12/2026)', u: 'https://centraldovarejo.com.br/boletim-focus-mercado-preve-inflacao-de-520-em-2026-e-reduz-pib-de-2027/' },
    focus2: { n: 'Central do Varejo (Focus, 14/12/2026)', u: 'https://centraldovarejo.com.br/boletim-focus-mercado-preve-inflacao-de-520-em-2026-e-reduz-pib-de-2027/' },
    focus3: { n: 'Central do Varejo (Focus, 14/12/2026)', u: 'https://centraldovarejo.com.br/boletim-focus-mercado-preve-inflacao-de-520-em-2026-e-reduz-pib-de-2027/' },
    copom: { n: 'Suno (Copom, 09/12/2026)', u: 'https://www.suno.com.br/noticias/copom-mantem-selic-dezembro-2026/' },
    ipca: { n: 'IBGE (IPCA de novembro/2026)', u: 'https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/49019-ipca-fica-em-0-36-em-novembro' },
    ipcaAno: { n: 'IBGE (IPCA acumulado no ano até novembro/2026)', u: 'https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/49019-ipca-fica-em-0-36-em-novembro' },
    tesouro: { n: 'InvestNews (Tesouro Direto, 9h56 de 14/12/2026)', u: 'https://investnews.com.br/investimentos/tesouro-direto-taxas-rendimento-hoje-pacote-fiscal-14122026/' },
    fii: { n: 'BPMoney (IFIX e mínima às 10h19 de 14/12/2026)', u: 'https://bpmoney.com.br/noticias/ibovespa-cai-com-vale-e-alta-das-projecoes-de-inflacao-dolar-sobe-a-r-577/' },
    fii2: { n: 'FIIs.com.br (destaques, máxima e abertura de 11/12). Faixa de 52 semanas: Status Invest, 25/11', u: 'https://fiis.com.br/noticias/ifix-queda-segunda-semana-consecutiva-dezembro-2026/' },
  },
  juros: {
    selic: { v: 13.75, nota: 'mantida pelo Copom em 9/12', s: 'copom' },
    cdiEst: { v: 13.65, nota: 'estimado: Selic − 0,10 p.p.' },
    ipcaMes: { v: 0.36, nota: 'novembro/2026', s: 'ipca' },
    ipca12: { v: 4.82, ant: 4.63, nota: 'acumulado em 12 meses até novembro', s: 'ipca' },
    ipcaAno: { v: 4.47, nota: 'acumulado em 2026', s: 'ipcaAno' }
  },
  focus: { s: 'focus3', data: 'divulgado em 14/12',
    linhas: [
      { k: 'IPCA', a26: 5.20, a26ant: 5.18, a27: 5.32, a27ant: 5.32, u: '%' },
      { k: 'Selic (fim do ano)', a26: 13.75, a26ant: 13.75, a27: 13.00, a27ant: 13.00, u: '%' },
      { k: 'Dólar (fim do ano)', a26: 5.60, a26ant: 5.60, a27: 5.50, a27ant: 5.50, u: 'R$' },
      { k: 'PIB', a26: 1.70, a26ant: 1.70, a27: 0.70, a27ant: 0.71, u: '%' }
    ] },
  di: { s: 'di14', s2: 'di14', fech: '14/12, parcial das 9h32', ant: 'fechamento de 11/12',
    v: [ ['jan/28', 13.720, 13.680], ['jan/29', 13.780, 13.720], ['jan/31', 14.090, 14.030], ['jan/33', 14.280, 14.225], ['jan/35', 14.340, 14.280] ] },
  tesouro: { s: 'tesouro', data: '14/12/2026 (9h56)',
    v: [
      ['Tesouro Selic 2031', 'Selic + 0,1096%', 20417.59, '01/03/2031'],
      ['Tesouro Prefixado 2029', '13,83%', 768.99, '01/01/2029'],
      ['Tesouro Prefixado 2032', '14,32%', 511.05, '01/01/2032'],
      ['Tesouro Prefixado c/ juros semestrais 2037', '14,44%', 825.39, '01/01/2037'],
      ['Tesouro IPCA+ 2032', 'IPCA + 7,54%', 3180.22, '15/08/2032'],
      ['Tesouro IPCA+ 2040', 'IPCA + 7,16%', 1871.41, '15/08/2040'],
      ['Tesouro IPCA+ 2050', 'IPCA + 7,15%', 943.93, '15/08/2050'],
      ['Tesouro IPCA+ c/ juros semestrais 2037', 'IPCA + 7,35%', 4376.85, '15/05/2037'],
      ['Tesouro IPCA+ c/ juros semestrais 2045', 'IPCA + 7,19%', 4269.94, '15/05/2045'],
      ['Tesouro IPCA+ c/ juros semestrais 2060', 'IPCA + 7,20%', 4196.15, '15/08/2060']
    ] },
  bolsa: {
    ibov: { v: 164075.00, d: -0.67, pts: -1099.38, ant: 165174.38, max: 166709, min: 164996, mes: -7.39, ano: 2.51, vol: 18.00, s: 'exame', s2: 'canal' },
    altas: { s: 'canal', v: [['PSSA3', 1.58], ['COGN3', 1.18], ['MBRF3', 0.78]] },
    baixas: { s: 'canal', v: [['CSNA3', -2.83], ['CSAN3', -2.54], ['VALE3', -2.03]] }
  },
  fiis: {
    ifix: { v: 3499.68, d: -0.20, pts: -6.88, ant: 3506.56, abre: 3544.37, max: 3543.82, min: 3499.68, s52min: 3425.73, s52max: 3997.00, s: 'fii' },
    altas: [['CACR11', 6.42], ['JSCR11', 2.81]],
    baixas: [['ARRI11', -4.90], ['VGIR11', -4.70]]
  },
  cambio: {
    usd: { v: 5.7744, d: 0.42, nota: 'parcial por volta das 11h30 de 14/12', s: 'exame' },
    ptax: { v: 5.7686, nota: 'venda, fechamento de 14/12', s: 'ptax' },
    eurusd: { v: 1.0766, d: -0.13, s: 'eur14' },
    dxy: { v: 105.82, d: 0.29, s: 'nx14' },
    btc: { v: 46763, d: -2.04, s: 'btc14' },
  },
  global: {
    spx: { n: 'S&P 500', v: 7110.70, d: 0.63, s: 'ny' },
    ndq: { n: 'Nasdaq', v: 23830.94, d: 1.03, s: 'ny' },
    dji: { n: 'Dow Jones', v: 49085.04, d: 0.19, s: 'ny' },
    vix: { n: 'VIX', v: 22.51, dp: -3.18, s: 'ny' },
    t10: { n: 'Treasury 10 anos', v: 4.874, bp: -1, s: 'ust14' },
    t2: { n: 'Treasury 2 anos', v: 4.753, bp: 1, s: 'ust14' }
  },
  commod: {
    brent: { n: 'Petróleo Brent', v: 85.47, d: 0.80, u: 'US$/barril, 10h59 de 14/12', s: 'oil14' },
    wti: { n: 'Petróleo WTI', v: 77.83, d: 0.80, u: 'US$/barril, 10h59 de 14/12', s: 'oil14' },
    ouro: { n: 'Ouro', v: 3723.25, d: -0.55, u: 'US$/onça, futuro na Comex, manhã de 14/12', s: 'ouro14' },
    minerio: { n: 'Minério de ferro', v: 92.68, d: -3.05, u: 'US$/t em Dalian, fechamento de 14/12', s: 'dxy14' }
  }
};
