/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-12-16',
  updatedAt: '17/12/2026 às 08:06',
  asOfLabel: 'Fechamento de quarta-feira, 16/12/2026 (antes da abertura de 17/12). Seguem com dados anteriores ou parciais: DI jan/33 e Tesouro Direto (manhã de 16/12), bitcoin (18h de 16/12) e, nos FIIs, só há os 3 destaques publicados',
  src: {
    ib16f: { n: 'Estadão Conteúdo/DGABC (Ibovespa, máxima, mínima, mês, ano e volume, fechamento de 16/12/2026; pontos calculados sobre o fechamento anterior)', u: 'https://www.dgabc.com.br/Noticia/4374824/fechamento-do-mercado-financeiro' },
    ibl16: { n: 'SpaceMoney (altas e baixas do Ibovespa e fechamento anterior, 16/12/2026)', u: 'https://www.spacemoney.com.br/investimentos/acoes/ibovespa-hoje-fechamento-16-12-2026' },
    usd16f: { n: 'Estadão Conteúdo/DGABC (dólar comercial, fechamento de 16/12/2026)', u: 'https://www.dgabc.com.br/Noticia/4374824/fechamento-do-mercado-financeiro' },
    ptax16: { n: 'Piranot (PTAX de venda, fechamento de 16/12/2026)', u: 'https://www.piranot.com.br/2026/12/16/noticias/economia/dolar-ptax-fecha-em-r-57691-nesta-quarta-feira-16-12-2026-veja-a/' },
    st16: { n: 'Strategitz (DXY e EUR/USD, fechamento de 16/12/2026)', u: 'https://strategitz.substack.com/p/global-markets-close-121626-chips' },
    btc18: { n: 'Jovem Pan (bitcoin às 18h de 16/12/2026)', u: 'https://jovempan.com.br/economia/bitcoin-hoje-16-12-2026/' },
    ny16: { n: 'CEO Economy (S&P 500, Nasdaq, Dow, VIX e Treasuries de 10 e 2 anos, fechamento de 16/12/2026)', u: 'https://ceoeconomy.com/article/nyse-market-close-2026-12-16' },
    oil16f: { n: 'O Povo/Estadão Conteúdo (Brent e WTI, fechamento de 16/12/2026)', u: 'https://www.opovo.com.br/noticias/economia/2026/12/16/petroleo-fecha-em-alta-com-ameacas-ao-transporte-maritimo-no-golfo-brent-fica-acima-dos-uss-85.html' },
    ouro16f: { n: 'O Povo/Estadão Conteúdo (ouro, fechamento na Comex, 16/12/2026)', u: 'https://www.opovo.com.br/noticias/economia/2026/12/16/ouro-fecha-em-queda-de-2-com-dolar-forte-e-perspectiva-de-juros-mais-altos-pelo-fed.html' },
    im16: { n: 'InfoMoney (minério de ferro em Dalian, pregão de 16/12/2026)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-16122026/' },
    di16f: { n: 'Estadão Conteúdo/DGABC (DIs jan/28, jan/29 e jan/31, fechamento de 16/12/2026). DI jan/33: InfoMoney, parcial das 9h12', u: 'https://www.dgabc.com.br/Noticia/4374831/taxas-de-juros-andam-de-lado-em-pregao-de-liquidez-baixa-e-sem-direcionadores' },
    di16r: { n: 'InfoMoney/Reuters (DI jan/35, fim da tarde de 16/12/2026)', u: 'https://www.infomoney.com.br/mercados/taxas-dos-dis-tem-variacoes-modestas-em-dia-sem-gatilhos-de-operacao-no-noticiario/' },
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
  di: { s: 'di16f', s2: 'di16r', fech: '16/12 (jan/33: parcial das 9h12)', ant: 'ajuste de 15/12',
    v: [ ['jan/28', 13.605, 13.591], ['jan/29', 13.610, 13.601], ['jan/31', 13.860, 13.875], ['jan/33', 14.150, 14.100], ['jan/35', 14.120, 14.143] ] },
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
    ibov: { v: 163610, d: 0.70, pts: 1144.34, ant: 162465.66, max: 164439, min: 162382, mes: -8.26, ano: 1.54, vol: 24.00, s: 'ib16f', s2: 'ibl16' },
    altas: { s: 'ibl16', v: [['TEND3', 11.93], ['USIM5', 6.59], ['CURY3', 5.60], ['CSNA3', 5.12], ['HAPV3', 4.69]] },
    baixas: { s: 'ibl16', v: [['MGLU3', -2.95], ['MOTV3', -1.67], ['VAMO3', -1.50], ['SANB11', -1.34], ['SUZB3', -1.13]] }
  },
  fiis: {
    ifix: { v: 3453.31, d: -0.52, pts: -17.89, ant: 3471.20, abre: 3471.59, max: 3475.14, min: 3436.52, s52min: 3425.73, s52max: 3997.00, s: 'fii16b' },
    altas: [['BRCR11', 3.53]],
    baixas: [['RECR11', -17.41], ['XPLG11', -5.68]]
  },
  cambio: {
    usd: { v: 5.7774, d: 0.09, nota: 'fechamento de 16/12', s: 'usd16f' },
    ptax: { v: 5.7691, nota: 'venda, fechamento de 16/12', s: 'ptax16' },
    eurusd: { v: 1.0670, d: -0.96, s: 'st16' },
    dxy: { v: 106.59, d: 0.82, s: 'st16' },
    btc: { v: 43766, d: -1.07, s: 'btc18' },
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
    brent: { n: 'Petróleo Brent', v: 86.18, d: 3.62, u: 'US$/barril, fechamento de 16/12', s: 'oil16f' },
    wti: { n: 'Petróleo WTI', v: 78.34, d: 2.97, u: 'US$/barril, fechamento de 16/12', s: 'oil16f' },
    ouro: { n: 'Ouro', v: 3638.80, d: -2.66, u: 'US$/onça, futuro, fechamento de 16/12', s: 'ouro16f' },
    minerio: { n: 'Minério de ferro', v: 93.12, d: 0.32, u: 'US$/t em Dalian, fechamento de 16/12', s: 'im16' }
  }
};
