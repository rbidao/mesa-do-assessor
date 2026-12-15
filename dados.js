/* Painel de mercado: fotografia do fechamento. Atualizado automaticamente (Claude busca e publica). */
var MKT = {
  asOf: '2026-12-15',
  updatedAt: '15/12/2026 às 14:10',
  asOfLabel: 'Parcial de terça-feira, 15/12/2026, por volta das 12h (pregão em andamento; a fonte não trouxe cotações mais recentes). Ibovespa, dólar, Nova York, Brent e bitcoin: parcial das 12h03; DXY: 9h52; Tesouro Direto: 10h17; DIs: 9h13. Seguem com data anterior (fechamento de 14/12): máxima, mínima, volume, mês e ano do Ibovespa, altas e baixas, IFIX, VIX, Treasuries, euro, PTAX, ouro, minério e a linha Tesouro Selic 2031',
  src: {
    exame: { n: 'Money Times (Ibovespa, dólar e DXY, fechamento de 14/12/2026)', u: 'https://www.moneytimes.com.br/ibovespa-fecha-em-queda-de-098-com-pressao-de-vale-vale3-e-bancos-dolar-sobe-davs/' },
    canal: { n: 'SpaceMoney (altas e baixas do Ibovespa em 14/12). Máxima, mínima e volume: BPMoney. Mês e ano: InfoMoney, fechamento de 11/12', u: 'https://www.spacemoney.com.br/investimentos/acoes/ibovespa-hoje-fechamento-14-12-2026' },
    ny: { n: 'BPMoney (Nova York, fechamento de 14/12). VIX: Everhint; Treasury 10 anos e euro: Swissinfo; 2 anos: Trading Economics; petróleo: Canal Rural; ouro: Tribuna do Sertão; minério: InfoMoney; bitcoin: Jovem Pan', u: 'https://bpmoney.com.br/economia/internacional-economia/bolsas-ny-fecham-queda-cautela-tecnologia/' },
    ptax: { n: 'Piranot (PTAX de venda, fechamento de 14/12/2026)', u: 'https://www.piranot.com.br/2026/12/14/noticias/economia/dolar-ptax-fecha-em-r-57686-nesta-segunda-feira-14-12-2026-veja-a/' },
    di14: { n: 'InfoMoney (DI jan/33 às 9h32 de 14/12/2026; anterior = taxa menos a variação publicada)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-14122026/' },
    di14f: { n: 'InfoMoney/Reuters (DIs jan/28, jan/29, jan/31 e jan/35, fechamento de 14/12/2026 e ajuste anterior)', u: 'https://www.infomoney.com.br/mercados/taxas-dos-dis-caem-em-dia-de-agenda-esvaziada-e-recuo-dos-rendimentos-dos-treasuries/' },
    dxy14: { n: 'InfoMoney (minério de ferro, 14/12/2026)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-14122026/' },
    focus: { n: 'Central do Varejo (Focus, 14/12/2026)', u: 'https://centraldovarejo.com.br/boletim-focus-mercado-preve-inflacao-de-520-em-2026-e-reduz-pib-de-2027/' },
    focus2: { n: 'Central do Varejo (Focus, 14/12/2026)', u: 'https://centraldovarejo.com.br/boletim-focus-mercado-preve-inflacao-de-520-em-2026-e-reduz-pib-de-2027/' },
    focus3: { n: 'Central do Varejo (Focus, 14/12/2026)', u: 'https://centraldovarejo.com.br/boletim-focus-mercado-preve-inflacao-de-520-em-2026-e-reduz-pib-de-2027/' },
    copom: { n: 'Suno (Copom, 09/12/2026)', u: 'https://www.suno.com.br/noticias/copom-mantem-selic-dezembro-2026/' },
    ipca: { n: 'IBGE (IPCA de novembro/2026)', u: 'https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/49019-ipca-fica-em-0-36-em-novembro' },
    ipcaAno: { n: 'IBGE (IPCA acumulado no ano até novembro/2026)', u: 'https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/49019-ipca-fica-em-0-36-em-novembro' },
    tesouro: { n: 'InvestNews (Tesouro Direto, 9h56 de 14/12/2026)', u: 'https://investnews.com.br/investimentos/tesouro-direto-taxas-rendimento-hoje-pacote-fiscal-14122026/' },
    fii: { n: 'FIIs.com.br (IFIX e destaques, fechamento de 14/12/2026)', u: 'https://fiis.com.br/noticias/ifix-fechamento-fundos-imobiliarios-14-12-2026/' },
    fii2: { n: 'Suno (IFIX, fechamento de 14/12/2026)', u: 'https://www.suno.com.br/noticias/ifix-fecha-segunda-feira-3507-pontos/' },
    ibovdia: { n: 'BPMoney (máxima, mínima e volume do Ibovespa, 14/12/2026)', u: 'https://bpmoney.com.br/mercado/ibovespa-cai-098-fecha-163-mil-pontos-dolar-sobe/' },
    ibovmes: { n: 'Suno (Ibovespa no mês e no ano, fechamento de 14/12/2026)', u: 'https://www.suno.com.br/noticias/ibovespa-hoje-14-dezembro-queda-vale/' },
    vix14: { n: 'Everhint (VIX, fechamento de 14/12/2026)', u: 'https://www.everhint.com/market-snapshot-daily-wrap-dec-14-2026/' },
    mkt14: { n: 'Swissinfo (Treasury 10 anos e EUR/USD, 14/12/2026)', u: 'https://swissinfo.ch/eng/stocks-end-day-lower-with-oracle-report-in-focus:-markets-wrap/92535621' },
    ust2: { n: 'Trading Economics (Treasury 2 anos, 14/12/2026)', u: 'https://tradingeconomics.com/united-states/2-year-note-yield' },
    oil14: { n: 'Canal Rural (Brent e WTI, fechamento de 14/12/2026)', u: 'https://www.canalrural.com.br/economia/petroleo-fecha-em-alta-com-tensao-no-oriente-medio-e-revisao-da-opep/' },
    ouro14: { n: 'Tribuna do Sertão (ouro, fechamento na Comex, 14/12/2026)', u: 'https://tribunadosertao.com.br/geral/2026/12/14/1044443-ouro-fecha-em-queda-com-dolar-forte-diante-de-juros-elevados-nos-eua' },
    cnn15: { n: 'CNN Brasil (Ibovespa e dólar à vista, parcial das 10h22 de 15/12/2026)', u: 'https://cnnbrasil.com.br/economia/money/mercado/mercado-financeiro-ibovespa-dolar-15-dezembro-2026' },
    di15: { n: 'InfoMoney (DIs jan/28 a jan/35 às 9h13 de 15/12/2026; anterior = taxa menos a variação publicada)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-15122026/' },
    sn15: { n: 'SpaceMoney SpaceNow (Ibovespa, dólar, S&P 500, Nasdaq, Dow Jones, Brent e bitcoin, parcial das 12h03 de 15/12/2026)', u: 'https://www.spacemoney.com.br/spacenow/spacenow-ao-vivo-15-12-2026/' },
    dxy15: { n: 'Portal do Agronegócio (DXY às 9h52 de 15/12/2026)', u: 'https://www.portaldoagronegocio.com.br/economia/mercado-financeiro/noticias/dolar-sobe-a-r-5-79-apos-ata-do-copom-e-ibovespa-oscila-perto-dos-163-mil-pontos' },
    tes15: { n: 'InfoMoney (Tesouro Direto, 10h17 de 15/12/2026)', u: 'https://www.infomoney.com.br/onde-investir/taxas-do-tesouro-direto-tem-leve-alta-apos-ata-do-copom-prefixado-2029-sobe-a-1374/' },
    oil15: { n: 'InfoMoney (WTI às 8h18 de 15/12/2026)', u: 'https://www.infomoney.com.br/mercados/ibovespa-hoje-bolsa-de-valores-ao-vivo-15122026/' },
    btc14: { n: 'Jovem Pan (bitcoin às 17h55, 14/12/2026)', u: 'https://jovempan.com.br/economia/bitcoin-hoje-14-12-2026/' },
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
  di: { s: 'di15', s2: 'di14f', fech: '15/12, parcial das 9h13', ant: 'ajuste de 14/12',
    v: [ ['jan/28', 13.620, 13.555], ['jan/29', 13.660, 13.575], ['jan/31', 13.965, 13.900], ['jan/33', 14.155, 14.095], ['jan/35', 14.220, 14.180] ] },
  tesouro: { s: 'tes15', s2: 'tesouro', data: '15/12/2026 (10h17); Tesouro Selic 2031 segue de 14/12',
    v: [
      ['Tesouro Selic 2031', 'Selic + 0,1096%', 20417.59, '01/03/2031'],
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
    ibov: { v: 164303, d: 0.46, pts: 752.57, ant: 163550.43, max: 165145, min: 163294, mes: -8.30, ano: 1.51, vol: 22.50, s: 'sn15', s2: 'canal' },
    altas: { s: 'canal', v: [['MBRF3', 4.14], ['COGN3', 4.12], ['BEEF3', 3.46], ['CSMG3', 2.24], ['RENT3', 2.21]] },
    baixas: { s: 'canal', v: [['HAPV3', -8.91], ['CSNA3', -4.95], ['BRAV3', -4.62], ['BRAP4', -4.38], ['VALE3', -4.22]] }
  },
  fiis: {
    ifix: { v: 3507.25, d: 0.02, pts: 0.69, ant: 3506.56, abre: 3507.02, max: 3513.63, min: 3489.95, s52min: 3425.73, s52max: 3997.00, s: 'fii' },
    altas: [['TRBL11', 2.83], ['AJFI11', 2.67]],
    baixas: [['CCME11', -3.48], ['MCCI11', -3.29]]
  },
  cambio: {
    usd: { v: 5.775, d: 0.07, nota: 'parcial das 12h03 de 15/12', s: 'sn15' },
    ptax: { v: 5.7686, nota: 'venda, fechamento de 14/12', s: 'ptax' },
    eurusd: { v: 1.0742, d: -0.40, s: 'mkt14' },
    dxy: { v: 106.02, d: 0.10, s: 'dxy15' },
    btc: { v: 45074, d: -1.36, s: 'sn15' },
  },
  global: {
    spx: { n: 'S&P 500', v: 6991, d: 0.10, s: 'sn15' },
    ndq: { n: 'Nasdaq', v: 23428, d: 0.51, s: 'sn15' },
    dji: { n: 'Dow Jones', v: 48329, d: -0.35, s: 'sn15' },
    vix: { n: 'VIX', v: 24.72, dp: 6.32, s: 'vix14' },
    t10: { n: 'Treasury 10 anos', v: 4.850, bp: -5, s: 'mkt14' },
    t2: { n: 'Treasury 2 anos', v: 4.730, bp: -3, s: 'ust2' }
  },
  commod: {
    brent: { n: 'Petróleo Brent', v: 82.73, d: -0.68, u: 'US$/barril, parcial das 12h03 de 15/12', s: 'sn15' },
    wti: { n: 'Petróleo WTI', v: 76.89, d: -0.85, u: 'US$/barril, parcial das 8h18 de 15/12', s: 'oil15' },
    ouro: { n: 'Ouro', v: 3689.60, d: -1.45, u: 'US$/onça, fechamento na Comex em 14/12', s: 'ouro14' },
    minerio: { n: 'Minério de ferro', v: 92.68, d: -3.05, u: 'US$/t em Dalian, fechamento de 14/12', s: 'dxy14' }
  }
};
