/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-12-22',
  updatedAt: '22/12/2026 às 18:10',
  asOfLabel: 'Fechamento de terça-feira, 22/12/2026, para Ibovespa (exceto volume), dólar, PTAX e DXY (leitura das 17h). Seguem com data anterior: volume, altas e baixas do Ibovespa (21/12), DIs (parcial das 9h11 de 22/12), IFIX e FIIs, Tesouro (9h59 de 21/12), bitcoin (7h03), bolsas de Nova York, Treasury, VIX, EUR/USD, Brent, WTI, ouro e minério.',
  src: {
    tm22: { n: 'Times Brasil (Ibovespa, 10h58, e dólar, 11h13, de 22/12/2026)', u: 'https://timesbrasil.com.br/investimentos/bolsa/ibovespa-dolar-petroleo-hoje-22-dezembro-2026/' },
    im22: { n: 'InfoMoney (ao vivo 22/12/2026: DIs às 9h11)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-22122026/' },
    sm22: { n: 'SpaceMoney (Ibovespa, 10h14 e 10h24, e dólar, 9h39, de 22/12/2026)', u: 'https://www.spacemoney.com.br/investimentos/acoes/ibovespa-hoje/ibovespa-hoje-cai-testa-165-mil-pontos-chips-bancos' },
    spn22: { n: 'SpaceMoney (SpaceNow ao vivo: bitcoin, 7h03 de 22/12/2026)', u: 'https://www.spacemoney.com.br/spacenow/spacenow-ao-vivo-22-12-2026' },
    exame22: { n: 'Exame (fechamento de 21/12/2026: Ibovespa 167.388 pontos, mês, ano e giro)', u: 'https://exame.com/invest/mercados/ibovespa-hoje-22-12-2026/' },
    gps22: { n: 'GPS Brasília (Ibovespa, dólar e DXY, fechamento de 22/12/2026, 17h54)', u: 'https://gpsbrasilia.com.br/ibovespa-cai-083-com-incerteza-sobre-reforma-tributaria-dolar-fecha-quase-estavel-a-r-565/' },
    ptax22: { n: 'Piranot (PTAX de venda, 22/12/2026)', u: 'https://www.piranot.com.br/2026/12/22/noticias/economia/dolar-ptax-fecha-em-r-56635-nesta-terca-feira-22-12-2026-veja-a/' },
    gps: { n: 'GPS Brasília (Ibovespa, dólar e DXY, fechamento de 21/12/2026)', u: 'https://gpsbrasilia.com.br/ibovespa-sobe-149-aos-167-529-pontos-e-dolar-cai-a-r-565-com-fraqueza-externa/' },
    invnews: { n: 'InvestNews (maiores altas e baixas do Ibovespa, 17h17 de 21/12/2026)', u: 'https://investnews.com.br/investimentos/ibovespa-hoje-alta-21-12-2026/' },
    ny21: { n: 'Money Times (S&P 500, Nasdaq e Dow Jones, fechamento de 21/12/2026)', u: 'https://www.moneytimes.com.br/wall-street-21-12-26-lils/' },
    exame: { n: 'InfoMoney (ao vivo 21/12/2026: Ibovespa 13h02, IFIX 13h28, DIs 9h25, VIX 11h33, minério 8h12)', u: 'https://infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-21122026' },
    canal: { n: 'SpaceMoney (Ibovespa: maiores altas e baixas, fechamento de 18/12/2026)', u: 'https://www.spacemoney.com.br/investimentos/acoes/ibovespa-hoje-fechamento-18-12-2026' },
    ibov: { n: 'InfoMoney (Ibovespa às 13h02 de 21/12/2026)', u: 'https://infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-21122026' },
    ibovmm: { n: 'Estadão Conteúdo/DGABC (Ibovespa: máxima e mínima até 11h17 de 21/12/2026)', u: 'https://www.dgabc.com.br/Noticia/4375648/ibovespa-sobe-com-bom-humor-externo-com-ia-e-petroleo-mas-minerio-limita' },
    dg18: { n: 'Estadão Conteúdo/DGABC (Ibovespa: máxima, mínima, volume, mês e ano; PTAX; 18/12/2026)', u: 'https://www.dgabc.com.br/Noticia/4375315/fechamento-do-mercado-financeiro' },
    ptax: { n: 'TradeMap (PTAX de venda, 21/12/2026)', u: 'https://trademap.com.br/noticias/news-8735419' },
    usd: { n: 'SpaceMoney (ao vivo, 12h33 de 21/12/2026)', u: 'https://www.spacemoney.com.br/spacenow/spacenow-ao-vivo-21-12-2026/' },
    eur: { n: 'aktiencheck (EUR/USD, DXY, petróleo e ouro por volta das 9h50 de Brasília, 21/12/2026)', u: 'https://aktiencheck.de/en/artikel/wall-street-heute-21-12-2026' },
    btc: { n: 'SpaceMoney (bitcoin às 12h33 de 21/12/2026)', u: 'https://www.spacemoney.com.br/spacenow/spacenow-ao-vivo-21-12-2026/' },
    ouro: { n: 'aktiencheck (EUR/USD, DXY, petróleo e ouro por volta das 9h50 de Brasília, 21/12/2026)', u: 'https://aktiencheck.de/en/artikel/wall-street-heute-21-12-2026' },
    ny: { n: 'SpaceMoney (S&P 500, Nasdaq, Dow e Treasury de 10 anos, 12h33 de 21/12/2026)', u: 'https://www.spacemoney.com.br/spacenow/spacenow-ao-vivo-21-12-2026/' },
    ny18: { n: 'The Closing Print (Treasury de 2 anos, 18/12/2026)', u: 'https://www.theclosingprint.net/2026/12/post-market-summary-2026-12-18/' },
    fii: { n: 'FIIs.com.br (IFIX, maiores altas e baixas de FIIs, fechamento de 21/12/2026)', u: 'https://fiis.com.br/noticias/ifix-dispara-recupera-3500-pontos-21122026/' },
    fii2: { n: 'FIIs.com.br (mínima de 52 semanas do IFIX, 17/12/2026)', u: 'https://fiis.com.br/noticias/ifix-minima-52-semanas-recr11-perde-28/' },
    di21: { n: 'Estadão Conteúdo/DGABC (taxas dos DIs jan/28, jan/29 e jan/31 e Treasury de 10 anos, fechamento de 21/12/2026)', u: 'https://www.dgabc.com.br/Noticia/4375737/taxas-de-juros-fecham-estaveis-em-pregao-com-liquidez-baixa-e-sem-direcionadores' },
    inv: { n: 'Investrade (Brent, WTI, ouro e EUR/USD, fechamento de 21/12/2026)', u: 'https://investrade.com/market-review-december-21-2026/' },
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
  di: { s: 'im22', s2: 'di21', fech: '22/12, parcial das 9h11', ant: 'fechamento de 21/12',
    v: [ ['jan/28', 13.580, 13.555], ['jan/29', 13.475, 13.430], ['jan/31', 13.665, 13.610], ['jan/33', 13.820, 13.765], ['jan/35', 13.885, 13.835] ] },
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
    ibov: { v: 165997, d: -0.83, pts: -1391.41, ant: 167388.41, max: 167336, min: 164592, mes: -4.96, ano: 3.38, vol: 22.40, s: 'gps22', s2: 'exame22' },
    altas: { s: 'invnews', v: [['SMFT3', 5.29], ['CSNA3', 4.69], ['AXIA3', 3.74], ['BRAV3', 3.52], ['HAPV3', 3.20]] },
    baixas: { s: 'invnews', v: [['ASAI3', -7.19], ['BEEF3', -1.79], ['EMBJ3', -1.09], ['MGLU3', -1.01], ['BBAS3', -0.73]] }
  },
  fiis: {
    ifix: { v: 3548.22, d: 2.29, pts: 79.45, ant: 3468.77, abre: 3469.14, max: 3549.75, min: 3469.14, s52min: 3417.11, s52max: 3997.00, s: 'fii' },
    altas: [['MCCI11', 7.44], ['ITRI11', 7.00]],
    baixas: [['RBRL11', -3.41], ['BTAL11', -2.01]]
  },
  cambio: {
    usd: { v: 5.6534, d: -0.05, nota: 'fechamento de 22/12', s: 'gps22' },
    ptax: { v: 5.6635, nota: 'venda, 22/12', s: 'ptax22' },
    eurusd: { v: 1.0696, d: 0.30, s: 'inv' },
    dxy: { v: 106.10, d: -0.05, s: 'gps22' },
    btc: { v: 45339, d: 0.79, s: 'spn22' },
  },
  global: {
    spx: { n: 'S&P 500', v: 7349.11, d: 0.65, s: 'ny21' },
    ndq: { n: 'Nasdaq', v: 25017.28, d: 0.52, s: 'ny21' },
    dji: { n: 'Dow Jones', v: 49799.24, d: 0.45, s: 'ny21' },
    vix: { n: 'VIX', v: 17.21, dp: -0.18, s: 'exame' },
    t10: { n: 'Treasury 10 anos', v: 5.02, bp: 4, s: 'di21' },
    t2: { n: 'Treasury 2 anos', v: 4.81, bp: 0, s: 'ny18' }
  },
  commod: {
    brent: { n: 'Petróleo Brent', v: 90.61, d: 0.66, u: 'US$/barril, fechamento de 21/12', s: 'inv' },
    wti: { n: 'Petróleo WTI', v: 81.67, d: 1.21, u: 'US$/barril, fechamento de 21/12', s: 'inv' },
    ouro: { n: 'Ouro', v: 3635.90, d: -1.14, u: 'US$/onça, fechamento de 21/12', s: 'inv' },
    minerio: { n: 'Minério de ferro', v: 91.64, d: -1.68, u: 'US$/t em Dalian, 21/12 (leitura das 8h12)', s: 'exame' }
  }
};
