/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-12-17',
  updatedAt: '17/12/2026 às 11:06',
  asOfLabel: 'Parcial de quinta-feira, 17/12/2026, pela manhã (Ibovespa às 10h37, IFIX às 10h18, altas e baixas às 10h22 com só 3 de cada lado, dólar por volta das 10h, DIs às 9h22). Seguem de 16/12: mínima, volume, mês e ano do Ibovespa, abertura, mínima e destaques de FIIs, PTAX, euro, Tesouro Direto e Nova York (índices, VIX e Treasuries)',
  src: {
    im17: { n: 'InfoMoney (Ibovespa às 10h37, IFIX às 10h18, DIs às 9h22, Brent, WTI e minério de ferro às 8h13 de 17/12/2026; taxa anterior dos DIs = taxa menos a variação publicada; pontos calculados sobre o fechamento anterior)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-17122026/' },
    tm17: { n: 'TradeMap (altas e baixas do Ibovespa por volta das 10h22 de 17/12/2026)', u: 'https://trademap.com.br/noticias/news-8723725' },
    usd17: { n: 'aRede (dólar comercial entre 10h05 e 10h10 de 17/12/2026)', u: 'https://arede.info/cotidiano/700067/dolar-cai-para-r-572-e-ibovespa-supera-os-165-mil-pontos-nesta-quinta' },
    dxy17: { n: 'TMGM (DXY, manhã europeia de 17/12/2026)', u: 'https://www.tmgm.com/en/analysis/market-news/article/united-states-dollar-index-corrects-to-near-10620-outlook-remains-firm-202612171135' },
    btc17: { n: 'Invezz (bitcoin às 12h46 de Londres, 9h46 de Brasília, 17/12/2026)', u: 'https://invezz.com/pt/noticias/2026/12/17/bitcoin-hoje-se-recupera-e-atinge-maxima-desde-terca-apesar-de-saidas-de-etfs' },
    ouro17: { n: 'Investing.com (ouro futuro, parcial da sessão europeia de 17/12/2026)', u: 'https://pt.investing.com/news/commodities-news/futuros-do-ouro-em-alta-durante-a-sessao-europeia-1073229' },
    ib16f: { n: 'Estadão Conteúdo/DGABC (Ibovespa, máxima, mínima, mês, ano e volume, fechamento de 16/12/2026; pontos calculados sobre o fechamento anterior)', u: 'https://www.dgabc.com.br/Noticia/4374824/fechamento-do-mercado-financeiro' },
    ptax16: { n: 'Piranot (PTAX de venda, fechamento de 16/12/2026)', u: 'https://www.piranot.com.br/2026/12/16/noticias/economia/dolar-ptax-fecha-em-r-57691-nesta-quarta-feira-16-12-2026-veja-a/' },
    st16: { n: 'Strategitz (DXY e EUR/USD, fechamento de 16/12/2026)', u: 'https://strategitz.substack.com/p/global-markets-close-121626-chips' },
    ny16: { n: 'CEO Economy (S&P 500, Nasdaq, Dow, VIX e Treasuries de 10 e 2 anos, fechamento de 16/12/2026)', u: 'https://ceoeconomy.com/article/nyse-market-close-2026-12-16' },
    tes16: { n: 'InvestNews (Tesouro Direto, 9h43 de 16/12/2026)', u: 'https://investnews.com.br/investimentos/tesouro-direto-taxas-rendimento-hoje-alta-renda-longo-16122026/' },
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
  tesouro: { s: 'tes16', s2: 'tes16', data: '16/12/2026 (9h43)',
    v: [
      ['Tesouro Selic 2031', 'Selic + 0,1085%', 20439.45, '01/03/2031'],
      ['Tesouro Prefixado 2029', '13,71%', 771.42, '01/01/2029'],
      ['Tesouro Prefixado 2032', '14,17%', 514.97, '01/01/2032'],
      ['Tesouro Prefixado c/ juros semestrais 2037', '14,32%', 831.29, '01/01/2037'],
      ['Tesouro IPCA+ 2032', 'IPCA + 7,56%', 3180.32, '15/08/2032'],
      ['Tesouro IPCA+ 2040', 'IPCA + 7,19%', 1866.26, '15/08/2040'],
      ['Tesouro IPCA+ 2050', 'IPCA + 7,22%', 930.52, '15/08/2050'],
      ['Tesouro IPCA+ c/ juros semestrais 2037', 'IPCA + 7,39%', 4368.99, '15/05/2037'],
      ['Tesouro IPCA+ c/ juros semestrais 2045', 'IPCA + 7,20%', 4270.11, '15/05/2045'],
      ['Tesouro IPCA+ c/ juros semestrais 2060', 'IPCA + 7,23%', 4185.03, '15/08/2060']
    ] },
  bolsa: {
    ibov: { v: 165623.19, d: 1.23, pts: 2013.19, ant: 163610.00, max: 165623, min: 162382, mes: -8.26, ano: 1.54, vol: 24.00, s: 'im17', s2: 'ib16f' },
    altas: { s: 'tm17', v: [['DIRR3', 5.67], ['HAPV3', 4.66], ['CSNA3', 3.75]] },
    baixas: { s: 'tm17', v: [['SUZB3', -0.63], ['CSAN3', -0.62], ['BEEF3', -0.50]] }
  },
  fiis: {
    ifix: { v: 3466.92, d: 0.39, pts: 13.61, ant: 3453.31, abre: 3471.59, max: 3466.92, min: 3436.52, s52min: 3425.73, s52max: 3997.00, s: 'im17' },
    altas: [['BRCR11', 3.53]],
    baixas: [['RECR11', -17.41], ['XPLG11', -5.68]]
  },
  cambio: {
    usd: { v: 5.722, d: -0.94, nota: 'parcial por volta das 10h de 17/12', s: 'usd17' },
    ptax: { v: 5.7691, nota: 'venda, fechamento de 16/12', s: 'ptax16' },
    eurusd: { v: 1.0670, d: -0.96, s: 'st16' },
    dxy: { v: 106.20, d: -0.33, s: 'dxy17' },
    btc: { v: 45623, d: 3.60, s: 'btc17' },
  },
  global: {
    spx: { n: 'S&P 500', v: 6974, d: 1.17, s: 'ny16' },
    ndq: { n: 'Nasdaq', v: 23449, d: 1.48, s: 'ny16' },
    dji: { n: 'Dow Jones', v: 47916, d: 0.43, s: 'ny16' },
    vix: { n: 'VIX', v: 23.77, dp: -6.42, s: 'ny16' },
    t10: { n: 'Treasury 10 anos', v: 4.900, bp: 6, s: 'ny16' },
    t2: { n: 'Treasury 2 anos', v: 4.710, bp: 4, s: 'ny16' }
  },
  commod: {
    brent: { n: 'Petróleo Brent', v: 87.48, d: 1.51, u: 'US$/barril, parcial das 8h13 de 17/12', s: 'im17' },
    wti: { n: 'Petróleo WTI', v: 79.79, d: 1.85, u: 'US$/barril, parcial das 8h13 de 17/12', s: 'im17' },
    ouro: { n: 'Ouro', v: 3703.67, d: 1.78, u: 'US$/onça, futuro, parcial da manhã de 17/12', s: 'ouro17' },
    minerio: { n: 'Minério de ferro', v: 93.42, d: -0.08, u: 'US$/t em Dalian, fechamento de 17/12', s: 'im17' }
  }
};
