export default function Footer() {
  return (
    // Empilha no celular, fica em linha a partir de sm
    <footer className="flex flex-col gap-2 border-t border-slate-300 p-4 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-400 sm:flex-row sm:justify-between">
      <p>Funcionamento: seg a sex, 8h às 18h</p>
      <a href="#" className="hover:underline focus:underline">
        Contato
      </a>
    </footer>
  );
}