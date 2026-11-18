/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-11-17',
  updatedAt: '17/11/2026 às 18:10',
  asOfLabel: 'Fim do pregão de terça-feira, 17/11/2026 (Ibovespa por volta das 17h, ainda sem o fechamento oficial detalhado; dólar, Brent e WTI no fechamento; PTAX de fechamento das 13h07; maiores altas e baixas por volta das 15h50; máxima e mínima do Ibovespa até o fim da manhã; DI às 9h11 e Tesouro da manhã); IFIX, volume e mês/ano do Ibovespa, EUR/USD, bitcoin, ouro e bolsas de Nova York seguem no fechamento de 16/11',
  src: {
    exame: { n: 'Rádio Pampa / Estadão Conteúdo (17/11, 17h34)', u: 'https://www.radiopampa.com.br/dolar-sobe-e-fecha-a-r-578-com-ajuste-fiscal-no-brasil-bolsa-fica-estavel/' },
    metro: { n: 'Metrópoles (17/11, 17h46)', u: 'https://www.metropoles.com/brasil/dolar-ibovespa-bolsa-17-novembro' },
    trademap: { n: 'TradeMap (17/11, por volta das 15h50)', u: 'https://trademap.com.br/noticias/news-8612004' },
    jc: { n: 'Jornal do Comércio (17/11, 12h24)', u: 'https://www.jornaldocomercio.com/economia/2026/11/1270785-ibovespa-ignora-ny-e-sobe-1-aos-171-mil-pontos-com-otimismo-de-aprovacao-de-plano-fiscal.html' },
    canal: { n: 'Canal Rural (16/11)', u: 'https://www.canalrural.com.br/economia/ibovespa-cai-183-e-dolar-comercial-sobe-para-r-57777-no-fechamento/' },
    bdm: { n: 'Bom Dia Mercado (abertura 17/11)', u: 'https://www.bomdiamercado.com.br/mercado-financeiro/giro-dos-mercados/abertura-dolar-avanca-e-juros-tem-queda-no-miolo-da-curva-pacote-fiscal-segue-no-radar/' },
    infomoney: { n: 'InfoMoney (ao vivo 17/11)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-17112026/' },
    ptax: { n: 'Piranot (PTAX BCB, 17/11)', u: 'https://www.piranot.com.br/2026/11/17/noticias/economia/dolar-ptax-fecha-em-r-57851-nesta-terca-feira-17-11-2026-veja-a/' },
    focus: { n: 'Paraíba Business (Focus)', u: 'https://paraibabusiness.com.br/focus-reduz-ipca-de-2026-para-511-e-eleva-o-de-2027-para-5/' },
    focus2: { n: 'A Crítica (Focus)', u: 'https://acritica.net/economia/focus-16-novembro-selic-13-75-pib-1-72-dolar-5-40-ipca/' },
    ipca: { n: 'Atlas Público (IBGE)', u: 'https://atlaspublico.com.br/bcb/noticias/ipca-de-outubro-sobe-0-14pct-e-inflacao-em-12-meses-chega-a-101308' },
    ipcaAno: { n: 'Acerto de Contas (IBGE)', u: 'https://acertodecontas.blog.br/ipca-outubro-2026-impacto-no-bolso/' },
    copom: { n: 'Metrópoles (Copom)', u: 'https://www.metropoles.com/brasil/copom-mantem-taxa-selic-e-juros-ficam-em-1375-ao-ano' },
    tesouro: { n: 'InvestNews (Tesouro Nacional, 17/11)', u: 'https://investnews.com.br/investimentos/tesouro-direto-taxas-rendimento-hoje-queda-17112026/' },
    fii: { n: 'FIIs.com.br', u: 'https://fiis.com.br/noticias/ifix-hoje-fechamento-queda-fundos-imobiliarios/' },
    fii2: { n: 'Suno', u: 'https://www.suno.com.br/noticias/ifix-cai-fecha-3548-pontos-fundos-imobiliarios/' },
    ny: { n: 'The Weekend Spread', u: 'https://theweekendspread.substack.com/p/the-close-monday-november-16-2026' }
  },
  juros: {
    selic: { v: 13.75, nota: 'mantida pelo Copom em 4/11', s: 'copom' },
    cdiEst: { v: 13.65, nota: 'estimado: Selic − 0,10 p.p.' },
    ipcaMes: { v: 0.14, nota: 'outubro/2026', s: 'ipca' },
    ipca12: { v: 4.63, ant: 4.58, nota: 'acumulado em 12 meses', s: 'ipca' },
    ipcaAno: { v: 4.10, nota: 'acumulado em 2026', s: 'ipcaAno' }
  },
  focus: { s: 'focus', s2: 'focus2', data: 'divulgado em 16/11 (data-base 13/11)',
    linhas: [
      { k: 'IPCA', a26: 5.11, a26ant: 5.22, a27: 5.00, a27ant: 4.90, u: '%' },
      { k: 'Selic (fim do ano)', a26: 13.75, a26ant: 13.75, a27: 12.75, a27ant: 12.50, u: '%' },
      { k: 'Dólar (fim do ano)', a26: 5.40, a26ant: null, a27: null, a27ant: null, u: 'R$' },
      { k: 'PIB', a26: 1.72, a26ant: null, a27: null, a27ant: null, u: '%' }
    ] },
  di: { s: 'infomoney', fech: '17/11 às 9h11, parcial', ant: 'taxa de 16/11',
    v: [ ['jan/28', 14.515, 14.485], ['jan/29', 14.950, 14.915], ['jan/31', 15.200, 15.175], ['jan/33', 15.300, 15.285], ['jan/35', 15.295, 15.295] ] },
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
    ibov: { v: 169514, d: 0.13, pts: 218.59, ant: 169295.41, max: 171139.43, min: 169300.29, mes: 0.82, ano: 5.07, vol: 17.9, s: 'exame', s2: 'canal' },
    altas: { s: 'trademap', v: [['HAPV3', 10.48], ['CSNA3', 5.43], ['MGLU3', 4.54], ['VIVA3', 4.29], ['RAIL3', 3.99]] },
    baixas: { s: 'trademap', v: [['DIRR3', -3.52], ['CURY3', -2.99], ['NATU3', -2.86], ['CEAB3', -2.64], ['TEND3', -2.51]] }
  },
  fiis: {
    ifix: { v: 3548.25, d: -1.85, pts: -66.98, ant: 3615.23, abre: 3616.15, max: 3617.64, min: 3539.30, s52min: 3516.06, s52max: 3997.00, s: 'fii', s2: 'fii2' },
    altas: [['TOPP11', 2.65], ['BROF11', 2.52]],
    baixas: [['ARRI11', -8.21], ['LIFE11', -7.31]]
  },
  cambio: {
    usd: { v: 5.7824, d: 0.10, nota: 'fechamento de 17/11 (Estadão Conteúdo, 17h34; Metrópoles confirma R$ 5,782 e +0,10%), maior nível desde abril de 2025, com máxima de R$ 5,8123 no dia. PTAX de venda de 17/11 no boletim das 13h07', s: 'exame' },
    ptax: { v: 5.7851, nota: 'venda, boletim de fechamento de 17/11 (13h07)', s: 'ptax' },
    eurusd: { v: 1.10093, d: -0.1, s: 'ny' },
    dxy: { v: 103.605, d: 0.05, s: 'bdm' },
    btc: { v: 64879, d: -0.67, s: 'ny' }
  },
  global: {
    spx: { n: 'S&P 500', v: 7416.60, d: -1.92, s: 'ny' },
    ndq: { n: 'Nasdaq', v: 24509.76, d: -2.49, s: 'ny' },
    dji: { n: 'Dow Jones', v: 51608.35, d: -1.41, s: 'ny' },
    vix: { n: 'VIX', v: 23.72, dp: 4.42, s: 'ny' },
    t10: { n: 'Treasury 10 anos', v: 5.115, bp: -4, s: 'ny' },
    t2: { n: 'Treasury 2 anos', v: 4.819, bp: -5, s: 'ny' }
  },
  commod: {
    brent: { n: 'Petróleo Brent', v: 93.14, d: 0.76, u: 'US$/barril', s: 'metro' },
    wti: { n: 'Petróleo WTI', v: 86.01, d: 0.34, u: 'US$/barril', s: 'metro' },
    ouro: { n: 'Ouro', v: 3851.80, d: -0.89, u: 'US$/onça', s: 'ny' },
    minerio: { n: 'Minério de ferro', v: 96.14, d: -2.44, u: 'US$/t em Dalian (640,50 iuanes), às 8h14', s: 'infomoney' }
  }
};
