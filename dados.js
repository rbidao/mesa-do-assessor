/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-12-11',
  updatedAt: '14/12/2026 às 08:06',
  asOfLabel: 'Segunda-feira, 14/12/2026, antes da abertura: fechamento de sexta, 11/12; bitcoin e minério de ferro são desta manhã. Focus segue o de 07/12 e Tesouro Direto, o da manhã de 11/12',
  src: {
    exame: { n: 'Canal Rural (Ibovespa, máxima, mínima, volume, mês e ano, fechamento 11/12/2026)', u: 'https://www.canalrural.com.br/economia/ibovespa-fecha-em-queda-de-024-e-dolar-comercial-recua-054/' },
    canal: { n: 'TradeMap (maiores altas e baixas do Ibovespa, fechamento 11/12/2026)', u: 'https://trademap.com.br/noticias/news-8705535' },
    ny: { n: 'CEO Economy (bolsas de Nova York, VIX e Treasuries, fechamento 11/12/2026). Outros números: InfoMoney (dólar, DXY; bitcoin e minério em 14/12), The Library (EUR/USD), Jornal do Comércio (Brent e WTI), Money Times (ouro)', u: 'https://ceoeconomy.com/article/nyse-market-close-2026-12-11' },
    ptax: { n: 'Piranot (PTAX BCB de venda, 11/12/2026, 13h09)', u: 'https://www.piranot.com.br/2026/12/11/noticias/economia/dolar-ptax-fecha-em-r-57407-nesta-sexta-feira-11-12-2026-veja-a/' },
    di11f: { n: 'InfoMoney (DIs, fechamento das 18h05 de 11/12/2026; anterior = taxa menos a variação publicada)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-11122026/' },
    usd11f: { n: 'InfoMoney (dólar comercial no fechamento, 17h05 de 11/12/2026)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-11122026/' },
    dxy11f: { n: 'InfoMoney (DXY às 17h05, 11/12/2026)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-11122026/' },
    eur11f: { n: 'The Library (EUR/USD, fechamento de Nova York 11/12/2026)', u: 'https://thelibraryestate.com/forex-day-close-report-dollar-extends-weekly-winning-streak-as-oil-plunge-eases-risk-premium-dec-11-2026/' },
    oil11f: { n: 'Jornal do Comércio/Estadão (Brent e WTI, fechamento 11/12/2026)', u: 'https://www.jornaldocomercio.com/economia/2026/12/1273827-petroleo-fecha-em-queda-de-6-com-novo-governo-em-israel-e-desdobramentos-dos-eua-contra-guerra.html' },
    ouro11f: { n: 'Money Times (ouro, fechamento 11/12/2026)', u: 'https://www.moneytimes.com.br/ouro-fecha-em-leve-queda-de-006-com-perspectiva-de-politica-monetaria-mais-restritiva-nos-eua-davs/' },
    im14: { n: 'InfoMoney (bitcoin e minério de ferro em Dalian, manhã de 14/12/2026)', u: 'https://www.infomoney.com.br/mercados/dow-jones-futuro-inicia-semana-em-alta-com-balancos-de-oracle-e-micron-no-radar/' },
    focus: { n: 'Sou Brasília (Focus, 07/12/2026)', u: 'https://soubrasilia.com/focus-7-dezembro-2026-ipca-5-18-selic-13-75-pib-2027-0-71/' },
    focus2: { n: 'Sou Brasília (Focus, 07/12/2026)', u: 'https://soubrasilia.com/focus-7-dezembro-2026-ipca-5-18-selic-13-75-pib-2027-0-71/' },
    focus3: { n: 'Sou Brasília (Focus, 07/12/2026)', u: 'https://soubrasilia.com/focus-7-dezembro-2026-ipca-5-18-selic-13-75-pib-2027-0-71/' },
    copom: { n: 'Suno (Copom, 09/12/2026)', u: 'https://www.suno.com.br/noticias/copom-mantem-selic-dezembro-2026/' },
    ipca: { n: 'IBGE (IPCA de novembro/2026)', u: 'https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/49019-ipca-fica-em-0-36-em-novembro' },
    ipcaAno: { n: 'IBGE (IPCA acumulado no ano até novembro/2026)', u: 'https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/49019-ipca-fica-em-0-36-em-novembro' },
    tesouro: { n: 'InvestNews (Tesouro Direto, manhã de 11/12/2026)', u: 'https://investnews.com.br/investimentos/tesouro-direto-taxas-rendimento-hoje-leve-queda-11122026/' },
    fii: { n: 'FIIs.com.br (IFIX e destaques, fechamento 11/12/2026)', u: 'https://fiis.com.br/noticias/ifix-queda-segunda-semana-consecutiva-dezembro-2026/' },
    fii2: { n: 'Faixa de 52 semanas: Status Invest, 25/11 (via SpaceMoney)', u: 'https://www.spacemoney.com.br/investimentos/fundos-imobiliarios/ifix-encerra-queda-btal11' },
  },
  juros: {
    selic: { v: 13.75, nota: 'mantida pelo Copom em 9/12', s: 'copom' },
    cdiEst: { v: 13.65, nota: 'estimado: Selic − 0,10 p.p.' },
    ipcaMes: { v: 0.36, nota: 'novembro/2026', s: 'ipca' },
    ipca12: { v: 4.82, ant: 4.63, nota: 'acumulado em 12 meses até novembro', s: 'ipca' },
    ipcaAno: { v: 4.47, nota: 'acumulado em 2026', s: 'ipcaAno' }
  },
  focus: { s: 'focus3', data: 'divulgado em 07/12',
    linhas: [
      { k: 'IPCA', a26: 5.18, a26ant: 5.17, a27: 5.32, a27ant: 5.19, u: '%' },
      { k: 'Selic (fim do ano)', a26: 13.75, a26ant: 13.75, a27: 13.00, a27ant: 13.00, u: '%' },
      { k: 'Dólar (fim do ano)', a26: 5.60, a26ant: 5.60, a27: 5.50, a27ant: 5.50, u: 'R$' },
      { k: 'PIB', a26: 1.70, a26ant: 1.70, a27: 0.71, a27ant: 0.90, u: '%' }
    ] },
  di: { s: 'di11f', s2: 'di11f', fech: '11/12, fechamento das 18h05', ant: 'fechamento de 10/12',
    v: [ ['jan/28', 13.680, 13.740], ['jan/29', 13.720, 13.820], ['jan/31', 14.030, 14.145], ['jan/33', 14.225, 14.350], ['jan/35', 14.280, 14.410] ] },
  tesouro: { s: 'tesouro', data: '11/12/2026',
    v: [
      ['Tesouro Selic 2031', 'Selic + 0,1121%', 20405.01, '01/03/2031'],
      ['Tesouro Prefixado 2029', '13,83%', 768.60, '01/01/2029'],
      ['Tesouro Prefixado 2032', '14,36%', 509.88, '01/01/2032'],
      ['Tesouro Prefixado c/ juros semestrais 2037', '14,48%', 823.29, '01/01/2037'],
      ['Tesouro IPCA+ 2032', 'IPCA + 7,53%', 3180.59, '15/08/2032'],
      ['Tesouro IPCA+ 2040', 'IPCA + 7,16%', 1870.67, '15/08/2040'],
      ['Tesouro IPCA+ 2050', 'IPCA + 7,14%', 945.63, '15/08/2050'],
      ['Tesouro IPCA+ c/ juros semestrais 2037', 'IPCA + 7,34%', 4378.22, '15/05/2037'],
      ['Tesouro IPCA+ c/ juros semestrais 2045', 'IPCA + 7,18%', 4272.59, '15/05/2045'],
      ['Tesouro IPCA+ c/ juros semestrais 2060', 'IPCA + 7,19%', 4199.69, '15/08/2060']
    ] },
  bolsa: {
    ibov: { v: 165174.38, d: -0.24, pts: -392.05, ant: 165566.43, max: 166709, min: 164996, mes: -7.39, ano: 2.51, vol: 18.00, s: 'exame', s2: 'canal' },
    altas: { s: 'canal', v: [['YDUQ3', 5.56], ['CURY3', 3.62], ['AXIA3', 2.54], ['TEND3', 2.13], ['AZZA3', 2.13]] },
    baixas: { s: 'canal', v: [['HAPV3', -10.39], ['PRIO3', -6.50], ['PETR3', -4.09], ['PETR4', -3.94], ['BRAV3', -3.13]] }
  },
  fiis: {
    ifix: { v: 3506.56, d: -0.23, pts: -8.14, ant: 3514.70, abre: 3544.37, max: 3543.82, min: 3498.31, s52min: 3425.73, s52max: 3997.00, s: 'fii' },
    altas: [['CACR11', 6.42], ['JSCR11', 2.81]],
    baixas: [['ARRI11', -4.90], ['VGIR11', -4.70]]
  },
  cambio: {
    usd: { v: 5.7500, d: -0.56, nota: 'fechamento de 11/12', s: 'usd11f' },
    ptax: { v: 5.7407, nota: 'venda, PTAX de 11/12', s: 'ptax' },
    eurusd: { v: 1.0783, d: 0.16, s: 'eur11f' },
    dxy: { v: 105.51, d: -0.15, s: 'dxy11f' },
    btc: { v: 46991, d: -1.99, s: 'im14' },
  },
  global: {
    spx: { n: 'S&P 500', v: 7066.17, d: 0.28, s: 'ny' },
    ndq: { n: 'Nasdaq', v: 23587.96, d: 1.09, s: 'ny' },
    dji: { n: 'Dow Jones', v: 48993.88, d: -0.31, s: 'ny' },
    vix: { n: 'VIX', v: 23.25, dp: -2.98, s: 'ny' },
    t10: { n: 'Treasury 10 anos', v: 4.883, bp: -5, s: 'ny' },
    t2: { n: 'Treasury 2 anos', v: 4.740, bp: -4, s: 'ny' }
  },
  commod: {
    brent: { n: 'Petróleo Brent', v: 84.77, d: -6.00, u: 'US$/barril, fechamento de 11/12', s: 'oil11f' },
    wti: { n: 'Petróleo WTI', v: 77.20, d: -5.75, u: 'US$/barril, fechamento de 11/12', s: 'oil11f' },
    ouro: { n: 'Ouro', v: 3743.70, d: -0.06, u: 'US$/onça, fechamento de 11/12', s: 'ouro11f' },
    minerio: { n: 'Minério de ferro', v: 92.68, d: -3.05, u: 'US$/t em Dalian, fechamento de 14/12', s: 'im14' }
  }
};
