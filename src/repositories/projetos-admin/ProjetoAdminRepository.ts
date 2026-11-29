import type {
  ArquivoDeProjeto,
  ConsultaProjetosAdmin,
  ProjetoAdmin,
  StatusProjeto,
} from '@/features/admin'
import type {
  ArquivoGravado,
  CadastroCompletoDoBanco,
  CadastroGravavel,
  ComplementarGravavel,
  EstadoParaPublicar,
  NovoArquivoProjeto,
  PavimentoGravavel,
  ProjetoCriado,
} from '@/features/cadastro-projeto'
import type { Pagina } from '@/types/pagina'

export interface ProjetoAdminRepository {
  /** Uma página, já filtrada e ordenada (mais novos primeiro). Busca e paginação rodam no banco. */
  listar(consulta: ConsultaProjetosAdmin): Promise<Pagina<ProjetoAdmin>>
  /** Só devolve os que existem; ids desconhecidos são ignorados. */
  buscarPorIds(ids: string[]): Promise<ProjetoAdmin[]>
  /** Devolve quantos projetos mudaram de status. */
  definirStatus(ids: string[], status: StatusProjeto): Promise<number>
  /**
   * Apaga os projetos de vez e devolve os ids que realmente saíram. Complementares e registros de
   * arquivo saem por cascade; os arquivos no Storage são de quem chama.
   */
  remover(ids: string[]): Promise<string[]>

  // ── Cadastro completo ──────────────────────────────────────────────────────────────────────────

  /** Cria o projeto como rascunho. Lança `conflito` se o slug já existe. */
  criarCadastro(cadastro: CadastroGravavel, slug: string): Promise<ProjetoCriado>
  /**
   * Troca o slug, só se o projeto ainda é rascunho (publicado tem link fixo). Lança `conflito` se o
   * slug já existe; projeto publicado ou inexistente fica como está.
   */
  trocarSlugDoRascunho(id: string, slug: string): Promise<void>
  /** Atualiza os dados do projeto (o slug e o status não mudam). Lança `dados_invalidos` se ele não existe. */
  atualizarCadastro(id: string, cadastro: CadastroGravavel): Promise<void>
  /** Cadastro completo do projeto (dados, complementares e arquivos), para a tela de edição. `null` se não existir. */
  buscarCadastroCompleto(id: string): Promise<CadastroCompletoDoBanco | null>
  /** Deixa os complementares do projeto exatamente como a lista: cria, atualiza e apaga o que sobrou. */
  sincronizarComplementares(
    projetoId: string,
    complementares: ComplementarGravavel[],
  ): Promise<void>
  /** Deixa os pavimentos da Planta Humanizada (e os itens de cada um) exatamente como a lista: cria,
   *  atualiza e apaga o que sobrou. A imagem de cada pavimento viaja à parte, como arquivo. */
  sincronizarPavimentos(projetoId: string, pavimentos: PavimentoGravavel[]): Promise<void>
  /**
   * Deixa os arquivos de exemplo vinculados ao projeto exatamente como a lista de ids (aba
   * "Arquivos de Exemplo"): vincula o que é novo, desvincula o que saiu. Nunca apaga o arquivo da
   * biblioteca em si, só a linha de vínculo.
   */
  sincronizarArquivosExemplo(projetoId: string, arquivoIds: string[]): Promise<void>
  /**
   * Deixa as variações ligadas à mão (aba "Variações") exatamente como a lista de ids:
   * liga o que é novo e desliga o que saiu. A ligação vale para os dois lados (ligar A a B já liga
   * B a A), então desligar aqui também some da aba do outro projeto.
   */
  sincronizarVariacoes(projetoId: string, projetoIds: string[]): Promise<void>
  /** Projetos com este "Código do projeto", exato (até `limite`), menos o próprio. */
  listarPorCodigo(codigo: string, excetoId: string | null, limite: number): Promise<ProjetoAdmin[]>
  listarArquivos(projetoId: string): Promise<ArquivoGravado[]>
  /**
   * Os arquivos gravados de vários projetos, só com o que o Storage precisa. Serve à exclusão, que
   * tem de ler os caminhos antes de apagar (o cascade leva a tabela de arquivos junto).
   */
  listarArquivosDeProjetos(ids: string[]): Promise<ArquivoDeProjeto[]>
  registrarArquivo(arquivo: NovoArquivoProjeto): Promise<void>
  /** Muda só a posição (`ordem`) de arquivos já gravados do projeto; ignora ids de outro projeto. */
  atualizarOrdemDosArquivos(
    projetoId: string,
    itens: { id: string; ordem: number }[],
  ): Promise<void>
  removerArquivos(ids: string[]): Promise<void>
  /** `null` se o projeto não existe. */
  lerParaPublicar(id: string): Promise<EstadoParaPublicar | null>
}
