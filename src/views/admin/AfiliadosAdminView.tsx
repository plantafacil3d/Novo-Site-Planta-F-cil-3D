import { EmptyState } from '@/components/shared/EmptyState'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import {
  FOTO_PADRAO_DO_TOPO,
  lerFotoDoTopoAdmin,
  lerVideoDoTopoAdmin,
  listarIdiomasAdmin,
} from '@/features/afiliados'
import {
  CartaoFotoDoTopo,
  CartaoVideoDoTopo,
  LIMITES_AFILIACAO,
  ListaDeIdiomasAdmin,
} from '@/features/afiliados-cadastro'

/** Tela "Afiliados" do painel: foto e vídeo do topo e idiomas dos links da página `/afiliados`. */
export async function AfiliadosAdminView({ salvo }: { salvo?: boolean }) {
  const [idiomas, foto, video] = await Promise.all([
    listarIdiomasAdmin(),
    lerFotoDoTopoAdmin(),
    lerVideoDoTopoAdmin(),
  ])
  const cheio = idiomas.length >= LIMITES_AFILIACAO.idiomasMax

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl">Afiliados</h1>
          <p className="mt-2 text-fg-muted">Links de afiliação da página de afiliados.</p>
        </div>
        {!cheio && (
          <Button iconLeft="plus" href="/admin/afiliados/novo">
            Cadastrar idioma
          </Button>
        )}
      </div>

      {salvo && <Alert variant="success">Idioma salvo com sucesso.</Alert>}

      <div className="grid items-start gap-6 lg:grid-cols-[auto_1fr]">
        <CartaoFotoDoTopo inicial={foto} padrao={FOTO_PADRAO_DO_TOPO} />
        <CartaoVideoDoTopo inicial={video} />
      </div>

      <section aria-labelledby="idiomas" className="flex flex-col gap-4">
        <h2 id="idiomas" className="font-body text-base font-semibold">
          Idiomas
        </h2>
        {idiomas.length === 0 ? (
          <EmptyState
            icon="languages"
            title="Nenhum idioma cadastrado"
            description="Cadastre um idioma e os links dele aparecem na página de afiliados."
            action={{ label: 'Cadastrar idioma', href: '/admin/afiliados/novo' }}
          />
        ) : (
          // A chave muda quando a lista muda no servidor: a tabela recomeça com os dados novos.
          <ListaDeIdiomasAdmin
            key={idiomas.map((idioma) => `${idioma.id}:${idioma.links}`).join('|')}
            idiomas={idiomas}
          />
        )}
      </section>
    </div>
  )
}
