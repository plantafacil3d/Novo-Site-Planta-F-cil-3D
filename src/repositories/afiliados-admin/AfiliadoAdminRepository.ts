import type {
  FotoDoTopoAdmin,
  IdiomaGravavel,
  IdiomaParaEditar,
  LinhaIdiomaAdmin,
  VideoDoTopoGravado,
} from '@/features/afiliados-cadastro'

/** Cadastro de afiliados no painel (sempre com a sessão do administrador; o banco confere). */
export interface AfiliadoAdminRepository {
  /** Todos os idiomas, na ordem dos botões da página, com quantos links cada um tem. */
  listarIdiomas(): Promise<LinhaIdiomaAdmin[]>
  /** `null` se não existe. */
  buscarParaEditar(id: string): Promise<IdiomaParaEditar | null>
  /** Id do idioma com este nome (sem diferença de maiúsculas), ou `null`. */
  buscarIdPorNome(nome: string): Promise<string | null>
  /** Cria o idioma e os links, na posição `ordem`. Devolve o id. Lança `conflito` se o nome existe. */
  criar(idioma: IdiomaGravavel, ordem: number): Promise<string>
  /**
   * Atualiza o nome e deixa os links exatamente como a lista, nesta ordem: atualiza os que já são
   * deste idioma, cria os novos e apaga os que saíram. Devolve `false` se o idioma não existe.
   */
  atualizar(id: string, idioma: IdiomaGravavel): Promise<boolean>
  /** Apaga o idioma (os links saem junto). Devolve `false` se não existia. */
  excluir(id: string): Promise<boolean>
  /** Grava a posição de cada idioma (o primeiro da lista fica primeiro na página). */
  reordenar(ids: string[]): Promise<void>
  lerFotoDoTopo(): Promise<FotoDoTopoAdmin>
  /** Grava o caminho da nova foto (`null` = volta à foto padrão). */
  gravarFotoDoTopo(caminho: string | null): Promise<void>
  lerVideoDoTopo(): Promise<VideoDoTopoGravado>
  /** Grava link, texto e o que aparece no topo (já validados). */
  gravarVideoDoTopo(video: VideoDoTopoGravado): Promise<void>
}
