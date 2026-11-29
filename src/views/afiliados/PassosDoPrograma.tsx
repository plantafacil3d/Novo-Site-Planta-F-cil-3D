const passos = ['Escolha o produto', 'Afilie-se pelo link', 'Divulgue e receba']

/** Faixa com os 3 passos do programa, ligados por uma linha fina (empilhados no celular). */
export function PassosDoPrograma() {
  return (
    <div className="border-b border-border bg-page">
      <ol className="mx-auto flex w-max max-w-full flex-col gap-3.5 px-4 py-6 text-sm font-medium md:w-auto md:flex-row md:items-center md:justify-center md:gap-5">
        {passos.map((passo, i) => (
          <li key={passo} className="flex items-center gap-3">
            {i > 0 && (
              <span aria-hidden="true" className="mr-2 hidden h-px w-16 bg-border md:block" />
            )}
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-xs font-bold text-accent-muted">
              {i + 1}
            </span>
            {passo}
          </li>
        ))}
      </ol>
    </div>
  )
}
