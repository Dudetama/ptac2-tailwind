import { Button } from "./ui/button";

export default function Header({ loanCount, darkMode, onToggleTheme }) {
  return (
    <header className="flex items-center justify-between border-b border-slate-300 p-4 dark:border-slate-700">
      <div>
        <h1 className="text-xl font-bold">Biblioteca Aurora</h1>
        {/* Some no celular, aparece a partir de sm */}
        <span className="hidden text-sm text-slate-500 sm:inline">Catálogo digital</span>
      </div>

      <div className="flex items-center gap-3">
        {/* Template string com o total */}
        <span className="rounded bg-amber-200 px-2 py-1 text-sm text-amber-900 dark:bg-amber-800 dark:text-amber-100">
          {`Empréstimos (${loanCount})`}
        </span>
        <Button variant="outline" size="sm" onClick={onToggleTheme}>
          {darkMode ? "Tema claro" : "Tema escuro"}
        </Button>
      </div>
    </header>
  );
}