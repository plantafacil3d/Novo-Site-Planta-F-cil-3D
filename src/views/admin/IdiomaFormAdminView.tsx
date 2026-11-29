import { CadastroDeIdioma, type IdiomaParaEditar } from '@/features/afiliados-cadastro'

/** Tela de cadastro ou edição de um idioma de afiliação (o mesmo formulário serve para os dois). */
export function IdiomaFormAdminView({ idioma }: { idioma?: IdiomaParaEditar }) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl">{idioma ? 'Editar idioma' : 'Cadastrar idioma'}</h1>
        <p className="mt-2 text-fg-muted">
          {idioma
            ? 'Altere os links e salve para atualizar a página.'
            : 'Dê um nome ao idioma e adicione os links de afiliação dele.'}
        </p>
      </div>

      <CadastroDeIdioma inicial={idioma ?? null} />
    </div>
  )
}
