import { Section } from '@/components/layout/Section'
import { Accordion } from '@/components/ui/Accordion'
import { Button } from '@/components/ui/Button'
import {
  ExemploDeUso,
  LinksDeAfiliacao,
  QuadroDeRegras,
  lerMidiaDoTopo,
  listarIdiomasDeAfiliacao,
} from '@/features/afiliados'
import { urlWhatsapp } from '@/features/site'

import { HeroAfiliados } from './afiliados/HeroAfiliados'
import { PassosDoPrograma } from './afiliados/PassosDoPrograma'
import {
  introducaoDasRegras,
  introducaoDosMateriais,
  materiaisPermitido,
  materiaisProibido,
  perguntasFrequentes,
  permitido,
  proibido,
} from './afiliados/conteudo'

const mensagemWhatsapp = 'Olá! Vi a página de afiliados e tenho uma dúvida.'

export async function AfiliadosView() {
  const [idiomas, midia] = await Promise.all([listarIdiomasDeAfiliacao(), lerMidiaDoTopo()])
  const temLinks = idiomas.length > 0

  return (
    <>
      <HeroAfiliados midia={midia} mostrarBotao={temLinks} />
      <PassosDoPrograma />

      {temLinks && (
        <Section
          id="links"
          width="narrow"
          align="center"
          title="Links de afiliação"
          subtitle="Clique no produto que você quer divulgar."
        >
          <LinksDeAfiliacao idiomas={idiomas} />
        </Section>
      )}

      <Section
        tone="subtle"
        width="narrow"
        align="center"
        title="Regras gerais do programa de afiliados"
        subtitle="Planta Fácil 3D • Regulamento para divulgação e utilização de materiais"
      >
        <p>{introducaoDasRegras}</p>
        <div className="mt-5 flex flex-col gap-4">
          <QuadroDeRegras tom="permitido" titulo="O que é permitido" itens={permitido} />
          <QuadroDeRegras tom="proibido" titulo="O que não é permitido" itens={proibido} />
        </div>

        <h3 className="mt-11 text-xl">Utilização de vídeos e materiais oficiais</h3>
        <p className="mt-3">{introducaoDosMateriais}</p>
        <div className="mt-5 flex flex-col gap-4">
          <QuadroDeRegras
            tom="permitido"
            titulo="O que é permitido no uso de materiais"
            itens={materiaisPermitido}
          />
          <QuadroDeRegras
            tom="proibido"
            titulo="O que não é permitido no uso de materiais"
            itens={materiaisProibido}
          />
          <QuadroDeRegras tom="neutro" titulo="O que consideramos pequenos cortes?">
            <p>
              São trechos breves extraídos dos vídeos originais, utilizados apenas como complemento
              visual de uma divulgação criada pelo próprio afiliado. Esses trechos devem servir para
              ilustrar o projeto anunciado, e não para substituir ou reproduzir o vídeo original.
            </p>
            <ExemploDeUso tom="certo" titulo="Exemplo de uso permitido">
              Selecionar vários pedaços curtos dos vídeos, por exemplo de 5, 10, 15 ou 20 segundos,
              para ilustrar o que você está falando sobre o produto. Você pode adicionar sua própria
              narração, textos promocionais e o link de afiliado, criando um anúncio próprio para
              divulgar o projeto.
            </ExemploDeUso>
            <ExemploDeUso tom="errado" titulo="Exemplo de uso proibido">
              Baixar um vídeo completo de 10 ou 15 minutos do canal da Planta Fácil 3D e publicá-lo
              integralmente em seu próprio canal do YouTube, Facebook ou outra plataforma, mesmo que
              a finalidade seja divulgar o projeto como afiliado.
            </ExemploDeUso>
          </QuadroDeRegras>
          <QuadroDeRegras tom="neutro" titulo="Penalidades e descumprimento das regras">
            <p>
              A Planta Fácil 3D adota uma política rigorosa contra práticas enganosas e uso indevido
              da marca. O descumprimento das regras, especialmente a realização de promessas não
              contempladas pelo produto, poderá resultar no bloqueio imediato do afiliado,
              cancelamento de sua participação no programa e demais medidas cabíveis, conforme as
              condições da plataforma de afiliados.
            </p>
            <p>
              O uso não autorizado de vídeos completos ou a reprodução indevida de materiais poderá
              resultar em reivindicações de direitos autorais, solicitações de remoção de conteúdo e
              outras medidas cabíveis. O afiliado será responsável pelas consequências decorrentes
              do uso inadequado desses materiais.
            </p>
          </QuadroDeRegras>
          <QuadroDeRegras tom="importante" titulo="Importante">
            <p>
              Os vídeos originais publicados no canal da Planta Fácil 3D são protegidos por direitos
              autorais. A autorização concedida aos afiliados limita-se à utilização de pequenos
              trechos para fins de divulgação comercial, conforme estas regras. Pequenos trechos não
              estão automaticamente livres de direitos autorais; o afiliado também deve respeitar
              eventuais direitos de terceiros presentes nos vídeos, como músicas.
            </p>
            <p>
              Divulgue sempre o produto exatamente como ele é apresentado na página oficial. A
              transparência é fundamental para manter a confiança dos compradores e uma relação
              profissional com a Planta Fácil 3D.
            </p>
          </QuadroDeRegras>
        </div>
        <p className="mt-7 text-center text-sm font-semibold">
          Ao participar do programa, o afiliado declara que leu, compreendeu e concorda em cumprir
          estas regras.
        </p>
      </Section>

      <Section
        width="narrow"
        align="center"
        title="Perguntas frequentes"
        subtitle="Tire suas dúvidas antes de se afiliar."
      >
        <Accordion items={perguntasFrequentes} exclusive />
        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-fg-muted">Ainda tem alguma dúvida?</p>
          <Button href={urlWhatsapp(mensagemWhatsapp)} variant="secondary" iconLeft="whatsapp">
            Chamar no WhatsApp
          </Button>
        </div>
      </Section>
    </>
  )
}
