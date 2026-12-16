/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-12-15',
  updatedAt: '16/12/2026 às 08:07',
  asOfLabel: 'Fechamento de terça-feira, 15/12/2026 (Tesouro Direto: 10h03; bitcoin: 18h). Seguem com dado anterior: minério de ferro (fechamento de 14/12) e DI jan/33 (parcial das 9h13 de 15/12)',
  src: {
    exame: { n: 'Estadão Conteúdo/DGABC (dólar, EUR/USD e Ibovespa no mês e no ano, fechamento de 15/12/2026)', u: 'https://www.dgabc.com.br/Noticia/4374566/fechamento-do-mercado-financeiro' },
    canal: { n: 'BPMoney (Ibovespa, volume, altas e baixas em 15/12). Máxima: B3 Bora Investir', u: 'https://bpmoney.com.br/mercado/ibovespa-cai-066-fecha-minima-juros-fiscal/' },
    ny: { n: 'The Company Chronicle (Nova York, VIX e Treasuries, fechamento de 15/12; variação % do VIX calculada sobre 24,61). DXY: The Fed Up Report; petróleo e ouro: Estadão Conteúdo/DGABC; bitcoin: Jovem Pan; minério (14/12): InfoMoney', u: 'https://thecompanychronicle.com/story/stocks-close-dow-nasdaq-negative-for-2026-december-15-2026' },
    focus: { n: 'Central do Varejo (Focus, 14/12/2026)', u: 'https://centraldovarejo.com.br/boletim-focus-mercado-preve-inflacao-de-520-em-2026-e-reduz-pib-de-2027/' },
    focus2: { n: 'Central do Varejo (Focus, 14/12/2026)', u: 'https://centraldovarejo.com.br/boletim-focus-mercado-preve-inflacao-de-520-em-2026-e-reduz-pib-de-2027/' },
    tesouro: { n: 'InvestNews (Tesouro Direto, 10h03 de 15/12/2026)', u: 'https://investnews.com.br/investimentos/tesouro-direto-taxas-rendimento-hoje-alta-leve-renda-15122026/' },
    fii2: { n: 'Suno (IFIX, fechamento de 15/12/2026)', u: 'https://www.suno.com.br/noticias/ifix-perde-3500-pontos-terca-feira/' },
    fech15: { n: 'Estadão Conteúdo/DGABC (dólar comercial e EUR/USD, fechamento de 15/12/2026; Ibovespa no mês e no ano)', u: 'https://www.dgabc.com.br/Noticia/4374566/fechamento-do-mercado-financeiro' },
    ibov15: { n: 'BPMoney (Ibovespa, volume, altas e baixas, fechamento de 15/12/2026)', u: 'https://bpmoney.com.br/mercado/ibovespa-cai-066-fecha-minima-juros-fiscal/' },
    b315: { n: 'B3 Bora Investir (máxima do Ibovespa, 15/12/2026)', u: 'https://borainvestir.b3.com.br/noticias/mercado/ibovespa-b3-recua-066-puxada-por-baixa-no-mercado-global-dolar-fica-em-r-577/' },
    ptax: { n: 'Piranot (PTAX de venda, fechamento de 15/12/2026)', u: 'https://www.piranot.com.br/2026/12/15/noticias/economia/dolar-ptax-fecha-em-r-57868-nesta-terca-feira-15-12-2026-veja-a/' },
    di15f: { n: 'Estadão Conteúdo/DGABC (DIs jan/28, jan/29 e jan/31, fechamento de 15/12; jan/35: InfoMoney/Reuters; jan/33: InfoMoney, parcial das 9h13)', u: 'https://www.dgabc.com.br/Noticia/4374563/taxas-encerram-pregao-de-liquidez-baixa-em-leve-queda-digerindo-ata-do-copom' },
    di15r: { n: 'InfoMoney/Reuters (DI jan/35, fim da tarde de 15/12/2026 e ajuste anterior)', u: 'https://www.infomoney.com.br/mercados/taxas-dos-dis-caem-em-dia-de-ata-do-copom-e-recuo-dos-rendimentos-dos-treasuries/' },
    di15: { n: 'InfoMoney (DI jan/33, parcial das 9h13 de 15/12/2026; anterior = taxa menos a variação publicada)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-15122026/' },
    ny15: { n: 'The Company Chronicle (S&P 500, Nasdaq, Dow, VIX e Treasuries, fechamento de 15/12/2026; variação % do VIX calculada sobre o fechamento anterior de 24,61)', u: 'https://thecompanychronicle.com/story/stocks-close-dow-nasdaq-negative-for-2026-december-15-2026' },
    dxy15f: { n: 'The Fed Up Report (DXY, fechamento de 15/12/2026)', u: 'https://daveweisberger.substack.com/p/the-fed-up-report-closing-recap-tuesday-76c' },
    oil15f: { n: 'Estadão Conteúdo/DGABC (Brent e WTI, fechamento de 15/12/2026)', u: 'https://www.dgabc.com.br/Noticia/4374539/petroleo-fecha-em-queda-com-expectativas-de-excedente-de-oferta-global-em-2027' },
    ouro15: { n: 'Estadão Conteúdo/DGABC (ouro, fechamento na Comex, 15/12/2026)', u: 'https://www.dgabc.com.br/Noticia/4374514/ouro-fecha-em-alta-mas-tem-recuperacao-limitada-por-dolar-valorizado' },
    btc15: { n: 'Jovem Pan (bitcoin às 18h, 15/12/2026)', u: 'https://jovempan.com.br/economia/bitcoin-hoje-15-12-2026' },
    min14: { n: 'InfoMoney (minério de ferro, 14/12/2026)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-14122026/' },
    fii: { n: 'FIIs.com.br (IFIX e destaques, fechamento de 15/12/2026)', u: 'https://fiis.com.br/noticias/ifix-queda-fundos-imobiliarios-fechamento-15122026/' },
    tes15: { n: 'InvestNews (Tesouro Direto, 10h03 de 15/12/2026)', u: 'https://investnews.com.br/investimentos/tesouro-direto-taxas-rendimento-hoje-alta-leve-renda-15122026/' },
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
  di: { s: 'di15f', s2: 'di15r', fech: '15/12 (jan/33: parcial das 9h13)', ant: 'ajuste de 14/12',
    v: [ ['jan/28', 13.605, 13.605], ['jan/29', 13.615, 13.635], ['jan/31', 13.900, 13.940], ['jan/33', 14.155, 14.095], ['jan/35', 14.130, 14.190] ] },
  tesouro: { s: 'tes15', s2: 'tes15', data: '15/12/2026 (10h03)',
    v: [
      ['Tesouro Selic 2031', 'Selic + 0,1093%', 20428.31, '01/03/2031'],
      ['Tesouro Prefixado 2029', '13,74%', 770.62, '01/01/2029'],
      ['Tesouro Prefixado 2032', '14,20%', 514.02, '01/01/2032'],
      ['Tesouro Prefixado c/ juros semestrais 2037', '14,34%', 830.01, '01/01/2037'],
      ['Tesouro IPCA+ 2032', 'IPCA + 7,55%', 3180.27, '15/08/2032'],
      ['Tesouro IPCA+ 2040', 'IPCA + 7,18%', 1867.65, '15/08/2040'],
      ['Tesouro IPCA+ 2050', 'IPCA + 7,17%', 940.29, '15/08/2050'],
      ['Tesouro IPCA+ c/ juros semestrais 2037', 'IPCA + 7,38%', 4369.78, '15/05/2037'],
      ['Tesouro IPCA+ c/ juros semestrais 2045', 'IPCA + 7,21%', 4263.54, '15/05/2045'],
      ['Tesouro IPCA+ c/ juros semestrais 2060', 'IPCA + 7,23%', 4182.82, '15/08/2060']
    ] },
  bolsa: {
    ibov: { v: 162466, d: -0.66, pts: -1084.77, ant: 163550.43, max: 164703, min: 162466, mes: -8.91, ano: 0.83, vol: 28.10, s: 'ibov15', s2: 'fech15' },
    altas: { s: 'ibov15', v: [['YDUQ3', 5.34], ['MGLU3', 4.72], ['ASAI3', 3.93], ['CEAB3', 3.21], ['AZZA3', 2.87]] },
    baixas: { s: 'ibov15', v: [['CSNA3', -4.81], ['PRIO3', -3.03], ['FLRY3', -2.82], ['CMIN3', -2.65], ['MOTV3', -2.33]] }
  },
  fiis: {
    ifix: { v: 3471.20, d: -1.03, pts: -36.05, ant: 3507.25, abre: 3508.60, max: 3509.50, min: 3464.99, s52min: 3425.73, s52max: 3997.00, s: 'fii' },
    altas: [['SPXS11', 2.29], ['GZIT11', 2.29]],
    baixas: [['VGRI11', -6.53], ['CPTS11', -3.76]]
  },
  cambio: {
    usd: { v: 5.772, d: -0.03, nota: 'fechamento de 15/12', s: 'fech15' },
    ptax: { v: 5.7868, nota: 'venda, fechamento de 15/12', s: 'ptax' },
    eurusd: { v: 1.0772, d: 0.00, s: 'fech15' },
    dxy: { v: 105.79, d: -0.12, s: 'dxy15f' },
    btc: { v: 45353, d: -0.75, s: 'btc15' },
  },
  global: {
    spx: { n: 'S&P 500', v: 6893, d: -1.30, s: 'ny15' },
    ndq: { n: 'Nasdaq', v: 23106, d: -0.87, s: 'ny15' },
    dji: { n: 'Dow Jones', v: 47714, d: -1.62, s: 'ny15' },
    vix: { n: 'VIX', v: 25.40, dp: 3.21, s: 'ny15' },
    t10: { n: 'Treasury 10 anos', v: 4.840, bp: -2, s: 'ny15' },
    t2: { n: 'Treasury 2 anos', v: 4.670, bp: -5, s: 'ny15' }
  },
  commod: {
    brent: { n: 'Petróleo Brent', v: 83.17, d: -1.90, u: 'US$/barril, fechamento de 15/12', s: 'oil15f' },
    wti: { n: 'Petróleo WTI', v: 76.08, d: -1.86, u: 'US$/barril, fechamento de 15/12', s: 'oil15f' },
    ouro: { n: 'Ouro', v: 3738.10, d: 1.31, u: 'US$/onça, fechamento na Comex em 15/12', s: 'ouro15' },
    minerio: { n: 'Minério de ferro', v: 92.68, d: -3.05, u: 'US$/t em Dalian, fechamento de 14/12', s: 'min14' }
  }
};
