/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-11-30',
  updatedAt: '01/12/2026 às 18:08',
  asOfLabel: 'Números oficiais do fechamento de terça-feira (01/12/2026) ainda não confirmados; os blocos seguem com o fechamento de segunda-feira, 30/11/2026 (Ibovespa, dólar, S&P 500, Nasdaq, Dow Jones, Brent, WTI, DXY). Em 01/12 a imprensa relata o Ibovespa em queda de cerca de 1,9%, perto de 175 mil pontos, e o dólar perto de R$ 5,58 (valores aproximados, fora do painel). DIs seguem com a parcial de 30/11 às 9h29; Focus de 30/11; IFIX e FIIs com o fechamento de 27/11; VIX, Treasuries, ouro, euro, bitcoin, PTAX e Tesouro Direto com dados de 16 e 17/11; minério com 30/11 às 8h11',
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
    mixvale: { n: 'Mix Vale (30/11, 13h17)', u: 'https://www.mixvale.com.br/2026/11/30/ibovespa-hoje-supera-178-mil-pontos-com-efeito-luiz-carlos-trabuco-na-fazenda-e-foco-no-boletim-focus/' },
    portalagro: { n: 'Portal do Agronegócio (30/11, 11h05)', u: 'https://www.portaldoagronegocio.com.br/economia/mercado-financeiro/noticias/dolar-hoje-sobe-a-r-5-56-apos-cair-7-na-semana-e-ibovespa-supera-177-mil-pontos' },
    exame30: { n: 'Exame (fechamento 30/11, atualizado às 18h45)', u: 'https://exame.com/invest/mercados/ibovespa-hoje-30-11-2026/' },
    reporter: { n: 'O Repórter (fechamento 30/11, 18h41)', u: 'https://oreporter.com/economia/fechamento-dolar-ibovespa-30-novembro-2026' },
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
    ibov: { v: 178348.24, d: 1.01, pts: 1774.90, ant: 176573.34, max: 178847.75, min: 176621.48, mes: 6.2, ano: 10.69, vol: 41.83, s: 'exame30', s2: 'reporter' },
    altas: { s: 'exame30', v: [['MGLU3', 14.83], ['USIM5', 5.04], ['EMBJ3', 4.99], ['PSSA3', 4.24], ['MBRF3', 3.98]] },
    baixas: { s: 'exame30', v: [['YDUQ3', -3.55], ['NATU3', -2.88], ['BRAV3', -2.67], ['TEND3', -2.41], ['CURY3', -2.30]] }
  },
  fiis: {
    ifix: { v: 3664.06, d: 2.38, pts: 85.08, ant: 3578.98, abre: 3581.43, max: 3670.18, min: 3581.22, s52min: 3467.64, s52max: 3997.00, s: 'fii', s2: 'fii2' },
    altas: [],
    baixas: []
  },
  cambio: {
    usd: { v: 5.5680, d: 0.97, nota: 'fechamento de 30/11 (máxima R$ 5,5910, mínima R$ 5,5020). PTAX de venda segue a de 17/11 (boletim das 13h07)', s: 'exame30' },
    ptax: { v: 5.7851, nota: 'venda, boletim de fechamento de 17/11 (13h07)', s: 'ptax' },
    eurusd: { v: 1.10093, d: -0.1, s: 'ny' },
    dxy: { v: 104.41, d: 0.38, s: 'exame30' },
    btc: { v: 64879, d: -0.67, s: 'ny' }
  },
  global: {
    spx: { n: 'S&P 500', v: 7344.73, d: 0.65, s: 'exame30' },
    ndq: { n: 'Nasdaq', v: 24479.21, d: 1.45, s: 'exame30' },
    dji: { n: 'Dow Jones', v: 50823.73, d: 0.10, s: 'exame30' },
    vix: { n: 'VIX', v: 23.72, dp: 4.42, s: 'ny' },
    t10: { n: 'Treasury 10 anos', v: 5.115, bp: -4, s: 'ny' },
    t2: { n: 'Treasury 2 anos', v: 4.819, bp: -5, s: 'ny' }
  },
  commod: {
    brent: { n: 'Petróleo Brent', v: 90.44, d: -0.44, u: 'US$/barril, contrato fevereiro, fechamento 30/11', s: 'exame30' },
    wti: { n: 'Petróleo WTI', v: 82.40, d: -0.82, u: 'US$/barril, contrato janeiro, fechamento 30/11', s: 'exame30' },
    ouro: { n: 'Ouro', v: 3851.80, d: -0.89, u: 'US$/onça', s: 'ny' },
    minerio: { n: 'Minério de ferro', v: 99.86, d: 1.53, u: 'US$/t em Dalian (665,50 iuanes), às 8h11 de 30/11', s: 'infomoney30' }
  }
};
