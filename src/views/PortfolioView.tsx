import { Citacao } from './portfolio/Citacao'
import { ComoEuTrabalho } from './portfolio/ComoEuTrabalho'
import { ComparadorTecnicoRender } from './portfolio/ComparadorTecnicoRender'
import { numeros } from './portfolio/conteudo'
import { Contato } from './portfolio/Contato'
import { DetalhamentoTecnico } from './portfolio/DetalhamentoTecnico'
import { EmMovimento } from './portfolio/EmMovimento'
import { FluxoBim } from './portfolio/FluxoBim'
import { HeroPortfolio } from './portfolio/HeroPortfolio'
import { Numeros } from './portfolio/Numeros'
import { ProjetosSelecionados } from './portfolio/ProjetosSelecionados'
import { QuemSouEu } from './portfolio/QuemSouEu'
import { Softwares } from './portfolio/Softwares'
import { SoftwaresNaPratica } from './portfolio/SoftwaresNaPratica'
import './portfolio/theme.css'

/**
 * Portfólio do Herkullys (`/portfolio`), reconstruído da página aprovada na pasta "PORTFOLIO PARA O
 * SITE". Cores próprias em `.tema-portfolio` (ver `portfolio/theme.css`), fontes do site. Cabeçalho
 * e rodapé são os do site (`SiteShell`). O QR Code do portfólio aponta para este endereço.
 * A página é escrita em inglês (público: recrutadores de fora) e marcada para o tradutor do site
 * não mexer nela (`translate="no"` + `notranslate`): todo visitante vê o inglês escrito à mão. O
 * tradutor continua igual no resto do site, inclusive no topo e no rodapé desta página.
 */
export function PortfolioView() {
  return (
    <div lang="en" translate="no" className="tema-portfolio notranslate">
      <HeroPortfolio />
      <Numeros itens={numeros} />
      <QuemSouEu />
      <ComoEuTrabalho />
      <ProjetosSelecionados />
      <ComparadorTecnicoRender />
      <DetalhamentoTecnico />
      <FluxoBim />
      <EmMovimento />
      <Citacao />
      <Softwares />
      <SoftwaresNaPratica />
      <Contato />
    </div>
  )
}
