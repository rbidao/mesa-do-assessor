/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-12-17',
  updatedAt: '17/12/2026 às 14:11',
  asOfLabel: 'Parcial de quinta-feira, 17/12/2026, por volta das 14h (Ibovespa e destaques por volta das 13h, dólar e índices de NY às 13h15, PTAX do dia, IFIX às 10h18, DIs às 9h22). Seguem de 16/12: volume, mês e ano do Ibovespa, abertura, mínima e destaques de FIIs e o Treasury de 2 anos',
  src: {
    ag17: { n: 'Agora São Paulo (Ibovespa, altas e baixas por volta das 13h de 17/12/2026; pontos calculados sobre o fechamento anterior)', u: 'https://agorasp.com/ibovespa-hoje-ao-vivo-bolsa-sobe-e-retoma-os-165-mil-pontos' },
    tb17: { n: 'Times Brasil (dólar, S&P 500, Nasdaq, Dow e mínima do Ibovespa, por volta das 13h15 de 17/12/2026)', u: 'https://timesbrasil.com.br/investimentos/acoes/ibovespa-dolar-apetite-por-risco-17-dezembro/' },
    ptax17: { n: 'Piranot (PTAX de venda, fechamento de 17/12/2026)', u: 'https://www.piranot.com.br/2026/12/17/noticias/economia/dolar-ptax-fecha-em-r-57256-nesta-quinta-feira-17-12-2026-veja-a/' },
    fs17: { n: 'FinScans (EUR/USD às 10h56 de Brasília, 17/12/2026)', u: 'https://finscans.com/news/2026/12/17/eurusd-rallies-to-10706-as-us-dollar-pulls-back-from-21' },
    yh17: { n: 'Yahoo Finance (VIX, Treasury 10 anos, bitcoin, ouro futuro e WTI por volta das 12h30 de Brasília, 17/12/2026)', u: 'https://finance.yahoo.com/markets/live/stock-market-today-thursday-december-17-dow-sp-500-nasdaq-lutnick-hearing-micron-earnings-on-deck-091548221.html' },
    tes17: { n: 'InvestNews (Tesouro Direto, 9h45 de 17/12/2026)', u: 'https://investnews.com.br/investimentos/tesouro-direto-taxas-rendimento-hoje-queda-longos-17122026/' },
    im17: { n: 'InfoMoney (IFIX às 10h18, DIs às 9h22, Brent e minério de ferro às 8h13 de 17/12/2026; taxa anterior dos DIs = taxa menos a variação publicada; pontos calculados sobre o fechamento anterior)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-17122026/' },
    dxy17: { n: 'TMGM (DXY, manhã europeia de 17/12/2026)', u: 'https://www.tmgm.com/en/analysis/market-news/article/united-states-dollar-index-corrects-to-near-10620-outlook-remains-firm-202612171135' },
    ib16f: { n: 'Estadão Conteúdo/DGABC (mês, ano e volume do Ibovespa, fechamento de 16/12/2026; pontos calculados sobre o fechamento anterior)', u: 'https://www.dgabc.com.br/Noticia/4374824/fechamento-do-mercado-financeiro' },
    ny16: { n: 'CEO Economy (Treasury de 2 anos, fechamento de 16/12/2026)', u: 'https://ceoeconomy.com/article/nyse-market-close-2026-12-16' },
    fii16b: { n: 'FIIs.com.br (IFIX, abertura, máxima, mínima e faixa de 52 semanas, 16/12/2026)', u: 'https://fiis.com.br/noticias/ifix-queda-recr11-despenca-16-12-2026/' },
    focus3: { n: 'Central do Varejo (Focus, 14/12/2026)', u: 'https://centraldovarejo.com.br/boletim-focus-mercado-preve-inflacao-de-520-em-2026-e-reduz-pib-de-2027/' },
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
  focus: { s: 'focus3', data: 'divulgado em 14/12',
    linhas: [
      { k: 'IPCA', a26: 5.20, a26ant: 5.18, a27: 5.32, a27ant: 5.32, u: '%' },
      { k: 'Selic (fim do ano)', a26: 13.75, a26ant: 13.75, a27: 13.00, a27ant: 13.00, u: '%' },
      { k: 'Dólar (fim do ano)', a26: 5.60, a26ant: 5.60, a27: 5.50, a27ant: 5.50, u: 'R$' },
      { k: 'PIB', a26: 1.70, a26ant: 1.70, a27: 0.70, a27ant: 0.71, u: '%' }
    ] },
  di: { s: 'im17', s2: 'im17', fech: 'parcial das 9h22 de 17/12', ant: 'ajuste de 16/12',
    v: [ ['jan/28', 13.600, 13.605], ['jan/29', 13.585, 13.610], ['jan/31', 13.850, 13.860], ['jan/33', 14.050, 14.050], ['jan/35', 14.125, 14.115] ] },
  tesouro: { s: 'tes17', s2: 'tes17', data: '17/12/2026 (9h45)',
    v: [
      ['Tesouro Selic 2031', 'Selic + 0,1078%', 20450.53, '01/03/2031'],
      ['Tesouro Prefixado 2029', '13,66%', 772.50, '01/01/2029'],
      ['Tesouro Prefixado 2032', '14,09%', 517.05, '01/01/2032'],
      ['Tesouro Prefixado c/ juros semestrais 2037', '14,25%', 834.68, '01/01/2037'],
      ['Tesouro IPCA+ 2032', 'IPCA + 7,50%', 3192.04, '15/08/2032'],
      ['Tesouro IPCA+ 2040', 'IPCA + 7,08%', 1893.46, '15/08/2040'],
      ['Tesouro IPCA+ 2050', 'IPCA + 7,09%', 957.94, '15/08/2050'],
      ['Tesouro IPCA+ c/ juros semestrais 2037', 'IPCA + 7,30%', 4399.54, '15/05/2037'],
      ['Tesouro IPCA+ c/ juros semestrais 2045', 'IPCA + 7,14%', 4298.43, '15/05/2045'],
      ['Tesouro IPCA+ c/ juros semestrais 2060', 'IPCA + 7,15%', 4228.91, '15/08/2060']
    ] },
  bolsa: {
    ibov: { v: 165764.03, d: 1.32, pts: 2154.03, ant: 163610.00, max: 165764, min: 163644, mes: -8.26, ano: 1.54, vol: 24.00, s: 'ag17', s2: 'ib16f' },
    altas: { s: 'ag17', v: [['MGLU3', 4.68], ['DIRR3', 3.33], ['NATU3', 3.26], ['UGPA3', 3.08], ['VAMO3', 3.05]] },
    baixas: { s: 'ag17', v: [['MBRF3', -1.99], ['SUZB3', -1.67], ['CSAN3', -1.55], ['ABEV3', -1.35], ['YDUQ3', -0.92]] }
  },
  fiis: {
    ifix: { v: 3466.92, d: 0.39, pts: 13.61, ant: 3453.31, abre: 3471.59, max: 3466.92, min: 3436.52, s52min: 3425.73, s52max: 3997.00, s: 'im17' },
    altas: [['BRCR11', 3.53]],
    baixas: [['RECR11', -17.41], ['XPLG11', -5.68]]
  },
  cambio: {
    usd: { v: 5.71, d: -0.80, nota: 'parcial por volta das 13h15 de 17/12', s: 'tb17' },
    ptax: { v: 5.7256, nota: 'venda, fechamento de 17/12', s: 'ptax17' },
    eurusd: { v: 1.0706, d: 0.36, s: 'fs17' },
    dxy: { v: 106.20, d: -0.33, s: 'dxy17' },
    btc: { v: 45251, d: 5.74, s: 'yh17' },
  },
  global: {
    spx: { n: 'S&P 500', v: 7147, d: 2.48, s: 'tb17' },
    ndq: { n: 'Nasdaq', v: 24220, d: 3.29, s: 'tb17' },
    dji: { n: 'Dow Jones', v: 48702, d: 1.64, s: 'tb17' },
    vix: { n: 'VIX', v: 21.23, dp: -10.69, s: 'yh17' },
    t10: { n: 'Treasury 10 anos', v: 4.971, bp: 8, s: 'yh17' },
    t2: { n: 'Treasury 2 anos', v: 4.710, bp: 4, s: 'ny16' }
  },
  commod: {
    brent: { n: 'Petróleo Brent', v: 87.48, d: 1.51, u: 'US$/barril, parcial das 8h13 de 17/12', s: 'im17' },
    wti: { n: 'Petróleo WTI', v: 80.27, d: 2.99, u: 'US$/barril, parcial das 12h30 de 17/12', s: 'yh17' },
    ouro: { n: 'Ouro', v: 3688.50, d: 1.37, u: 'US$/onça, futuro, parcial das 12h30 de 17/12', s: 'yh17' },
    minerio: { n: 'Minério de ferro', v: 93.42, d: -0.08, u: 'US$/t em Dalian, fechamento de 17/12', s: 'im17' }
  }
};
