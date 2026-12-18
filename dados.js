/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-12-18',
  updatedAt: '18/12/2026 às 18:20',
  asOfLabel: 'Sexta-feira, 18/12/2026, após o fechamento. Dólar comercial e petróleo: fechamento de 18/12. Ibovespa: valor, variação e mínima da posição das 17h32 de 18/12 (fechamento parcial, ainda sem o dado oficial final). DIs jan/28 e jan/35: fechamento de 18/12; jan/29, jan/31 e jan/33: parcial das 9h17. Seguem com data anterior: máxima, volume, mês e ano do Ibovespa, altas e baixas do Ibovespa e dos FIIs, IFIX (17/12), Tesouro Direto (17/12), PTAX (17/12), bolsas e Treasuries de Nova York (17/12), euro, DXY, ouro, bitcoin (17/12) e minério (parcial de 18/12 às 8h12).',
  src: {
    dg17: { n: 'Estadão Conteúdo/DGABC (Ibovespa: fechamento, máxima, volume, mês e ano, 17/12/2026; dólar comercial)', u: 'https://www.dgabc.com.br/Noticia/4375061/fechamento-do-mercado-financeiro' },
    sm17: { n: 'SpaceMoney (Ibovespa, 5 maiores altas e 5 maiores baixas, fechamento de 17/12/2026)', u: 'https://www.spacemoney.com.br/investimentos/acoes/ibovespa-hoje-fechamento-17-12-2026' },
    ptax17: { n: 'Piranot (PTAX de venda, fechamento de 17/12/2026)', u: 'https://www.piranot.com.br/2026/12/17/noticias/economia/dolar-ptax-fecha-em-r-57256-nesta-quinta-feira-17-12-2026-veja-a/' },
    ifix17: { n: 'SpaceMoney (IFIX, fechamento de 17/12/2026, e maiores altas e baixas de FIIs)', u: 'https://www.spacemoney.com.br/investimentos/fundos-imobiliarios/ifix-minima-anual-recr11-queda' },
    ifix17b: { n: 'FIIs.com.br (IFIX, fechamento anterior, abertura, máxima e mínima, 17/12/2026)', u: 'https://fiis.com.br/noticias/ifix-minima-52-semanas-recr11-perde-28/' },
    ny17: { n: 'CEO Economy (S&P 500, Nasdaq, Dow, VIX e Treasuries de 2 e 10 anos, fechamento de 17/12/2026)', u: 'https://ceoeconomy.com/article/nyse-market-close-2026-12-17' },
    bp17: { n: 'Babypips (EUR/USD, DXY, ouro e bitcoin, 17/12/2026, até 16h de Nova York, níveis aproximados)', u: 'https://www.babypips.com/news/daily-financial-forex-market-recap-2026-12-17' },
    oil17: { n: 'GMC Online (Brent e WTI, fechamento de 17/12/2026)', u: 'https://gmconline.com.br/economia/petroleo-fecha-em-alta-de-mais-de-3-com-novos-ataques-no-golfo-persico/' },
    di17: { n: 'Canal Rural (DIs jan/28, jan/29 e jan/31, fechamento de 17/12/2026; taxa anterior = véspera)', u: 'https://www.canalrural.com.br/economia/juros-futuros-caem-com-dolar-mais-fraco-e-melhora-do-apetite-por-risco/' },
    di35: { n: 'InfoMoney (DI jan/35, fim da tarde de 17/12/2026)', u: 'https://www.infomoney.com.br/mercados/taxas-dos-dis-caem-em-meio-a-mudancas-nas-projecoes-do-bc-e-comentarios-de-galipolo/' },
    ms18: { n: 'Misto Brasil (dólar comercial: fechamento de 18/12/2026; Ibovespa às 17h32)', u: 'https://mistobrasil.com/2026/12/18/dolar-cai-a-r-566-e-fecha-semana-em-baixa-bolsa-oscila/' },
    di18: { n: 'Ativo Virtual (DIs jan/28 e jan/35, fechamento de 18/12/2026)', u: 'https://www.ativovirtual.com.br/avnews/artigos/dis-recuam-apos-orcamento-2027-com-superavit-de-r1085-bi' },
    oil18: { n: 'O Povo/Estadão (Brent e WTI, fechamento de 18/12/2026)', u: 'https://www.opovo.com.br/noticias/economia/2026/12/18/petroleo-fecha-misto-mas-brent-avanca-6-na-semana-com-fluxos-do-oriente-medio-ameacados.html' },
    im18: { n: 'InfoMoney (dólar às 9h26, DIs às 9h17, minério de ferro e petróleo às 8h12 de 18/12/2026)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-18122026/' },
    mt18: { n: 'Metrópoles (Ibovespa por volta das 10h20 de 18/12/2026)', u: 'https://www.metropoles.com/brasil/ibovespa-abre-abaixo-dos-165-mil-pontos-apos-congresso-aprovar-orcamento' },
    tes17: { n: 'InvestNews (Tesouro Direto, 9h45 de 17/12/2026)', u: 'https://investnews.com.br/investimentos/tesouro-direto-taxas-rendimento-hoje-queda-longos-17122026/' },
    im17: { n: 'InfoMoney (DI jan/33 às 9h22 e minério de ferro às 8h13 de 17/12/2026)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-17122026/' },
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
  di: { s: 'im18', s2: 'im18', fech: 'jan/28 e jan/35: fechamento de 18/12; demais: parcial das 9h17', ant: 'taxa do fechamento de 17/12',
    v: [ ['jan/28', 13.530, 13.553], ['jan/29', 13.520, 13.525], ['jan/31', 13.770, 13.770], ['jan/33', 13.945, 13.950], ['jan/35', 13.895, 13.989] ] },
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
    ibov: { v: 164965.17, d: -0.04, pts: -61.02, ant: 165026.19, max: 165829, min: 163721.63, mes: -7.47, ano: 2.42, vol: 21.00, s: 'ms18', s2: 'dg17' },
    altas: { s: 'sm17', v: [['DIRR3', 6.44], ['TEND3', 3.90], ['PETR4', 3.03], ['PRIO3', 3.03], ['UGPA3', 2.95]] },
    baixas: { s: 'sm17', v: [['VIVA3', -3.60], ['CSMG3', -3.26], ['AZZA3', -2.80], ['SUZB3', -2.61], ['BEEF3', -2.50]] }
  },
  fiis: {
    ifix: { v: 3425.42, d: -0.81, pts: -27.89, ant: 3453.31, abre: 3454.20, max: 3466.92, min: 3417.11, s52min: 3417.11, s52max: 3997.00, s: 'ifix17' },
    altas: [['CCME11', 2.42], ['HSML11', 2.15], ['SNEL11', 1.94]],
    baixas: [['RECR11', -12.88], ['SNCI11', -4.67], ['GARE11', -2.08], ['CPTS11', -1.71]]
  },
  cambio: {
    usd: { v: 5.659, d: -0.32, nota: 'fechamento de 18/12', s: 'ms18' },
    ptax: { v: 5.7256, nota: 'venda, fechamento de 17/12', s: 'ptax17' },
    eurusd: { v: 1.0730, d: 0.55, s: 'bp17' },
    dxy: { v: 106.04, d: -0.51, s: 'bp17' },
    btc: { v: 46076, d: 4.84, s: 'bp17' },
  },
  global: {
    spx: { n: 'S&P 500', v: 7196.60, d: 3.19, s: 'ny17' },
    ndq: { n: 'Nasdaq', v: 24420.18, d: 4.14, s: 'ny17' },
    dji: { n: 'Dow Jones', v: 48973.79, d: 2.21, s: 'ny17' },
    vix: { n: 'VIX', v: 20.38, dp: -14.26, s: 'ny17' },
    t10: { n: 'Treasury 10 anos', v: 4.99, bp: 9, s: 'ny17' },
    t2: { n: 'Treasury 2 anos', v: 4.81, bp: 10, s: 'ny17' }
  },
  commod: {
    brent: { n: 'Petróleo Brent', v: 90.02, d: 0.40, u: 'US$/barril, fechamento de 18/12', s: 'oil18' },
    wti: { n: 'Petróleo WTI', v: 80.69, d: 0.27, u: 'US$/barril, fechamento de 18/12', s: 'oil18' },
    ouro: { n: 'Ouro', v: 3702, d: 1.10, u: 'US$/onça, nível aproximado até as 16h de Nova York em 17/12', s: 'bp17' },
    minerio: { n: 'Minério de ferro', v: 93.05, d: -0.16, u: 'US$/t em Dalian, parcial das 8h12 de 18/12', s: 'im18' }
  }
};
