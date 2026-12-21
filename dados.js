/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-12-18',
  updatedAt: '21/12/2026 às 08:12',
  asOfLabel: 'Fechamento de sexta-feira, 18/12/2026 (minério de ferro: cotação da madrugada de 21/12). Seguem com data anterior: DI jan/33 (parcial das 9h17 de 18/12) e Focus de 14/12 (o desta segunda ainda não saiu)',
  src: {
    exame: { n: 'Estadão Conteúdo/DGABC (Ibovespa e dólar comercial, fechamento de 18/12/2026)', u: 'https://www.dgabc.com.br/Noticia/4375315/fechamento-do-mercado-financeiro' },
    canal: { n: 'Jovem Pan (maiores altas e baixas do Ibovespa, 18/12/2026)', u: 'https://jovempan.com.br/economia/ibovespa-fecha-18-12-2026/' },
    fii: { n: 'FIIs.com.br (IFIX e destaques, 18/12/2026)', u: 'https://fiis.com.br/noticias/ifix-sobe-fecha-semana-queda-recr11-dispara/' },
    fii2: { n: 'SpaceMoney (maiores altas e baixas de FIIs, 18/12/2026)', u: 'https://www.spacemoney.com.br/investimentos/fundos-imobiliarios/ifix-alta-diaria-semana-negativa-2' },
    ptax: { n: 'Boca (PTAX de venda, 18/12/2026)', u: 'https://boca.com.br/economia/dolar/cotacao-dolar-fechamento-18-dezembro-2026' },
    ny: { n: 'CEO Economy (S&P 500, Nasdaq, Dow, VIX e Treasuries, 18/12/2026)', u: 'https://ceoeconomy.com/article/nyse-market-close-2026-12-18' },
    fx: { n: 'The Fed Up Report (EUR/USD, DXY, ouro e bitcoin, 18/12/2026, 16h de Nova York)', u: 'https://daveweisberger.substack.com/p/the-fed-up-report-closing-recap-friday-faa' },
    oil: { n: 'O Povo/Estadão (Brent e WTI, 18/12/2026)', u: 'https://www.opovo.com.br/noticias/economia/2026/12/18/petroleo-fecha-misto-mas-brent-avanca-6-na-semana-com-fluxos-do-oriente-medio-ameacados.html' },
    minerio: { n: 'InfoMoney (minério de ferro em Dalian, 21/12/2026)', u: 'https://www.infomoney.com.br/mercados/futuros-de-nova-york-sobem-a-espera-de-inflacao-pce-na-semana-do-natal/' },
    di: { n: 'Estadão Conteúdo/DGABC (DIs jan/28, jan/29 e jan/31, fechamento de 18/12/2026)', u: 'https://www.dgabc.com.br/Noticia/4375314/taxas-de-juros-encerram-sessao-de-lado-mas-curva-perde-inclinacao-na-semana' },
    di35: { n: 'InfoMoney (DI jan/35, 18/12/2026, 17h12)', u: 'https://www.infomoney.com.br/mercados/taxas-dos-dis-fecham-em-baixa-treasuries-avancam/' },
    di33: { n: 'InfoMoney (DI jan/33, parcial das 9h17 de 18/12/2026)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-18122026/' },
    tesouro: { n: 'InvestNews (Tesouro Direto, 18/12/2026, publicado às 9h52)', u: 'https://investnews.com.br/investimentos/tesouro-direto-taxas-rendimento-hoje-alta-longos-18122026/' },
    focus: { n: 'Central do Varejo (Focus, 14/12/2026)', u: 'https://centraldovarejo.com.br/boletim-focus-mercado-preve-inflacao-de-520-em-2026-e-reduz-pib-de-2027/' },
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
  focus: { s: 'focus', data: 'divulgado em 14/12',
    linhas: [
      { k: 'IPCA', a26: 5.20, a26ant: 5.18, a27: 5.32, a27ant: 5.32, u: '%' },
      { k: 'Selic (fim do ano)', a26: 13.75, a26ant: 13.75, a27: 13.00, a27ant: 13.00, u: '%' },
      { k: 'Dólar (fim do ano)', a26: 5.60, a26ant: 5.60, a27: 5.50, a27ant: 5.50, u: 'R$' },
      { k: 'PIB', a26: 1.70, a26ant: 1.70, a27: 0.70, a27ant: 0.71, u: '%' }
    ] },
  di: { s: 'di', s2: 'di35', fech: '18/12; jan/33: parcial das 9h17', ant: '17/12',
    v: [ ['jan/28', 13.590, 13.553], ['jan/29', 13.515, 13.512], ['jan/31', 13.735, 13.756], ['jan/33', 13.945, 13.950], ['jan/35', 13.895, 13.989] ] },
  tesouro: { s: 'tesouro', s2: 'tesouro', data: '18/12/2026 (publicado às 9h52)',
    v: [
      ['Tesouro Selic 2031', 'Selic + 0,1071%', 20461.59, '01/03/2031'],
      ['Tesouro Prefixado 2029', '13,60%', 773.72, '01/01/2029'],
      ['Tesouro Prefixado 2032', '14,01%', 519.14, '01/01/2032'],
      ['Tesouro Prefixado c/ juros semestrais 2037', '14,13%', 840.21, '01/01/2037'],
      ['Tesouro IPCA+ 2032', 'IPCA + 7,47%', 3200.37, '15/08/2032'],
      ['Tesouro IPCA+ 2040', 'IPCA + 7,09%', 1893.00, '15/08/2040'],
      ['Tesouro IPCA+ 2050', 'IPCA + 7,11%', 954.72, '15/08/2050'],
      ['Tesouro IPCA+ c/ juros semestrais 2037', 'IPCA + 7,29%', 4407.24, '15/05/2037'],
      ['Tesouro IPCA+ c/ juros semestrais 2045', 'IPCA + 7,15%', 4298.48, '15/05/2045'],
      ['Tesouro IPCA+ c/ juros semestrais 2060', 'IPCA + 7,15%', 4233.25, '15/08/2060']
    ] },
  bolsa: {
    ibov: { v: 165061.41, d: 0.02, pts: 35.22, ant: 165026.19, max: 165255.08, min: 163721.63, mes: -7.45, ano: 2.44, vol: 27.00, s: 'exame', s2: 'exame' },
    altas: { s: 'canal', v: [['ASAI3', 6.14], ['NATU3', 4.19], ['LREN3', 2.29], ['CSAN3', 1.90], ['CEAB3', 1.82]] },
    baixas: { s: 'canal', v: [['TEND3', -7.39], ['MRVE3', -6.84], ['CSMG3', -4.93], ['RADL3', -3.33], ['VBBR3', -3.24]] }
  },
  fiis: {
    ifix: { v: 3468.77, d: 1.27, pts: 43.35, ant: 3425.42, abre: null, max: 3489.59, min: 3419.89, s52min: 3417.11, s52max: 3997.00, s: 'fii' },
    altas: [['RECR11', 11.92], ['VGIR11', 5.71]],
    baixas: [['VGRI11', -3.53], ['CACR11', -2.73]]
  },
  cambio: {
    usd: { v: 5.660, d: -0.31, nota: 'fechamento de 18/12. EUR/USD, DXY e bitcoin: The Fed Up Report, 16h de Nova York', s: 'exame' },
    ptax: { v: 5.6807, nota: 'venda, fechamento de 18/12', s: 'ptax' },
    eurusd: { v: 1.0670, d: -0.59, s: 'fx' },
    dxy: { v: 106.45, d: 0.38, s: 'fx' },
    btc: { v: 45510, d: -0.98, s: 'fx' },
  },
  global: {
    spx: { n: 'S&P 500', v: 7301.33, d: 1.46, s: 'ny' },
    ndq: { n: 'Nasdaq', v: 24888.18, d: 1.92, s: 'ny' },
    dji: { n: 'Dow Jones', v: 49574.63, d: 1.23, s: 'ny' },
    vix: { n: 'VIX', v: 17.39, dp: -2.99, s: 'ny' },
    t10: { n: 'Treasury 10 anos', v: 4.98, bp: -1, s: 'ny' },
    t2: { n: 'Treasury 2 anos', v: 4.81, bp: 0, s: 'ny' }
  },
  commod: {
    brent: { n: 'Petróleo Brent', v: 90.02, d: 0.40, u: 'US$/barril, 18/12, via O Povo/Estadão', s: 'oil' },
    wti: { n: 'Petróleo WTI', v: 80.69, d: 0.27, u: 'US$/barril, 18/12, via O Povo/Estadão', s: 'oil' },
    ouro: { n: 'Ouro', v: 3675.10, d: -1.59, u: 'US$/onça, futuro, 18/12, via The Fed Up Report', s: 'fx' },
    minerio: { n: 'Minério de ferro', v: 91.64, d: -1.68, u: 'US$/t em Dalian, 21/12, via InfoMoney', s: 'minerio' }
  }
};
